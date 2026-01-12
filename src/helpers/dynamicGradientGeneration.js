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

export const getContrastColor = (hexColor) => {
    if (!hexColor) return "#ffffff"; // Default fallback

    // Remove hash if present
    const hex = hexColor.replace("#", "");

    // Convert to RGB
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    // Calculate YIQ (perceived brightness)
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;

    // Return Black for light backgrounds, White for dark backgrounds
    return yiq >= 128 ? "#000000" : "#ffffff";
};