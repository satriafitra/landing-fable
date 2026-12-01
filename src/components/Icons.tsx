import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { COLORS } from '../theme';

interface IconProps {
  size?: number;
  color?: string;
}

const svgA11yProps = Platform.OS === 'web' ? ({ 'aria-hidden': true } as any) : { accessible: false };

export function BrandMark({ color = COLORS.ink }: { color?: string }) {
  return (
    <View
      style={styles.brandGrid}
      {...(Platform.OS === 'web'
        ? ({ 'aria-hidden': true } as any)
        : { accessible: false, importantForAccessibility: 'no-hide-descendants' })}
    >
      <View style={[styles.brandSq, { backgroundColor: color }]} />
      <View style={[styles.brandSq, { backgroundColor: color }]} />
      <View style={[styles.brandSq, { backgroundColor: color }]} />
      <View style={[styles.brandSq, { backgroundColor: COLORS.blue }]} />
    </View>
  );
}

export function SearchIcon({ size = 18, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...svgA11yProps}>
      <Circle cx="9" cy="9" r="6" stroke={color} strokeWidth="1.75" />
      <Line x1="13.5" y1="13.5" x2="18" y2="18" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
    </Svg>
  );
}

export function CartIcon({ size = 18, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...svgA11yProps}>
      <Path
        d="M3 4H5.5L7.1 12.5H15.9L17.5 6.5H6.2"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <Circle cx="8.2" cy="16.2" r="1.25" fill={color} />
      <Circle cx="14.8" cy="16.2" r="1.25" fill={color} />
    </Svg>
  );
}

export function MenuIcon({ size = 18, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...svgA11yProps}>
      <Line x1="3" y1="6.5" x2="17" y2="6.5" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
      <Line x1="3" y1="13.5" x2="17" y2="13.5" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
    </Svg>
  );
}

export function CloseIcon({ size = 18, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...svgA11yProps}>
      <Line x1="4.5" y1="4.5" x2="15.5" y2="15.5" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
      <Line x1="15.5" y1="4.5" x2="4.5" y2="15.5" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
    </Svg>
  );
}

export function PlusIcon({ size = 14, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...svgA11yProps}>
      <Line x1="8" y1="3" x2="8" y2="13" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
      <Line x1="3" y1="8" x2="13" y2="8" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
    </Svg>
  );
}

export function MinusIcon({ size = 14, color = COLORS.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...svgA11yProps}>
      <Line x1="3" y1="8" x2="13" y2="8" stroke={color} strokeWidth="1.75" strokeLinecap="square" />
    </Svg>
  );
}

export function CheckIcon({ size = 14, color = COLORS.white }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...svgA11yProps}>
      <Path d="M3 8.5L6.5 12L13 4.5" stroke={color} strokeWidth="1.9" strokeLinecap="square" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  brandGrid: {
    width: 18,
    height: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  brandSq: {
    width: 8,
    height: 8,
    borderRadius: 1,
  },
});
