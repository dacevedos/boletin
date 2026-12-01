type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void | Promise<void>;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => void | Promise<void> };

export function fullscreenElement(): Element | null {
  return document.fullscreenElement ?? (document as WebkitDocument).webkitFullscreenElement ?? null;
}

/** Llamar directamente desde un clic/tecla, antes de ceder la activación del usuario. */
export async function enterFullscreen(element: HTMLElement): Promise<boolean> {
  if (fullscreenElement() === element) return true;
  if (element.requestFullscreen) await element.requestFullscreen();
  else if ((element as WebkitElement).webkitRequestFullscreen) await (element as WebkitElement).webkitRequestFullscreen!();
  else return false;
  return true;
}

export async function exitFullscreen() {
  if (!fullscreenElement()) return;
  if (document.exitFullscreen) await document.exitFullscreen();
  else await (document as WebkitDocument).webkitExitFullscreen?.();
}
