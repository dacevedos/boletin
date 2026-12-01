import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { createServer } from "node:net";
import { once } from "node:events";
import { readdir, readFile, mkdtemp, writeFile, rm, open } from "node:fs/promises";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { encode } from "next-auth/jwt";

const tenantId = "11111111-2222-3333-4444-555555555555";
const secret = randomBytes(32).toString("hex");
const cookieName = "authjs.session-token";
const cloudflare = process.argv.includes("--cloudflare");
const workerDirectory = cloudflare ? await mkdtemp(join(tmpdir(), "boletin-worker-smoke-")) : null;
const persistence = workerDirectory && join(workerDirectory, "state");
const paths = {
  edition: "/boletines/2026/noviembre?fecha=2026-11-11",
  december: "/boletines/2026/diciembre",
  decemberImage: "/assets/2026/12-diciembre/libros/ender.jpg",
  decemberBirthday: "/assets/2026/12-diciembre/cumpleanos/juan-david-salas.webp",
  damarys: "/assets/2026/12-diciembre/cumpleanos/damarys-gallo.webp",
  decemberVideo: "/assets/2026/12-diciembre/memes/chatgpt.mp4",
  image: "/assets/2026/11-noviembre/cumpleanos/alejandro-acevedo.jpg",
  video: "/assets/2026/11-noviembre/videos/Sol1.mp4",
};

async function start(configured, secure = false) {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const origin = `http://127.0.0.1:${port}`;
  const authVariables = {
    AUTH_URL: secure ? origin.replace("http:", "https:") : origin,
    AUTH_SECRET: configured ? secret : "",
    AUTH_MICROSOFT_ENTRA_ID_ID: configured ? "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee" : "",
    AUTH_MICROSOFT_ENTRA_ID_TENANT_ID: configured ? tenantId : "",
    AUTH_MICROSOFT_ENTRA_ID_SECRET: configured ? "local-integration-test-client-secret" : "",
  };
  let args = ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)];
  if (cloudflare) {
    const config = JSON.parse(await readFile("wrangler.jsonc", "utf8"));
    config.main = resolve(config.main);
    config.assets.directory = resolve(config.assets.directory);
    config.vars = { ...config.vars, ...authVariables };
    const configPath = join(workerDirectory, "wrangler.json");
    await writeFile(configPath, JSON.stringify(config));
    args = ["node_modules/wrangler/bin/wrangler.js", "dev", "--config", configPath, "--local", "--ip", "127.0.0.1", "--port", String(port), "--persist-to", persistence, "--log-level", "warn"];
  }
  const child = spawn(process.execPath, args, {
    cwd: process.cwd(),
    env: {
      ...process.env,
      ...authVariables,
      PRIVATE_ASSETS_BACKEND: cloudflare ? "worker-assets" : "local",
      WRANGLER_SEND_METRICS: "false",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  for (const stream of [child.stdout, child.stderr]) stream.on("data", (data) => { logs = (logs + data).slice(-20_000); });
  const stop = async () => {
    if (child.exitCode !== null) return;
    const exited = once(child, "exit");
    child.kill("SIGTERM");
    await exited;
  };
  try {
    for (let attempt = 0; attempt < 200; attempt++) {
      if (child.exitCode !== null) throw new Error(`El servidor de prueba terminó: ${logs}`);
      try {
        const response = await fetch(`${origin}/login`, { redirect: "manual" });
        if (response.status === 200) return { origin, stop, logs: () => logs };
      } catch { /* Esperar la apertura del puerto local. */ }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error(`El servidor de prueba no inició: ${logs}`);
  } catch (error) {
    await stop();
    throw error;
  }
}

async function tokenCookie(overrides = {}, maxAge = 300, name = cookieName) {
  const token = await encode({
    secret, salt: name, maxAge,
    token: {
      sub: "integration-test-user", name: "Integration Test", email: "test@example.invalid",
      tenantId, provider: "microsoft-entra-id", sessionExpiresAt: Date.now() + 300_000,
      ...overrides,
    },
  });
  return `${name}=${token}`;
}

function updateCookies(cookie, response) {
  const jar = new Map(cookie.split("; ").filter(Boolean).map((value) => {
    const index = value.indexOf("=");
    return [value.slice(0, index), value.slice(index + 1)];
  }));
  for (const value of response.headers.getSetCookie()) {
    const pair = value.split(";")[0];
    const index = pair.indexOf("=");
    const name = pair.slice(0, index);
    if (/Max-Age=0(?:;|$)/i.test(value)) jar.delete(name);
    else jar.set(name, pair.slice(index + 1));
  }
  return [...jar].map(([name, value]) => `${name}=${value}`).join("; ");
}

try {
  const app = await start(true);
  try {
    const request = (path, options = {}) => fetch(app.origin + path, { redirect: "manual", ...options });
    for (const path of ["/", paths.edition, paths.december, "/not-found.pdf", "/otra-ruta", "/boletines/2026/diciembre.rsc", "/_next/data/build/home.json"]) {
      const response = await request(path);
      // El adaptador descarta _next/data (Pages Router) antes del proxy de App Router.
      if (cloudflare && path === "/_next/data/build/home.json") { assert.equal(response.status, 404); continue; }
      assert.equal(response.status, 307, path);
      const target = new URL(response.headers.get("location") ?? response.headers.get("x-nextjs-redirect"), app.origin);
      const loginPaths = path === "/_next/data/build/home.json" ? ["/login", "/_next/data/build/login.json"] : ["/login"];
      assert.ok(loginPaths.includes(target.pathname), path);
      // Next normaliza las variantes RSC/data antes de ejecutar el proxy.
      const normalized = path.endsWith(".rsc") ? path.slice(0, -4) : path === "/_next/data/build/home.json" ? "/home" : path;
      assert.ok([path, normalized].includes(target.searchParams.get("callbackUrl")), path);
      assert.match(response.headers.get("cache-control"), /no-store/);
    }
    for (const path of [paths.image, paths.decemberImage, paths.decemberBirthday, paths.damarys, paths.video, "/api/private", "/api/auth/private", "/api/auth/callback/other-provider"]) {
      for (const method of ["GET", "HEAD", "POST"]) assert.equal((await request(path, { method })).status, 401, `${method} ${path}`);
    }
    // OpenNext desactiva el optimizador antes de ejecutar el middleware.
    assert.equal((await request("/_next/image?url=%2Fassets%2Fphoto.png&w=640&q=75")).status, cloudflare ? 404 : 401);
    assert.equal((await request(paths.video, { headers: { Range: "bytes=0-1023" } })).status, 401);
    assert.equal((await request("/", { headers: { "x-middleware-subrequest": "src/proxy:src/proxy:src/proxy:src/proxy:src/proxy" } })).status, 307);
    assert.equal((await request(paths.edition, { headers: { RSC: "1", "Next-Router-Prefetch": "1" } })).status, 307);
    assert.equal(await (await request("/api/auth/session")).json(), null);
    if (cloudflare) {
      const manifest = JSON.parse(await readFile(".open-next/private-assets.json", "utf8"));
      const file = Object.values(manifest.files).find((asset) => asset.chunks.length)?.chunks[0].file;
      for (const prefix of ["/__boletin_private/", "/%5f%5fboletin_private/", "/%255f%255fboletin_private/", "/_next/static/__boletin_private/"]) {
        assert.equal((await request(prefix + file)).status, 404, prefix);
      }
    }
    const staticRoot = cloudflare ? ".open-next/assets/_next/static" : ".next/static";
    const publicFiles = await readdir(staticRoot, { recursive: true });
    for (const file of publicFiles.filter((file) => file.endsWith(".js"))) {
      const content = await readFile(join(staticRoot, file), "utf8");
      assert.ok(!["Wilder Hernando Chaverra", "Christian Manuel Arcila", "Diana Cristina Cardona", "alejandro-acevedo.jpg", "Sara Maria Chavez Herrera", "Paulina Garcia Aristizabal", "Yeison Leonidas Mesa Guisao", "Cristian David Rojas Ceballos", "Damarys Gallo Mesa", "Humberto Restrepo Velez", "Mary Luz Perez Perez", "Paneles Solares Amagá", "Contingencia Data Credito"].some((value) => content.includes(value)), "Los datos personales no deben formar parte de los bundles públicos.");
    }
    console.log("Sin sesión: páginas, APIs, RSC, imágenes y videos bloqueados.");

    for (const [name, cookie] of [
      ["otro tenant", await tokenCookie({ tenantId: "other-tenant" })],
      ["otro proveedor", await tokenCookie({ provider: "other-provider" })],
      ["sesión vencida", await tokenCookie({ sessionExpiresAt: Date.now() - 1 })],
      ["token vencido fuera de la tolerancia de reloj", await tokenCookie({}, -60)],
      ["token falsificado", `${cookieName}=forged-token`],
    ]) {
      assert.equal((await request("/", { headers: { Cookie: cookie } })).status, 307, name);
    }
    console.log("Sesiones falsificadas, expiradas o de otro tenant rechazadas.");

    const cookie = await tokenCookie();
    const sessionResponse = await request("/api/auth/session", { headers: { Cookie: cookie } });
    assert.equal(sessionResponse.headers.getSetCookie().length, 0, "Consultar la sesión no debe renovar cookies.");
    const session = await sessionResponse.json();
    assert.equal(session?.user?.id, "integration-test-user", `La cookie de prueba debe producir una sesión válida. ${app.logs()}`);
    for (const path of ["/", paths.edition, paths.december]) {
      const response = await request(path, { headers: { Cookie: cookie } });
      assert.equal(response.status, 200, `${path}: ${response.headers.get("location")}\n${app.logs()}`);
      assert.match(response.headers.get("cache-control"), /no-store/);
      assert.equal(response.headers.getSetCookie().length, 0, "Las páginas privadas no deben renovar cookies.");
      const html = await response.text();
      assert.match(html, path === "/" ? /Un mes, una nueva mirada/ : path === paths.december ? /Lo bonito/ : /Hay ideas/);
      assert.match(html, /aria-label="Cerrar sesión"/, "Cada edición debe ofrecer una salida.");
      if (path === paths.december) {
        assert.equal((html.match(/data-december-slide="true"/g) ?? []).length, 14);
        assert.match(html, /Cierre de Proyectos 2026/);
        assert.equal((html.match(/data-project-group="true"/g) ?? []).length, 4);
        assert.equal((html.match(/data-project-status="completed"/g) ?? []).length, 6);
        assert.equal((html.match(/data-project-status="pending"/g) ?? []).length, 5);
        assert.match(html, /Sara Maria Chavez Herrera/);
        assert.match(html, /diciembre-cumpleanos/);
        assert.match(html, /Damarys Gallo Mesa/);
        assert.match(html, /Humberto Restrepo Velez/);
      }
    }
    const previewResponse = await request(`${paths.december}?fecha=2026-12-24`, { headers: { Cookie: cookie } });
    assert.equal(previewResponse.status, 200);
    assert.doesNotMatch(await previewResponse.text(), /Vista previa:/, "La fecha de pruebas no debe habilitarse en producción.");
    assert.equal((await request(paths.decemberVideo)).status, 401);
    const image = await request(paths.image, { method: "HEAD", headers: { Cookie: cookie } });
    assert.equal(image.status, 200);
    assert.equal(image.headers.get("content-type"), "image/jpeg");
    assert.match(image.headers.get("cache-control"), /private.*no-store/);
    const birthdayPhoto = await request(paths.decemberBirthday, { method: "HEAD", headers: { Cookie: cookie } });
    assert.equal(birthdayPhoto.status, 200);
    assert.equal(birthdayPhoto.headers.get("content-type"), "image/webp");
    assert.match(birthdayPhoto.headers.get("cache-control"), /private.*no-store/);
    const damarys = await request(paths.damarys, { headers: { Cookie: cookie } });
    assert.equal(damarys.status, 200);
    assert.equal(damarys.headers.get("content-type"), "image/webp");
    assert.ok((await damarys.arrayBuffer()).byteLength > 0);
    for (const path of ["/assets/2026/12-diciembre/cumpleanos/sources.json", "/assets/missing.webp", "/assets/%252e%252e/secret.png"]) {
      assert.equal((await request(path, { headers: { Cookie: cookie } })).status, 404, path);
    }
    const video = await request(paths.video, { headers: { Cookie: cookie, Range: "bytes=0-1023" } });
    assert.equal(video.status, 206);
    assert.match(video.headers.get("content-range"), /^bytes 0-1023\//);
    assert.equal((await video.arrayBuffer()).byteLength, 1024);
    if (cloudflare) {
      const start = 24 * 1024 * 1024 - 32, length = 96;
      const crossChunk = await request(paths.video, { headers: { Cookie: cookie, Range: `bytes=${start}-${start + length - 1}` } });
      assert.equal(crossChunk.status, 206);
      const file = await open(`private${paths.video}`);
      const expected = Buffer.alloc(length);
      try { await file.read(expected, 0, length, start); } finally { await file.close(); }
      assert.deepEqual(Buffer.from(await crossChunk.arrayBuffer()), expected, "Un rango que cruza fragmentos debe conservar los bytes originales del video.");
      const manifest = JSON.parse(await readFile(".open-next/private-assets.json", "utf8"));
      const internal = Object.values(manifest.files).find((asset) => asset.chunks.length)?.chunks[0].file;
      assert.equal((await request(`/__boletin_private/${internal}`, { headers: { Cookie: cookie } })).status, 404);
    }
    const meme = await request(paths.decemberVideo, { headers: { Cookie: cookie, Range: "bytes=0-1023" } });
    assert.equal(meme.status, 206);
    assert.equal(meme.headers.get("content-type"), "video/mp4");
    assert.equal((await meme.arrayBuffer()).byteLength, 1024);
    assert.equal((await request(paths.video, { headers: { Cookie: cookie, Range: "bytes=99-1" } })).status, 416);
    assert.equal((await request("/_next/image?url=%2Fassets%2Fphoto.png&w=640&q=75", { headers: { Cookie: cookie } })).status, 404);
    console.log("Con sesión válida: contenido y streaming privado accesibles, sin caché pública.");

    // Enviar el formulario real del catálogo, no solo el endpoint de Auth.js.
    const home = await request("/", { headers: { Cookie: cookie } });
    const homeHtml = await home.text();
    const actionName = homeHtml.match(/name="(\$ACTION_ID_[^"]+)"/)?.[1];
    assert.ok(actionName, "El catálogo debe incluir el formulario de cierre de sesión.");
    const logoutForm = new FormData();
    logoutForm.set(actionName, "");
    const actionLogout = await request("/", {
      method: "POST", headers: { Cookie: cookie, Origin: app.origin }, body: logoutForm,
    });
    assert.equal(actionLogout.status, 303, "El formulario de salida debe redirigir al login.");
    const afterLogout = updateCookies(cookie, actionLogout);
    assert.equal(await (await request("/api/auth/session", { headers: { Cookie: afterLogout } })).json(), null,
      "La sesión no debe renovarse durante el cierre de sesión.");
    assert.equal((await request("/login", { headers: { Cookie: afterLogout } })).status, 200);
    for (const path of ["/", paths.edition, paths.december]) {
      assert.equal((await request(path, { headers: { Cookie: afterLogout } })).status, 307);
      assert.equal((await request(path, { headers: { Cookie: afterLogout, RSC: "1", "Next-Router-Prefetch": "1" } })).status, 307);
    }
    for (const path of [paths.image, paths.video, paths.decemberVideo, "/api/private"]) {
      assert.equal((await request(path, { headers: { Cookie: afterLogout } })).status, 401);
    }
    console.log("Formulario de salida: sesión eliminada y contenido privado inaccesible.");

    const csrf = await request("/api/auth/csrf", { headers: { Cookie: cookie } });
    const { csrfToken } = await csrf.json();
    const csrfCookies = csrf.headers.getSetCookie().map((value) => value.split(";")[0]).join("; ");
    const logout = await request("/api/auth/signout", {
      method: "POST",
      headers: { Cookie: `${cookie}; ${csrfCookies}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ csrfToken, callbackUrl: "/login" }),
    });
    assert.ok([302, 303].includes(logout.status));
    assert.ok(logout.headers.getSetCookie().some((value) => value.startsWith(`${cookieName}=`) && /Max-Age=0/i.test(value)));
    const restCookies = updateCookies(`${cookie}; ${csrfCookies}`, logout);
    assert.equal(await (await request("/api/auth/session", { headers: { Cookie: restCookies } })).json(), null);
    // Una petición de salida sin CSRF no debe eliminar una sesión activa.
    const rejected = await request("/api/auth/signout", {
      method: "POST", headers: { Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ callbackUrl: "/login" }),
    });
    const retained = updateCookies(cookie, rejected);
    assert.ok((await (await request("/api/auth/session", { headers: { Cookie: retained } })).json())?.user);
    console.log("Cierre de sesión con CSRF: cookie eliminada.");
  } finally {
    await app.stop();
  }

  const secureApp = await start(true, true);
  try {
    const request = (path, options = {}) => fetch(secureApp.origin + path, { redirect: "manual", ...options });
    const secureName = "__Secure-authjs.session-token";
    const encoded = (await tokenCookie({ name: "Test ".repeat(1500) }, 300, secureName)).slice(secureName.length + 1);
    const chunks = encoded.match(/.{1,3500}/g);
    assert.ok(chunks.length > 1);
    const cookie = chunks.map((value, index) => `${secureName}.${index}=${value}`).join("; ");
    const home = await request("/", { headers: { Cookie: cookie } });
    assert.equal(home.status, 200);
    assert.equal(home.headers.getSetCookie().length, 0);
    const actionName = (await home.text()).match(/name="(\$ACTION_ID_[^"]+)"/)?.[1];
    assert.ok(actionName);
    const form = new FormData();
    form.set(actionName, "");
    const logout = await request("/", { method: "POST", headers: { Cookie: cookie, Origin: secureApp.origin }, body: form });
    assert.equal(logout.status, 303);
    const afterLogout = updateCookies(cookie, logout);
    assert.ok(!afterLogout.includes(secureName), "Deben borrarse todos los fragmentos de la cookie segura de producción.");
    assert.equal(await (await request("/api/auth/session", { headers: { Cookie: afterLogout } })).json(), null);
    assert.equal((await request(paths.december, { headers: { Cookie: afterLogout } })).status, 307);
    console.log("Cookies HTTPS fragmentadas: todos los fragmentos eliminados al cerrar sesión.");
  } finally { await secureApp.stop(); }

  const unconfigured = await start(false);
  try {
    const request = (path, options = {}) => fetch(unconfigured.origin + path, { redirect: "manual", ...options });
    assert.equal((await request("/")).status, 307);
    assert.equal((await request(paths.image)).status, 503);
    assert.equal((await request("/api/auth/session")).status, 503);
    const login = await request("/login");
    assert.equal(login.status, 200);
    assert.match(await login.text(), /El acceso aún no está habilitado/);
    console.log("Sin configuración: acceso cerrado, login disponible y sin revelar contenido.");
  } finally {
    await unconfigured.stop();
  }
} finally {
  if (workerDirectory) await rm(workerDirectory, { recursive: true, force: true });
}
