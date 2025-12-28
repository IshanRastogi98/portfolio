export const DEFAULT_PROJECT_COLOR = "#6366F1"; // Indigo-500

function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const bigint = parseInt(clean, 16);
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    };
}

function rgbToRgba({ r, g, b }, alpha) {
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function adjustColor({ r, g, b }, amount) {
    return {
        r: Math.min(255, Math.max(0, r + amount)),
        g: Math.min(255, Math.max(0, g + amount)),
        b: Math.min(255, Math.max(0, b + amount)),
    };
}
export function generateSoftGradient(hexIn) {
    let hex = hexIn
    if (!hex || hex.length === 0) {
        return "linear-gradient(to right, #4facfe 0%, #00f2fe 100%)"
    }
    const base = hexToRgb(hex);

    const light = adjustColor(base, 40);
    const dark = adjustColor(base, -40);

    return `linear-gradient(
    135deg,
    ${rgbToRgba(light, 0.35)},
    ${rgbToRgba(base, 0.45)},
    ${rgbToRgba(dark, 0.35)}
  )`;
}