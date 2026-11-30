"use client";
/*
 * Propiedad de BlacKraken Solutions <blackraken.com>
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-08-13
 *  * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */

import { useEffect, useRef, useState } from "react";
import { BrandLoader } from "@/components/ui/brand-loader";

/** Si Instagram no responde en este tiempo (bloqueador, red), se ofrece el enlace directo. */
const FALLBACK_AFTER_MS = 12_000;

interface Props {
  url: string;
}

export function InstagramEmbed({ url }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "slow">("loading");

  // El script de Instagram inserta un iframe y retira el `blockquote` cuando la publicación ya se ve.
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const timer = window.setTimeout(
      () => setStatus((current) => (current === "loaded" ? current : "slow")),
      FALLBACK_AFTER_MS,
    );
    const check = () => {
      if (element.querySelector("iframe") && !element.querySelector("blockquote")) {
        setStatus("loaded");
      }
    };
    const observer = new MutationObserver(check);
    observer.observe(element, { childList: true, subtree: true });
    check();
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [url]);

  useEffect(() => {
    const win = window as Window & {
      instgrm?: { Embeds: { process: () => void } };
    };
    if (win.instgrm) {
      win.instgrm.Embeds.process();
    } else if (!document.getElementById("ig-embed-js")) {
      const s = document.createElement("script");
      s.id = "ig-embed-js";
      s.src = "https://www.instagram.com/embed.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, [url]);

  return (
    <div className={`relative ${status === "loaded" ? "" : "min-h-96"}`}>
      {/* Contenedor propio: Instagram reemplaza sus hijos y React no debe insertar nada junto a ellos. */}
      <div ref={host} className="flex justify-center">
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{
            maxWidth: 540,
            width: "calc(100% - 2px)",
            minWidth: 0,
            margin: "0 auto",
          }}
        />
      </div>
      {status !== "loaded" && (
        <div className="absolute inset-0 flex items-center justify-center border border-hairline/50">
          {status === "loading" ? (
            <BrandLoader label="Cargando la publicación" />
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent underline underline-offset-4"
            >
              Ver en Instagram
            </a>
          )}
        </div>
      )}
    </div>
  );
}
