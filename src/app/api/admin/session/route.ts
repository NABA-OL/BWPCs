/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-26
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { getSessionSecondsLeft } from "@/lib/auth/session";

// Fuera de /admin a propósito: con la sesión vencida debe responder 0, no redirigir al ingreso.
export async function GET(): Promise<Response> {
  return Response.json(
    { secondsLeft: await getSessionSecondsLeft() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
