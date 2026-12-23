import { AppTheme } from "@/context/account-context";

export function getColors(theme: AppTheme) {
  return theme === "dark"
    ? {
        background: "#111827",
        surface: "#1f2937",
        surfaceAlt: "#374151",
        text: "#f9fafb",
        muted: "#cbd5e1",
        border: "#4b5563",
        accent: "#ef4444",
      }
    : {
        background: "#f6f3ee",
        surface: "#ffffff",
        surfaceAlt: "#f1ede6",
        text: "#171717",
        muted: "#666666",
        border: "#d8d2c8",
        accent: "#9b2c2c",
      };
}
