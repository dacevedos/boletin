import { requireSession } from "@/lib/session";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  await requireSession();
  return children;
}
