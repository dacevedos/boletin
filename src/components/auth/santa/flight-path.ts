export interface FlightViewport {
  width: number;
  height: number;
  spriteWidth: number;
  spriteHeight: number;
}

export interface FlightPoint {
  x: number;
  y: number;
  tilt: number;
  offset: number;
}

export interface SantaRoute {
  direction: "right" | "left";
  duration: number;
  gap: number;
  points: FlightPoint[];
}

/** Cada pasada nace y termina fuera de la pantalla; solo las alturas cambian al azar. */
export function createSantaRoute(viewport: FlightViewport, random: () => number = Math.random): SantaRoute {
  const sample = () => Math.max(0, Math.min(1, random()));
  const direction = sample() < .5 ? "right" : "left";
  const margin = Math.min(24, viewport.height * .06);
  const maxY = Math.max(0, viewport.height - viewport.spriteHeight - margin);
  const minY = Math.min(margin, maxY);
  const randomY = () => minY + sample() * (maxY - minY);
  const from = direction === "right" ? -viewport.spriteWidth - 40 : viewport.width + 40;
  const to = direction === "right" ? viewport.width + 40 : -viewport.spriteWidth - 40;
  const heights = [randomY(), randomY(), randomY()];
  const at = (offset: number, y: number, tilt: number): FlightPoint => ({ x: from + (to - from) * offset, y, tilt, offset });
  const tilt = (heights[1] >= heights[0] ? 1 : -1) * (direction === "right" ? 1 : -1) * (2 + sample() * 4);
  return {
    direction,
    duration: 13_000 + sample() * 9_000,
    gap: 600 + sample() * 1_200,
    points: [
      at(0, heights[0], 0),
      at(.2, heights[0] * .7 + heights[1] * .3, tilt * .6),
      at(.4, heights[0] * .2 + heights[1] * .8, tilt),
      at(.6, heights[1] * .8 + heights[2] * .2, -tilt * .5),
      at(.8, heights[1] * .3 + heights[2] * .7, -tilt * .7),
      at(1, heights[2], 0),
    ],
  };
}
