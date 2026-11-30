"use client";
/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-29
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { useCallback, useState } from "react";
import { BrandLoader } from "@/components/ui/brand-loader";

/** Foto de un ensamble con el logo de carga detrás hasta que aparece. */
export function BuildPhoto({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");
  // Una foto puede terminar (o fallar) antes de que React escuche `onLoad` y `onError`.
  const checkSettled = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setStatus(image.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  return (
    <div className="relative aspect-square overflow-hidden border border-hairline/50">
      {status !== "loaded" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {status === "loading" ? (
            <BrandLoader label="Cargando la foto" />
          ) : (
            <p className="text-sm text-component">No pudimos cargar la foto.</p>
          )}
        </div>
      )}
      {status !== "failed" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={checkSettled}
          src={src}
          alt={alt}
          // Cada ensamble se dibuja dos veces (carrusel móvil y grilla): lazy evita bajar la copia oculta.
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}
