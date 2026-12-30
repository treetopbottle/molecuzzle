// The key: how many Bonds each Element on the Grid needs (Panel.05).
import type { KeyElement } from "./api.ts";
import { ELEMENTS as LOOKS } from "./elements.ts";

const SVGNS = "http://www.w3.org/2000/svg";
const KEY = 52, KEY_R = 12, STICK = 12; // the size of a key figure, its ball and its sticks

/** One figure of the key: the Element's ball, as many sticks round it as its number of bonds, and the number. */
function keyFigure(doc: Document, { symbol, valence }: KeyElement): HTMLElement {
  const look = LOOKS[symbol], c = KEY / 2;
  const svg = doc.createElementNS(SVGNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${KEY} ${KEY}`);
  svg.setAttribute("width", String(KEY));
  svg.setAttribute("height", String(KEY));
  svg.setAttribute("aria-hidden", "true");
  const add = (tag: string, attrs: Record<string, string | number>) => {
    const e = doc.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    svg.appendChild(e);
    return e;
  };
  for (let i = 0; i < valence; i++) { // evenly round the ball, from the top, clockwise
    const a = (i * 2 * Math.PI) / valence, dx = Math.sin(a), dy = -Math.cos(a);
    add("line", { class: "stick", x1: c + dx * KEY_R, y1: c + dy * KEY_R, x2: c + dx * (KEY_R + STICK), y2: c + dy * (KEY_R + STICK) });
  }
  add("circle", { cx: c, cy: c, r: KEY_R, fill: look.color, stroke: look.stroke });
  add("text", { class: "sym", x: c, y: c + .5, "text-anchor": "middle", "dominant-baseline": "central", fill: look.text }).textContent = symbol;
  const figure = doc.createElement("figure");
  figure.setAttribute("role", "img");
  figure.setAttribute("aria-label", `${look.name}: ${valence} bond${valence > 1 ? "s" : ""}`);
  const number = doc.createElement("figcaption");
  number.className = "valence";
  number.textContent = String(valence);
  figure.append(svg, number);
  return figure;
}

/** The key, with a figure per Element, in the order given. */
export function keyOf(doc: Document, elements: KeyElement[]): HTMLElement {
  const key = doc.createElement("div");
  key.className = "key";
  key.append(...elements.map(e => keyFigure(doc, e)));
  return key;
}
