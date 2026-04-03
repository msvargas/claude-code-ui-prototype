import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";

interface Palette {
  name: string;
  bg: string;
  text: string;
}

const palettes: Palette[] = [
  { name: "Red", bg: "oklch(55% 0.25 30)", text: "oklch(98% 0 0)" },
  { name: "Green", bg: "oklch(55% 0.2 150)", text: "oklch(98% 0 0)" },
  { name: "Blue", bg: "oklch(50% 0.2 260)", text: "oklch(98% 0 0)" },
  { name: "Cyan", bg: "oklch(60% 0.15 200)", text: "oklch(10% 0 0)" },
  { name: "Purple", bg: "oklch(45% 0.25 300)", text: "oklch(98% 0 0)" },
  { name: "Dark", bg: "oklch(18% 0.02 270)", text: "oklch(90% 0 0)" },
  { name: "Orange", bg: "oklch(65% 0.2 55)", text: "oklch(10% 0 0)" },
  { name: "Pink", bg: "oklch(60% 0.22 350)", text: "oklch(98% 0 0)" },
  { name: "Violet", bg: "oklch(40% 0.28 285)", text: "oklch(98% 0 0)" },
];

interface ThemeContextValue {
  palettes: Palette[];
  activePalette: Palette;
  setActivePalette: (palette: Palette) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activePalette, setActivePalette] = useState<Palette>(palettes[0]);

  useEffect(() => {
    document.documentElement.style.setProperty("--color-prototype-bg", activePalette.bg);
    document.documentElement.style.setProperty("--color-prototype-text", activePalette.text);
  }, [activePalette]);

  const setPalette = useCallback((palette: Palette) => {
    setActivePalette(palette);
  }, []);

  return (
    <ThemeContext value={{ palettes, activePalette, setActivePalette: setPalette }}>
      {children}
    </ThemeContext>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
