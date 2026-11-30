/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-29
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { NAVIGATION_START_EVENT } from "@/lib/navigation-events";

/** Gancho de Next: se llama al empezar cada navegación (enlaces, `router.push` y atrás/adelante). */
export function onRouterTransitionStart(url: string): void {
  window.dispatchEvent(new CustomEvent<string>(NAVIGATION_START_EVENT, { detail: url }));
}
