/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Paleta Futurística - Preto, Cinza e Acentos
const tintColorLight = '#00d9ff'; // Ciano futurístico
const tintColorDark = '#00d9ff'; // Ciano futurístico

export const Colors = {
  light: {
    text: '#1a1a1a',
    background: '#ffffff',
    tint: tintColorLight,
    icon: '#4a5568',
    tabIconDefault: '#4a5568',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#e0e7ff',
    background: '#0a0e27',
    tint: tintColorDark,
    icon: '#6b7280',
    tabIconDefault: '#6b7280',
    tabIconSelected: tintColorDark,
  },
};

// Cores adicionais para gradientes
export const GradientColors = {
  primary: '#00d9ff',     // Ciano
  secondary: '#a855f7',   // Roxo
  dark1: '#0a0e27',       // Preto profundo
  dark2: '#1a1f3a',       // Cinza escuro
  dark3: '#2d3748',       // Cinza médio
  accent: '#06b6d4',      // Ciano mais escuro
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
