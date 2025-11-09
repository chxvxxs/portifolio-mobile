import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  useColorScheme as useRNColorScheme,
  type ColorSchemeName,
} from "react-native";

/**
 * Web-specific implementation of the color-scheme hook and a lightweight ThemeProvider
 * so imports from '@/hooks/use-color-scheme' have the same shape on web and native.
 */

type ThemeContextType = {
  colorScheme: NonNullable<ColorSchemeName>;
  setColorScheme: (s: NonNullable<ColorSchemeName>) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useRNColorScheme() ?? "light";
  const [override, setOverride] = useState<NonNullable<ColorSchemeName> | null>(
    null
  );

  const colorScheme = override ?? system;

  const value = useMemo(
    () => ({
      colorScheme: colorScheme as NonNullable<ColorSchemeName>,
      setColorScheme: (s: NonNullable<ColorSchemeName>) => setOverride(s),
      toggle: () => setOverride((prev) => (prev === "dark" ? "light" : "dark")),
    }),
    [colorScheme]
  );

  return React.createElement(ThemeContext.Provider, { value }, children);
}

export function useThemeActions() {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useThemeActions must be used within ThemeProvider");
  return { setColorScheme: ctx.setColorScheme, toggle: ctx.toggle };
}

export function useColorScheme() {
  // To support static rendering, this value needs to be re-calculated on the client side for web
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme as NonNullable<ColorSchemeName>;
  }

  return "light";
}
