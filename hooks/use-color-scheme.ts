import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  useColorScheme as _useColorScheme,
  type ColorSchemeName,
} from "react-native";

type ThemeContextType = {
  colorScheme: NonNullable<ColorSchemeName>;
  setColorScheme: (s: NonNullable<ColorSchemeName>) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = _useColorScheme() ?? "light";
  const [override, setOverride] = useState<NonNullable<ColorSchemeName> | null>(
    null
  );
  // read persisted preference on mount
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem("@app:color-scheme")
      .then((v: string | null) => {
        if (!mounted) return;
        if (v === "light" || v === "dark") setOverride(v);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const colorScheme = override ?? system;

  const value = useMemo(
    () => ({
      colorScheme: colorScheme as NonNullable<ColorSchemeName>,
      setColorScheme: (s: NonNullable<ColorSchemeName>) => {
        setOverride(s);
        AsyncStorage.setItem("@app:color-scheme", s).catch(() => {});
      },
      toggle: () =>
        setOverride((prev) => {
          const next = prev === "dark" ? "light" : "dark";
          AsyncStorage.setItem("@app:color-scheme", next).catch(() => {});
          return next;
        }),
    }),
    [colorScheme]
  );

  // While hydrating, still render children but the value will update once loaded.
  return React.createElement(ThemeContext.Provider, { value }, children);
}

export function useColorScheme() {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx.colorScheme;
  // fallback to system if provider not present
  return (_useColorScheme() ?? "light") as NonNullable<ColorSchemeName>;
}

export function useThemeActions() {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error("useThemeActions must be used within ThemeProvider");
  return { setColorScheme: ctx.setColorScheme, toggle: ctx.toggle };
}
