/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColor = '#FC8019'; // Signature Swiggy Orange Accent

export const Colors = {
  light: {
    text: '#1E2022', // Dark Slate for high readability
    background: '#FFFFFF', // Clean White canvas background
    tint: tintColor,
    icon: '#686B78', // Swiggy Gray for line-art icons
    tabIconDefault: '#686B78',
    tabIconSelected: tintColor,
    primary: tintColor,
    success: '#10B981', // Emerald Green for slots
    card: '#FFFFFF', // Clean white card background
    border: '#E9E9EB', // Very subtle light borders
    muted: '#7E808C', // Muted secondary text
  },
  dark: {
    text: '#1E2022', // Dark Slate
    background: '#FFFFFF', // Clean White canvas background
    tint: tintColor,
    icon: '#686B78',
    tabIconDefault: '#686B78',
    tabIconSelected: tintColor,
    primary: tintColor,
    success: '#10B981',
    card: '#FFFFFF',
    border: '#E9E9EB',
    muted: '#7E808C',
  },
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
