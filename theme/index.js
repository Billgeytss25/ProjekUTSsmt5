import { useColorScheme } from 'react-native';
import { palette } from './colors';

// Hook tema sederhana mengikuti system theme
export function useThemeColors() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return {
    primary: palette.navy700,
    primaryText: palette.white,

    background: isDark ? palette.slate900 : palette.white,
    surface: isDark ? palette.slate800 : palette.slate50,

    text: isDark ? palette.slate100 : palette.navy900,
    subtext: isDark ? palette.slate300 : palette.slate600,

    border: isDark ? palette.slate700 : palette.slate200,
    tagBg: isDark ? 'rgba(30,58,138,0.25)' : 'rgba(30,58,138,0.08)',
    tagText: isDark ? palette.slate100 : palette.navy700,

    cardShadow: isDark ? 'rgba(0,0,0,0.35)' : 'rgba(11,31,59,0.08)'
  };
}