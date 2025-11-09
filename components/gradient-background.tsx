import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useColorScheme } from "@/hooks/use-color-scheme";

interface GradientBackgroundProps {
  children?: React.ReactNode;
}

export function GradientBackground({ children }: GradientBackgroundProps) {
  const colorScheme = useColorScheme();

  // Cores baseadas no tema
  const gradientColors: readonly [string, string] =
    colorScheme === "dark"
      ? ["#0a0e27", "#a855f7"] // Preto para roxo (tema escuro - invertido)
      : ["#ffffff", "#e0e7ff"]; // Branco para cinza claro (tema claro - invertido)

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  gradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});
