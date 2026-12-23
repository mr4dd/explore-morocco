import { AppTheme } from "@/context/account-context";

export function getColors(theme: AppTheme) {
  return theme === "dark"
    ? {
        background: "#111310",
        surface: "#1a1d18",
        surfaceAlt: "#262a23",
        text: "#f7f4ed",
        muted: "#aaa89f",
        border: "#34372f",
        accent: "#d94f38",
        accentSoft: "#4a2923",
        warm: "#e8b44a",
      }
    : {
        background: "#f7f5ef",
        surface: "#ffffff",
        surfaceAlt: "#f0eee7",
        text: "#20231d",
        muted: "#72766d",
        border: "#e8e4da",
        accent: "#b84a34",
        accentSoft: "#f6e7e2",
        warm: "#d8a83d",
      };
}
