import { Platform } from 'react-native';

export const colors = {
  ink: '#0B0A09',
  inkSoft: '#171310',
  inkLine: 'rgba(247, 241, 229, 0.14)',
  ivory: '#F7F1E5',
  ivorySoft: '#FBF7EE',
  ivoryDeep: '#EDE2CE',
  gold: '#C6A15A',
  goldBright: '#DDBB74',
  burgundy: '#5C1F2E',
  forest: '#1E3A2B',
  clay: '#A65E3F',
  muted: '#7C7264',
  mutedLight: '#A89C8A',
  line: 'rgba(11, 10, 9, 0.10)',
  white: '#FFFFFF',
  success: '#2F6B4F',
  danger: '#A33B3B',
};

const titleFamily = Platform.select({
  web: 'Tahoma',
  ios: 'System',
  android: 'sans-serif',
  default: 'Tahoma',
}) as string;

export const fonts = {
  display: titleFamily,
  displayLight: titleFamily,
  displayItalic: titleFamily,
  body: titleFamily,
  medium: titleFamily,
  semibold: titleFamily,
  bold: titleFamily,
};

export const cardShadow = Platform.select({
  web: { boxShadow: '0 10px 30px rgba(11, 10, 9, 0.08)' },
  default: {
    shadowColor: colors.ink,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
}) as object;

export const layout = {
  page: 20,
  maxWidth: 1080,
  radius: 18,
  radiusSmall: 12,
};

export function kickerStyle() {
  return {
    fontFamily: fonts.semibold,
    fontSize: 10,
    letterSpacing: 2.2,
    textTransform: 'uppercase' as const,
    color: colors.muted,
  };
}
