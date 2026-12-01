import { useWindowDimensions, Platform } from 'react-native';

export const COLORS = {
  white: '#FFFFFF',
  surface: '#F4F5F7',
  border: '#E5E7EB',
  muted: '#525866',
  ink: '#0F1115',
  blue: '#2563EB',
} as const;

export const RADIUS = {
  none: 0,
  tag: 2,
  control: 4,
  card: 4,
  panel: 6,
} as const;

export const FONTS = {
  sansRegular: Platform.select({
    web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    default: 'PlusJakartaSans_400Regular',
  }) as string,
  sansMedium: Platform.select({
    web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    default: 'PlusJakartaSans_500Medium',
  }) as string,
  sansSemiBold: Platform.select({
    web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    default: 'PlusJakartaSans_600SemiBold',
  }) as string,
  sansBold: Platform.select({
    web: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    default: 'PlusJakartaSans_700Bold',
  }) as string,
  monoRegular: Platform.select({
    web: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    default: 'IBMPlexMono_400Regular',
  }) as string,
  monoMedium: Platform.select({
    web: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    default: 'IBMPlexMono_500Medium',
  }) as string,
  monoSemiBold: Platform.select({
    web: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    default: 'IBMPlexMono_600SemiBold',
  }) as string,
} as const;

export const MAX_WIDTH = 1240;

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;
  const isCompactNav = width < 900;

  const containerPadding = isMobile ? 16 : isTablet ? 28 : 40;
  const sectionGap = isMobile ? 56 : isTablet ? 76 : 96;
  const productColumns = isMobile ? 2 : isTablet ? 3 : 4;

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    isCompactNav,
    containerPadding,
    sectionGap,
    productColumns,
  };
}

export function formatIDR(amount: number): string {
  const formatted = amount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
}
