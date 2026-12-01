import assert from "node:assert/strict";
import test from "node:test";
import { getAuthSettings, sessionCookieName } from "../src/lib/auth-settings.ts";
import { isAllowedEntraProfile, isAllowedSession, isFrameworkAsset, isPrivateResource, isPublicAuthPath, safeCallbackPath } from "../src/lib/auth-policy.ts";

const tenant = "11111111-2222-3333-4444-555555555555";
const environment = {
  AUTH_URL: "http://localhost:3000",
  AUTH_SECRET: "test-only-session-secret-with-at-least-32-characters",
  AUTH_MICROSOFT_ENTRA_ID_ID: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
  AUTH_MICROSOFT_ENTRA_ID_TENANT_ID: tenant,
  AUTH_MICROSOFT_ENTRA_ID_SECRET: "test-only-client-secret",
};

test("la configuración exige todos los valores y un tenant específico", () => {
  assert.equal(getAuthSettings(environment)?.issuer, `https://login.microsoftonline.com/${tenant}/v2.0`);
  for (const key of Object.keys(environment)) assert.equal(getAuthSettings({ ...environment, [key]: "" }), null, key);
  for (const value of ["common", "organizations", "consumers", "<tenant-id>"]) {
    assert.equal(getAuthSettings({ ...environment, AUTH_MICROSOFT_ENTRA_ID_TENANT_ID: value }), null);
  }
  assert.equal(getAuthSettings({ ...environment, AUTH_SECRET: "weak" }), null);
});

test("HTTPS es obligatorio fuera de localhost y no se aceptan URLs ambiguas", () => {
  for (const value of ["http://example.com", "https://example.com/login", "https://example.com?x=1", "https://user:password@example.com", "not-a-url"]) {
    assert.equal(getAuthSettings({ ...environment, AUTH_URL: value }), null, value);
  }
  assert.equal(getAuthSettings({ ...environment, AUTH_URL: "https://boletin.example.com" })?.secureCookies, true);
  assert.equal(sessionCookieName(true), "__Secure-authjs.session-token");
});

test("la identidad se valida por tenant y proveedor, no por el dominio del correo", () => {
  assert.equal(isAllowedEntraProfile({ tid: tenant }, "microsoft-entra-id", tenant), true);
  assert.equal(isAllowedEntraProfile({ email: "user@company.com" }, "microsoft-entra-id", tenant), false);
  assert.equal(isAllowedEntraProfile({ tid: "another-tenant", email: "user@company.com" }, "microsoft-entra-id", tenant), false);
  assert.equal(isAllowedEntraProfile({ tid: tenant }, "credentials", tenant), false);
});

test("una sesión vacía, expirada o de otro tenant no concede acceso", () => {
  const now = Date.parse("2026-11-27T12:00:00Z");
  const session = { user: { id: "user-id" }, tenantId: tenant, provider: "microsoft-entra-id", expires: new Date(now + 60_000).toISOString() };
  assert.equal(isAllowedSession(session, tenant, now), true);
  for (const invalid of [null, {}, { message: "configuration error" }, { ...session, user: {} }, { ...session, tenantId: "other" }, { ...session, provider: "other" }, { ...session, expires: "invalid" }, { ...session, expires: new Date(now).toISOString() }]) {
    assert.equal(isAllowedSession(invalid, tenant, now), false);
  }
});

test("las redirecciones de retorno no permiten salir de la aplicación ni crear bucles", () => {
  assert.equal(safeCallbackPath("/boletines/2026/noviembre?fecha=2026-11-11"), "/boletines/2026/noviembre?fecha=2026-11-11");
  for (const value of [null, ["/"], "https://evil.example", "//evil.example", "/\\evil.example", "/%2f%2fevil.example", "/%252f%252fevil.example", "/%5cevil.example", "/%0aevil", "/login", "/foo/../login", "/api/auth/callback/microsoft-entra-id", "/%61pi/auth/signin"]) {
    assert.equal(safeCallbackPath(value), "/", String(value));
  }
});

test("las excepciones públicas no incluyen APIs de negocio, datos ni archivos multimedia", () => {
  for (const path of ["/login", "/api/auth/session", "/api/auth/callback/microsoft-entra-id", "/icon.svg"]) assert.equal(isPublicAuthPath(path), true);
  for (const path of ["/", "/boletines/2026/noviembre", "/assets/photo.jpg", "/api/authentication", "/api/auth/private", "/api/auth/callback/other-provider", "/api/users", "/report.pdf", "/_next/data/build/home.json", "/_next/image"]) {
    assert.equal(isPublicAuthPath(path), false, path);
    assert.equal(isFrameworkAsset(path), false, path);
  }
  assert.equal(isFrameworkAsset("/_next/static/chunk.js"), true);
  assert.equal(isFrameworkAsset("/_next/static-malicious"), false);
  assert.equal(isPrivateResource("/assets/video.mp4"), true);
  assert.equal(isPrivateResource("/api/users"), true);
});
