import { signOutOfApplication } from "@/app/auth-actions";

export function SignOutButton() {
  return (
    <form action={signOutOfApplication}>
      <button type="submit" aria-label="Cerrar sesión" className="cursor-pointer rounded-md px-2 py-1.5 text-sm text-[#62656b] transition-colors hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202124]">
        <span className="sm:hidden">Salir</span>
        <span className="hidden sm:inline">Cerrar sesión</span>
      </button>
    </form>
  );
}
