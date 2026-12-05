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
  goldDeep: '#7A5A22',
  burgundy: '#5C1F2E',
  forest: '#1E3A2B',
  clay: '#A65E3F',
  muted: '#6E6355',
  mutedLight: '#776C5B',
  line: 'rgba(11, 10, 9, 0.10)',
  white: '#FFFFFF',
  success: '#2F6B4F',
  danger: '#A33B3B',
};

export const fonts = {
  display: 'CormorantGaramond_600SemiBold',
  displayLight: 'CormorantGaramond_300Light',
  displayItalic: 'CormorantGaramond_500Medium_Italic',
  body: 'Jost_400Regular',
  medium: 'Jost_500Medium',
  semibold: 'Jost_600SemiBold',
  bold: 'Jost_700Bold',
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
