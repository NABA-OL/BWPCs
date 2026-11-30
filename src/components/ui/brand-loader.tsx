/*
 * Propiedad de BlacKraken Solutions
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-29
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
/** Contornos de la B, el ampersand y la W en Geist 800 (la letra del logo del header), en un lienzo de 182×60. */
const LETTERS = [
  "M9.8 50V10H26Q33.6 10 37.6 12.6Q41.7 15.2 41.7 20.9Q41.7 23.4 40.7 25.1Q39.8 26.9 37.9 28Q35.9 29 33.2 29.3L33.2 29.3Q38.2 29.7 40.8 32.2Q43.4 34.8 43.4 39Q43.4 44.6 39.3 47.3Q35.3 50 27.8 50ZM19.6 42.3H27.2Q30 42.3 31.8 41.2Q33.5 40 33.5 37.7Q33.5 35.4 31.8 34.2Q30 33 27.2 33H19.6ZM19.6 26.3H25.7Q28.4 26.3 30.1 25.2Q31.8 24.2 31.8 22Q31.8 19.8 30.2 18.7Q28.5 17.7 25.7 17.7H19.6Z",
  "M72.4 50.9Q65 50.9 61.2 48.1Q57.4 45.3 57.4 40.1Q57.4 37.6 58.3 35.5Q59.2 33.5 61 31.7Q62.9 29.9 65.9 28.2Q64.6 26.8 63.7 25.5Q62.8 24.2 62.3 22.8Q61.8 21.3 61.8 19.6Q61.8 14.9 65.1 12Q68.4 9.1 74.6 9.1Q79 9.1 81.9 10.4Q84.8 11.7 86.2 14Q87.7 16.2 87.7 19Q87.7 22.7 85.5 25.1Q83.3 27.5 78.9 29.8L84.3 36.4Q85.5 34.6 85.6 31.4L95.5 32.3Q95.2 35.5 93.9 38.4Q92.7 41.3 90.7 43.5L96.3 50H85L83.7 48.5Q81.9 49.6 78.9 50.2Q75.8 50.9 72.4 50.9ZM73.1 42.6Q74.6 42.6 75.7 42.3Q76.7 42.1 77.4 41.6L70.9 33.8Q69.2 34.9 68.3 36.1Q67.5 37.3 67.5 38.8Q67.5 40.5 69 41.6Q70.5 42.6 73.1 42.6ZM74 24.4Q75.3 23.7 76.1 23Q76.9 22.3 77.3 21.5Q77.7 20.8 77.7 19.9Q77.7 18.6 77 17.9Q76.2 17.1 74.8 17.1Q73.3 17.1 72.5 17.9Q71.7 18.7 71.7 20.1Q71.7 20.7 71.9 21.4Q72.1 22.1 72.7 22.8Q73.2 23.5 74 24.4Z",
  "M119.6 50 108.7 10H118.8L125.3 36.4L131.8 10H139.9L146.5 36.4L152.9 10H163L152.2 50H142L135.9 26.2L129.8 50Z",
];

const glyphs = LETTERS.map((d) => <path key={d} d={d} pathLength={1} />);

/**
 * Logo de carga "B & W": un trazo recorre las letras mientras se encienden por turnos y el cuadrito titila y gira
 * (animación en `globals.css`, solo sin movimiento reducido). Los colores van como atributos: sin ese CSS se ve quieto.
 */
export function BrandLoader({ width = 64, label = "Cargando" }: { width?: number; label?: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 182 60"
      width={width}
      height={Math.round((width * 60) / 182)}
      className="bw-loader"
      strokeWidth={1.8}
    >
      <g fill="var(--color-hairline)">{glyphs}</g>
      <g className="bw-loader-ink" fill="var(--color-panda)" stroke="var(--color-panda)">
        {glyphs}
      </g>
      <rect className="bw-loader-dot" x={169} y={10} width={9} height={9} fill="var(--color-accent)" />
    </svg>
  );
}
