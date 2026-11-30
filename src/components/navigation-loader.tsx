"use client";
/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-29
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLoader } from "@/components/ui/brand-loader";
import { NAVIGATION_START_EVENT } from "@/lib/navigation-events";

/** Un cambio de página más rápido que esto no muestra nada (evita el parpadeo). */
const SHOW_DELAY_MS = 300;
/** Tope por si la navegación no llega a cambiar de ruta (p. ej. una redirección de vuelta). */
const GIVE_UP_MS = 15_000;

/** Logo de carga centrado mientras un cambio de página tarda. No bloquea los clics. */
export function NavigationLoader() {
  const pathname = usePathname();
  // La clave reinicia la espera al llegar a otra ruta: se desmonta, limpia sus temporizadores y se oculta.
  return <PendingNavigation key={pathname} pathname={pathname} />;
}

function PendingNavigation({ pathname }: { pathname: string }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    let timers: number[] = [];
    const clear = () => timers.forEach((timer) => window.clearTimeout(timer));
    const onStart = (event: Event) => {
      const url = new URL((event as CustomEvent<string>).detail, window.location.origin);
      clear();
      // Anclas y filtros de la misma página no son un cambio de página.
      if (url.pathname === pathname) {
        setSlow(false);
        return;
      }
      timers = [
        window.setTimeout(() => setSlow(true), SHOW_DELAY_MS),
        window.setTimeout(() => setSlow(false), GIVE_UP_MS),
      ];
    };
    window.addEventListener(NAVIGATION_START_EVENT, onStart);
    return () => {
      window.removeEventListener(NAVIGATION_START_EVENT, onStart);
      clear();
    };
  }, [pathname]);

  if (!slow) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center print:hidden">
      <div className="border border-hairline bg-vanilla px-6 py-5">
        <BrandLoader label="Cargando la página" />
      </div>
    </div>
  );
}
