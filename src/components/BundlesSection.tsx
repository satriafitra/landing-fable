import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  LayoutChangeEvent,
} from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, formatIDR, useResponsive } from '../theme';
import { BUNDLES, BundleKit } from '../data/catalog';
import { SmartImage } from './SmartImage';
import { CheckIcon } from './Icons';

interface BundlesSectionProps {
  recentlyAddedId: string | null;
  onBuyBundle: (bundle: BundleKit) => void;
  onLayoutSection: (e: LayoutChangeEvent) => void;
}

export function BundlesSection({
  recentlyAddedId,
  onBuyBundle,
  onLayoutSection,
}: BundlesSectionProps) {
  const { isMobile, isTablet, isDesktop, containerPadding } = useResponsive();

  return (
    <View
      onLayout={onLayoutSection}
      role={Platform.OS === 'web' ? 'region' : undefined}
      aria-label="Setup Siap Pakai"
      style={[
        styles.section,
        {
          paddingTop: isMobile ? 52 : isTablet ? 72 : 92,
          paddingBottom: isMobile ? 56 : isTablet ? 76 : 96,
          paddingHorizontal: containerPadding,
        },
      ]}
    >
      <View style={styles.inner}>
        <View style={[styles.headerSplit, isMobile && styles.headerSplitMobile]}>
          <View style={styles.headerCopy}>
            <Text
              role={Platform.OS === 'web' ? 'heading' : undefined}
              aria-level={2}
              style={[styles.sectionTitle, { fontSize: isMobile ? 24 : 30 }]}
            >
              Setup Siap Pakai
            </Text>
            <Text style={styles.sectionSub}>
              Dua paket terkurasi yang menyatukan dudukan monitor, alas meja, dan manajemen kabel dalam satu pengiriman.
            </Text>
          </View>
          <Text style={styles.savingsNote}>HEMAT HINGGA RP 399.000 PER PAKET</Text>
        </View>

        <View style={styles.stack}>
          {BUNDLES.map((bundle, idx) => {
            const isDark = bundle.theme === 'dark';
            const isAdded = recentlyAddedId === bundle.id;
            const reverseDesktop = isDesktop && idx % 2 === 1;

            return (
              <View
                key={bundle.id}
                {...(Platform.OS === 'web' && isDark
                  ? { dataSet: { darkSurface: 'true' } }
                  : {})}
                style={[
                  styles.card,
                  isDark ? styles.cardDark : styles.cardLight,
                  {
                    flexDirection: isDesktop
                      ? reverseDesktop
                        ? 'row-reverse'
                        : 'row'
                      : 'column',
                  },
                ]}
              >
                <View style={[styles.mediaCol, isDesktop ? { flex: 1.1 } : null]}>
                  <View style={[styles.imageFrame, !isDesktop && { aspectRatio: 4 / 3 }]}>
                    <SmartImage
                      source={bundle.image}
                      alt={bundle.alt}
                      width={1200}
                      height={900}
                      aspectRatio={4 / 3}
                    />
                  </View>
                </View>

                <View
                  style={[
                    styles.bodyCol,
                    isDesktop ? { flex: 1 } : null,
                    { padding: isMobile ? 20 : isTablet ? 28 : 36 },
                  ]}
                >
                  <View style={styles.topBlock}>
                    <Text style={[styles.kitCode, isDark && styles.textLightMuted]}>
                      {bundle.code} / {bundle.deskFit}
                    </Text>
                    <Text
                      role={Platform.OS === 'web' ? 'heading' : undefined}
                      aria-level={3}
                      style={[
                        styles.kitTitle,
                        isDark && styles.textWhite,
                        { fontSize: isMobile ? 22 : 26 },
                      ]}
                    >
                      {bundle.name}
                    </Text>
                    <Text style={[styles.kitDesc, isDark && styles.textLightMuted]}>
                      {bundle.description}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.itemsList,
                      isDark ? styles.itemsListDark : styles.itemsListLight,
                    ]}
                  >
                    <Text style={[styles.itemsHeading, isDark && styles.textLightMuted]}>
                      RINCIAN ISI PAKET (4 UNIT)
                    </Text>
                    {bundle.items.map((item) => (
                      <View
                        key={item.name}
                        style={[
                          styles.itemRow,
                          isDark ? styles.itemRowDark : styles.itemRowLight,
                        ]}
                      >
                        <Text style={[styles.itemName, isDark && styles.textWhite]}>
                          {item.name}
                        </Text>
                        <Text style={[styles.itemPrice, isDark && styles.textLightMuted]}>
                          {formatIDR(item.price)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <View style={[styles.footerRow, isMobile && styles.footerRowMobile]}>
                    <View style={styles.priceCol}>
                      <View style={styles.priceLine}>
                        <Text style={[styles.bundlePrice, isDark && styles.textWhite]}>
                          {formatIDR(bundle.bundlePrice)}
                        </Text>
                        <Text style={[styles.strikePrice, isDark && styles.textLightMuted]}>
                          {formatIDR(bundle.regularPrice)}
                        </Text>
                      </View>
                      <Text style={[styles.savingsLine, isDark && styles.savingsLineDark]}>
                        Hemat {formatIDR(bundle.savings)} dibanding beli satuan
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => onBuyBundle(bundle)}
                      accessibilityRole="button"
                      accessibilityLabel={`Beli paket ${bundle.name}`}
                      style={({ hovered, pressed }) => [
                        styles.buyBtn,
                        isMobile && styles.buyBtnFull,
                        isAdded && styles.buyBtnAdded,
                        !isAdded && hovered && (isDark ? styles.buyBtnDarkHover : styles.buyBtnLightHover),
                        pressed && styles.pressed,
                      ]}
                    >
                      {({ hovered }) => (
                        <View style={styles.buyBtnInner}>
                          {isAdded && (
                            <CheckIcon
                              size={14}
                              color={isDark && hovered && !isAdded ? COLORS.ink : COLORS.white}
                            />
                          )}
                          <Text
                            style={[
                              styles.buyBtnText,
                              !isAdded && isDark && hovered && styles.textInk,
                            ]}
                          >
                            {isAdded ? 'Paket Ditambahkan' : 'Beli Paket'}
                          </Text>
                        </View>
                      )}
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  headerSplit: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  headerSplitMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
  },
  sectionTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -0.6,
    marginBottom: 6,
  },
  sectionSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.muted,
    maxWidth: 560,
  },
  savingsNote: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 12,
    color: COLORS.blue,
    letterSpacing: 0.4,
  },
  stack: {
    gap: 28,
  },
  card: {
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    borderWidth: 1,
  },
  cardLight: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },
  cardDark: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  mediaCol: {
    minWidth: 0,
  },
  imageFrame: {
    width: '100%',
    height: '100%',
    minHeight: 240,
    backgroundColor: COLORS.ink,
    overflow: 'hidden',
  },
  bodyCol: {
    minWidth: 0,
    justifyContent: 'space-between',
    gap: 22,
  },
  topBlock: {
    gap: 8,
  },
  kitCode: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.muted,
    letterSpacing: 0.4,
  },
  kitTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -0.5,
  },
  kitDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
  },
  itemsList: {
    borderTopWidth: 1,
    paddingTop: 14,
    gap: 10,
  },
  itemsListLight: {
    borderTopColor: COLORS.border,
  },
  itemsListDark: {
    borderTopColor: '#2A2F3A',
  },
  itemsHeading: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
  },
  itemRowLight: {
    borderBottomColor: COLORS.surface,
  },
  itemRowDark: {
    borderBottomColor: '#1E222B',
  },
  itemName: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 14,
    color: COLORS.ink,
    flex: 1,
  },
  itemPrice: {
    fontFamily: FONTS.monoRegular,
    fontSize: 13,
    color: COLORS.muted,
    fontVariant: ['tabular-nums'],
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    paddingTop: 4,
  },
  footerRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  priceCol: {
    gap: 4,
  },
  priceLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    flexWrap: 'wrap',
  },
  bundlePrice: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 21,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  strikePrice: {
    fontFamily: FONTS.monoRegular,
    fontSize: 13,
    color: COLORS.muted,
    textDecorationLine: 'line-through',
    fontVariant: ['tabular-nums'],
  },
  savingsLine: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.blue,
  },
  savingsLineDark: {
    color: COLORS.border,
  },
  buyBtn: {
    minHeight: 48,
    paddingHorizontal: 24,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.blue,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtnFull: {
    width: '100%',
  },
  buyBtnLightHover: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  buyBtnDarkHover: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.white,
  },
  buyBtnAdded: {
    backgroundColor: COLORS.blue,
    borderColor: COLORS.white,
  },
  buyBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buyBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 15,
    color: COLORS.white,
  },
  textWhite: {
    color: COLORS.white,
  },
  textLightMuted: {
    color: COLORS.border,
  },
  textInk: {
    color: COLORS.ink,
  },
  pressed: {
    opacity: 0.85,
  },
});
