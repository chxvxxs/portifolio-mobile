import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as NavThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ThemeProvider, useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <ThemedNavigator />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function ThemedNavigator() {
  const colorScheme = useColorScheme();
  const navTheme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

  // Aplicar tema futurístico
  const futuristicTheme = {
    ...navTheme,
    colors: {
      ...navTheme.colors,
      background: "#0a0e27",
      primary: "#00d9ff",
    },
  };

  return (
    <NavThemeProvider value={futuristicTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{
            presentation: "modal",
            headerShown: false,
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </NavThemeProvider>
  );
}
