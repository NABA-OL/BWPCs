"use client";
/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-26
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/** Margen (s) para no enviar un guardado que vencería en el camino. */
const EXPIRY_MARGIN_SECONDS = 30;

const deadlineFrom = (secondsLeft: number): number =>
  Date.now() + (secondsLeft - EXPIRY_MARGIN_SECONDS) * 1000;

/**
 * Cuando vence la sesión del admin, bloquea el panel con un diálogo sin desmontar la página:
 * nada se envía (el proxy redirigiría el guardado y fallaría) y lo escrito se conserva
 * mientras se ingresa en otra pestaña.
 */
export function SessionExpiryGuard({ secondsLeft }: { secondsLeft: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const deadline = useRef(Number.POSITIVE_INFINITY);
  const timer = useRef<number | undefined>(undefined);
  const [expired, setExpired] = useState(false);
  const [notice, setNotice] = useState("");

  const schedule = useCallback((seconds: number) => {
    deadline.current = deadlineFrom(seconds);
    window.clearTimeout(timer.current);
    const wait = deadline.current - Date.now();
    setExpired(wait <= 0);
    if (wait > 0) timer.current = window.setTimeout(() => setExpired(true), wait);
  }, []);

  /** Pregunta al servidor: cubre el ingreso o el cierre de sesión hechos en otra pestaña. */
  const refresh = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch("/api/admin/session", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const body = (await response.json()) as { secondsLeft: number };
      schedule(body.secondsLeft);
      return body.secondsLeft > EXPIRY_MARGIN_SECONDS;
    } catch (error) {
      // Sin respuesta se conserva el último plazo conocido.
      console.error("[admin] no se pudo consultar la sesión", error);
      setNotice("No pudimos comprobar la sesión. Revisa tu conexión.");
      return false;
    }
  }, [schedule]);

  useEffect(() => {
    schedule(secondsLeft);
    return () => window.clearTimeout(timer.current);
  }, [secondsLeft, schedule]);

  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    // Tras suspender el equipo el temporizador puede llegar tarde: se revisa también al enviar.
    const onSubmit = (event: SubmitEvent) => {
      if (Date.now() < deadline.current) return;
      event.preventDefault();
      setExpired(true);
    };
    document.addEventListener("visibilitychange", onReturn);
    window.addEventListener("focus", onReturn);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("visibilitychange", onReturn);
      window.removeEventListener("focus", onReturn);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, [refresh]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (expired && !element.open) element.showModal();
    if (!expired && element.open) element.close();
  }, [expired]);

  async function confirmLogin() {
    setNotice("");
    if (!(await refresh())) {
      setNotice((current) => current || "Todavía no vemos tu ingreso.");
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="session-expired-title"
      onCancel={(event) => event.preventDefault()}
      // Un segundo Escape cierra el diálogo aunque se cancele el primero: se vuelve a abrir.
      onClose={() => {
        if (expired) dialog.current?.showModal();
      }}
      className="m-auto w-[min(28rem,calc(100%-2rem))] border-2 border-panda bg-vanilla p-6 text-panda backdrop:bg-panda/60"
    >
      <h2 id="session-expired-title" className="text-xl font-extrabold tracking-tight">
        Tu sesión venció
      </h2>
      <p className="mt-3 text-sm leading-relaxed">
        Lo que escribiste sigue aquí. Ingresa en otra pestaña, vuelve a esta y guarda.
      </p>
      <p role="status" className="mt-3 text-sm text-accent">
        {notice}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a
          href="/admin/login"
          target="_blank"
          rel="noopener"
          className="text-sm font-medium text-accent underline underline-offset-4"
        >
          Ingresar en otra pestaña
        </a>
        <Button type="button" variant="secondary" onClick={() => void confirmLogin()}>
          Ya ingresé
        </Button>
      </div>
    </dialog>
  );
}
