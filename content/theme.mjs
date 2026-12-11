/** Tinta Lontara: a contemporary brand interpretation, not official adat colors. */
export const theme = {
  name: "Tinta Lontara",
  brand: "#173d32",
  paper: "#f4f0e6",
  paperMuted: "#e5e0d3",
  gold: "#b38c3c",
  ink: "#20251f",
  inkMuted: "#596151",
  darkSurface: "#292f28",
};

const colors = new Map([
  ["#3a1fff", theme.brand],
  ["#ff5b2e", theme.gold],
  ["#f3f0e7", theme.paper],
  ["#e8e3d6", theme.paperMuted],
  ["#121212", theme.ink],
  ["#55524b", theme.inkMuted],
  ["#1c1c1c", theme.ink],
  ["#1a1a1a", theme.ink],
  ["#2a2a2a", theme.darkSurface],
  ["#2b2b2a", theme.darkSurface],
  ["#e9e6dc", theme.paper],
]);

export function applyPalette(source) {
  return source.replace(/#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/gi, color => {
    const key = color.slice(0, 7).toLowerCase();
    return colors.has(key) ? colors.get(key) + color.slice(7) : color;
  })
    .replace(/rgba\(18,\s*18,\s*18,/g, "rgba(32,37,31,")
    .replace(/rgba\(243,\s*240,\s*231,/g, "rgba(244,240,230,");
}

export function applyShaderPalette(source, file) {
  // These are color uniforms, not fluid/physics coefficients. Preserve simulation
  // behavior and Three.js internals. Footer ink must contrast with its dark field.
  const primary = file.startsWith("HeroLiquid-") ? theme.brand : theme.gold;
  const accent = file.startsWith("FluidField-") ? theme.paper : theme.gold;
  const numbers = new Map([
    ["3809279", Number.parseInt(primary.slice(1), 16)],
    ["16735022", Number.parseInt(accent.slice(1), 16)],
    ["15986919", Number.parseInt(theme.paper.slice(1), 16)],
  ]);
  return applyPalette(source)
    .replace(/\b(?:3809279|16735022|15986919)\b/g, value => String(numbers.get(value)))
    .replace(/0x3a1fff\b/gi, `0x${primary.slice(1)}`)
    .replace(/0xf3f0e7\b/gi, `0x${theme.paper.slice(1)}`);
}
