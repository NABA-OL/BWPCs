/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-29
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
/** Trazos de la B, el ampersand y la W en un lienzo de 166×60. */
const LETTERS = [
  "M10 50V10H24C38 10 38 29 24 29H10M24 29C42 29 42 50 24 50H10",
  "M86 50L64 24C58 17 62 9 70 9C79 9 81 19 72 25L63 31C54 38 58 51 70 51C79 51 84 44 86 36",
  "M100 10L110 50L121 20L132 50L142 10",
];

const strokes = LETTERS.map((d) => <path key={d} d={d} pathLength={1} />);

/**
 * Logo de carga "B & W": un trazo recorre las letras mientras se encienden por turnos y el cuadrito titila y gira
 * (animación en `globals.css`, solo sin movimiento reducido). Los colores van como atributos: sin ese CSS se ve quieto.
 */
export function BrandLoader({ width = 64, label = "Cargando" }: { width?: number; label?: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 166 60"
      width={width}
      height={Math.round((width * 60) / 166)}
      className="bw-loader"
      fill="none"
      strokeWidth={7}
      strokeLinecap="square"
    >
      <g stroke="var(--color-hairline)">{strokes}</g>
      <g className="bw-loader-ink" stroke="var(--color-panda)">
        {strokes}
      </g>
      <rect className="bw-loader-dot" x={151} y={6} width={10} height={10} fill="var(--color-accent)" />
    </svg>
  );
}
