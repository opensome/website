import { SHAPES, type ShapeName } from "@/lib/shapes-data";

/** A shape as a CSS polygon. Every shape has as many points, so a transition morphs one into another. */
export function shapePolygon(name: ShapeName) {
  return `polygon(${SHAPES[name].map(([x, y]) => `${x}% ${y}%`).join(",")})`;
}
