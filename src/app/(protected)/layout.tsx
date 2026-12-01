import { requireSession } from "@/lib/session";
import { SessionBoundary } from "@/components/auth/session-boundary";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();
  return <SessionBoundary expiresAt={Date.parse(session.expires)}>{children}</SessionBoundary>;
}
