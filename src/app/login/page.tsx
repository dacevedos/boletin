import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAppSession } from "@/lib/session";
import { getAuthSettings } from "@/lib/auth-settings";
import { safeCallbackPath } from "@/lib/auth-policy";
import { signInWithMicrosoft } from "@/app/auth-actions";
import { SeasonalSnow } from "@/components/catalogue/seasonal-snow";
import { ChristmasDecorations, ChristmasSprig, ChristmasStory } from "@/components/auth/christmas-login";
import { VelezMark } from "@/components/brand/velez-mark";
import styles from "@/components/auth/christmas-login.module.css";

export const metadata: Metadata = { title: "Iniciar sesión", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallbackPath(params.callbackUrl);
  if (await getAppSession()) redirect(callbackUrl);
  const configured = !!getAuthSettings();
  const error = params.error === "AccessDenied"
    ? "Esta cuenta no tiene acceso. Usa tu cuenta corporativa autorizada."
    : params.error ? "No pudimos iniciar sesión. Inténtalo de nuevo con tu cuenta corporativa." : null;

  return (
    <main className={styles.page} aria-labelledby="login-title" data-santa-host>
      <ChristmasDecorations />
      <div className={styles.snowfall}><SeasonalSnow variant="festive" /></div>
      <header className={styles.header}><div className={styles.brand}><span className={styles.brandMark} aria-hidden="true"><VelezMark /></span><span className={styles.brandName}>Boletín<span>Transformación Digital</span></span></div><span className={styles.edition}><span aria-hidden="true">✦</span> DICIEMBRE / 2026</span></header>
      <div className={styles.content}>
      <ChristmasStory />
      <div className={styles.cardWrap}>
      <ChristmasSprig />
      <section aria-labelledby="login-form-title" className={styles.card}>
        <p className={styles.cardTop}><span aria-hidden="true">✳</span> UN MES PARA ENCONTRARNOS</p>
        <h2 id="login-form-title">Un espacio para nuestro equipo.</h2>
        <p className={styles.description}>Entra con tu cuenta corporativa para explorar las ediciones.</p>
        {!configured && <p role="status" className={styles.status}>El acceso aún no está habilitado. Contacta al administrador.</p>}
        {configured && error && <p role="alert" className={styles.error}>{error}</p>}
        <form action={signInWithMicrosoft} className={styles.form}>
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          <button disabled={!configured} type="submit" className={styles.signIn}>
            <span className={styles.microsoft}><svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path fill="#f25022" d="M0 0h9v9H0z" /><path fill="#7fba00" d="M11 0h9v9h-9z" /><path fill="#00a4ef" d="M0 11h9v9H0z" /><path fill="#ffb900" d="M11 11h9v9h-9z" /></svg></span>
            Continuar con Microsoft
          </button>
        </form>
        <p className={styles.cardFoot}><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2" /><path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v2" /></svg> Acceso con tu cuenta corporativa</p>
      </section>
      <p className={styles.cardRibbon}><span aria-hidden="true">✦</span> Una Navidad muy nuestra <span aria-hidden="true">✦</span></p>
      </div>
      </div>
      <footer className={styles.footer}><p>Gerencia de Transformación Digital</p><p>Felices fiestas, equipo.</p></footer>
    </main>
  );
}
