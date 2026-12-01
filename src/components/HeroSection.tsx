import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, formatIDR, useResponsive } from '../theme';
import { HERO_COMBO } from '../data/catalog';
import { SmartImage } from './SmartImage';
import { SectionKey } from './Navbar';

interface HeroSectionProps {
  onNavigate: (section: SectionKey) => void;
  onAddHeroSet: () => void;
  heroAdded: boolean;
}

export function HeroSection({ onNavigate, onAddHeroSet, heroAdded }: HeroSectionProps) {
  const { isMobile, isTablet, isDesktop, containerPadding } = useResponsive();

  const titleSize = isMobile ? 32 : isTablet ? 42 : 50;
  const titleLineHeight = isMobile ? 38 : isTablet ? 48 : 56;

  return (
    <View
      role={Platform.OS === 'web' ? 'region' : undefined}
      aria-label="Pengenalan GRIDLAB"
      style={[
        styles.section,
        {
          paddingTop: isMobile ? 28 : isTablet ? 44 : 56,
          paddingBottom: isMobile ? 44 : isTablet ? 64 : 80,
          paddingHorizontal: containerPadding,
        },
      ]}
    >
      <View
        style={[
          styles.grid,
          {
            flexDirection: isDesktop ? 'row' : 'column',
            gap: isDesktop ? 48 : isTablet ? 36 : 28,
            alignItems: isDesktop ? 'center' : 'stretch',
          },
        ]}
      >
        {/* Left Column: Sharp Editorial Copy */}
        <View style={[styles.copyCol, isDesktop ? { flex: 5 } : null]}>
          <Text
            role={Platform.OS === 'web' ? 'heading' : undefined}
            aria-level={1}
            style={[
              styles.headline,
              { fontSize: titleSize, lineHeight: titleLineHeight },
            ]}
          >
            Meja kerja terukur, bebas kabel berserakan.
          </Text>

          <Text style={[styles.lead, { fontSize: isMobile ? 15 : 17, lineHeight: isMobile ? 24 : 27 }]}>
            Perlengkapan desk setup berbahan aluminium CNC 6061, felt wol merino 4 mm, dan saluran kabel magnetik. Dirancang dengan dimensi presisi untuk menyusun monitor, laptop, serta jalur daya dalam satu bidang yang rapi.
          </Text>

          <View style={[styles.ctaRow, isMobile && styles.ctaRowMobile]}>
            <Pressable
              onPress={() => onNavigate('katalog')}
              accessibilityRole="button"
              style={({ hovered, pressed }) => [
                styles.primaryBtn,
                isMobile && styles.fullWidthBtn,
                hovered && styles.primaryBtnHover,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.primaryBtnText}>Lihat Katalog</Text>
            </Pressable>

            <Pressable
              onPress={() => onNavigate('bundle')}
              accessibilityRole="button"
              style={({ hovered, pressed }) => [
                styles.outlineBtn,
                isMobile && styles.fullWidthBtn,
                hovered && styles.outlineBtnHover,
                pressed && styles.btnPressed,
              ]}
            >
              {({ hovered }) => (
                <Text style={[styles.outlineBtnText, hovered && styles.outlineBtnTextHover]}>
                  Eksplor Bundle
                </Text>
              )}
            </Pressable>
          </View>

          <View style={styles.specStrip}>
            <View style={styles.specStripItem}>
              <Text style={styles.specStripLabel}>Struktur</Text>
              <Text style={styles.specStripValue}>Alu 6061-T6</Text>
            </View>
            <View style={styles.specDivider} />
            <View style={styles.specStripItem}>
              <Text style={styles.specStripLabel}>Toleransi CNC</Text>
              <Text style={styles.specStripValue}>+/- 0,1 mm</Text>
            </View>
            <View style={styles.specDivider} />
            <View style={styles.specStripItem}>
              <Text style={styles.specStripLabel}>Garansi Rangka</Text>
              <Text style={styles.specStripValue}>5 Tahun</Text>
            </View>
          </View>
        </View>

        {/* Right Column: Studio Product Showcase + Monospaced Tech Spec Panel */}
        <View style={[styles.showcaseCol, isDesktop ? { flex: 7 } : null]}>
          <View style={styles.showcaseFrame}>
            <View style={styles.imageWrap}>
              <SmartImage
                source={HERO_COMBO.image}
                alt="Setup meja kerja GRIDLAB menampilkan Alu Shelf Riser hitam matte, Merino Desk Mat 900 abu arang, keyboard, dan laptop dock vertikal"
                width={1200}
                height={900}
                aspectRatio={4 / 3}
                priority
              />
            </View>

            <View style={styles.datasheet}>
              <View style={[styles.datasheetTop, isMobile && styles.datasheetTopMobile]}>
                <Text style={styles.datasheetCode}>SET UTAMA / {HERO_COMBO.sku}</Text>
                <Pressable
                  onPress={onAddHeroSet}
                  accessibilityRole="button"
                  style={({ hovered, pressed }) => [
                    styles.quickAddBtn,
                    heroAdded && styles.quickAddBtnDone,
                    hovered && !heroAdded && styles.quickAddBtnHover,
                    pressed && styles.btnPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.quickAddText,
                      heroAdded && styles.quickAddTextDone,
                    ]}
                  >
                    {heroAdded ? 'Set Ditambahkan' : '+ Tambah Set'}
                  </Text>
                </Pressable>
              </View>

              <View style={styles.datasheetGrid}>
                <View style={[styles.dataCell, isMobile ? styles.dataCellFull : styles.dataCellHalf]}>
                  <Text style={styles.dataLabel}>KOMBINASI UNIT</Text>
                  <Text style={styles.dataVal}>Alu Shelf Riser 110 + Merino Mat 900</Text>
                </View>
                <View style={[styles.dataCell, isMobile ? styles.dataCellFull : styles.dataCellHalf]}>
                  <Text style={styles.dataLabel}>DIMENSI RAK</Text>
                  <Text style={styles.dataVal}>{HERO_COMBO.dimensions}</Text>
                </View>
                <View style={[styles.dataCell, isMobile ? styles.dataCellFull : styles.dataCellHalf]}>
                  <Text style={styles.dataLabel}>MATERIAL</Text>
                  <Text style={styles.dataVal}>{HERO_COMBO.material}</Text>
                </View>
                <View style={[styles.dataCell, isMobile ? styles.dataCellFull : styles.dataCellHalf]}>
                  <Text style={styles.dataLabel}>HARGA SET</Text>
                  <Text style={[styles.dataVal, styles.dataPrice]}>{formatIDR(HERO_COMBO.price)}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  grid: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  copyCol: {
    minWidth: 0,
  },
  headline: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -1.1,
    marginBottom: 18,
  },
  lead: {
    fontFamily: FONTS.sansRegular,
    color: COLORS.muted,
    marginBottom: 28,
    maxWidth: 520,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  ctaRowMobile: {
    flexDirection: 'column',
  },
  fullWidthBtn: {
    width: '100%',
  },
  primaryBtn: {
    minHeight: 48,
    paddingHorizontal: 24,
    backgroundColor: COLORS.blue,
    borderRadius: RADIUS.control,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.blue,
  },
  primaryBtnHover: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 15,
    color: COLORS.white,
  },
  outlineBtn: {
    minHeight: 48,
    paddingHorizontal: 24,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.control,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.ink,
  },
  outlineBtnHover: {
    backgroundColor: COLORS.ink,
  },
  outlineBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 15,
    color: COLORS.ink,
  },
  outlineBtnTextHover: {
    color: COLORS.white,
  },
  btnPressed: {
    opacity: 0.85,
  },
  specStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 16,
    flexWrap: 'wrap',
  },
  specStripItem: {
    gap: 3,
  },
  specStripLabel: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  specStripValue: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 13,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  specDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
  },
  showcaseCol: {
    minWidth: 0,
  },
  showcaseFrame: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: COLORS.ink,
    overflow: 'hidden',
  },
  datasheet: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 14,
  },
  datasheetTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  datasheetTopMobile: {
    flexWrap: 'wrap',
  },
  datasheetCode: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.muted,
    letterSpacing: 0.4,
  },
  quickAddBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADIUS.control,
    borderWidth: 1,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickAddBtnHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.blue,
  },
  quickAddBtnDone: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  quickAddText: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 12,
    color: COLORS.ink,
  },
  quickAddTextDone: {
    color: COLORS.white,
  },
  datasheetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
    columnGap: 16,
  },
  dataCell: {
    gap: 3,
  },
  dataCellHalf: {
    width: '47%',
    minWidth: 180,
  },
  dataCellFull: {
    width: '100%',
  },
  dataLabel: {
    fontFamily: FONTS.monoRegular,
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 0.4,
  },
  dataVal: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  dataPrice: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    color: COLORS.blue,
  },
});
