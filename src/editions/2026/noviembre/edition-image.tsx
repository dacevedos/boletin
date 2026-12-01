"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Conserva el arte o las iniciales de respaldo cuando una foto no está disponible. */
export function EditionImage({
  src,
  fallbackSrc,
  photoSlot = false,
  ...props
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  fallbackSrc?: string;
  photoSlot?: boolean;
}) {
  const [source, setSource] = useState(src);
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);

  // Una imagen en caché puede terminar de cargar antes de la hidratación.
  useEffect(() => {
    const element = image.current;
    if (!element?.complete) return;
    if (element.naturalWidth > 0) {
      if (photoSlot) element.parentElement?.classList.add("has-photo");
    } else if (fallbackSrc && source !== fallbackSrc) {
      setSource(fallbackSrc);
    } else {
      setFailed(true);
      if (photoSlot) element.parentElement?.classList.remove("has-photo");
    }
  }, [source, fallbackSrc, photoSlot]);

  return (
    // Las dimensiones de estas imágenes editoriales se definen en el diseño de noviembre.
    <img
      {...props}
      ref={image}
      src={source}
      hidden={failed}
      onLoad={(event) => {
        if (photoSlot && event.currentTarget.naturalWidth > 0) {
          event.currentTarget.parentElement?.classList.add("has-photo");
        }
      }}
      onError={(event) => {
        if (fallbackSrc && source !== fallbackSrc) {
          setSource(fallbackSrc);
        } else {
          setFailed(true);
          if (photoSlot) event.currentTarget.parentElement?.classList.remove("has-photo");
        }
      }}
    />
  );
}
