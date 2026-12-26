function mixHex(from: string, to: string, t: number) {
  return "#" + [1, 3, 5].map((i) => {
    const a = parseInt(from.slice(i, i + 2), 16), b = parseInt(to.slice(i, i + 2), 16);
    return Math.round(a + (b - a) * t).toString(16).padStart(2, "0");
  }).join("").toUpperCase();
}

/** The color itself, then 10% steps toward black, white or gray. Black has no shades and white no tints, so those rows are left out. */
export function getVariationRows(hex: string) {
  const steps = (to: string) => Array.from({ length: 9 }, (_, i) => mixHex(hex, to, i / 10));
  return [
    { label: "Shades", note: "mixed with black", colors: steps("#000000") },
    { label: "Tints", note: "mixed with white", colors: steps("#FFFFFF") },
    { label: "Tones", note: "mixed with gray", colors: steps("#808080") },
  ].filter((row) => new Set(row.colors).size > 1);
}
