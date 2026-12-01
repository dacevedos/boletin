import type { DefaultSession } from "next-auth";
import "@auth/core/jwt";

declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
    tenantId: string;
    provider: string;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    tenantId?: string;
    provider?: string;
    sessionExpiresAt?: number;
  }
}
