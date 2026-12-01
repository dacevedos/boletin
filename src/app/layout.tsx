import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SantaFlight } from "@/components/auth/santa/santa-flight";

export const metadata: Metadata = {
  title: { default: "Boletines · GTD", template: "%s · Boletines GTD" },
  description:
    "Las ideas, las personas y las historias de la Gerencia de Transformación Digital. Explora nuestros boletines mensuales.",
  applicationName: "Boletines GTD",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}<SantaFlight /></body>
    </html>
  );
}
