import React from 'react';
import { View, Text, StyleSheet, Platform, LayoutChangeEvent } from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, useResponsive } from '../theme';
import { MATERIAL_SPECS } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface MaterialSectionProps {
  onLayoutMaterial: (e: LayoutChangeEvent) => void;
  onLayoutAbout: (e: LayoutChangeEvent) => void;
}

export function MaterialSection({
  onLayoutMaterial,
  onLayoutAbout,
}: MaterialSectionProps) {
  const { isMobile, isTablet, isDesktop, containerPadding } = useResponsive();

  return (
    <>
      {/* 6. MATERIAL & CRAFTSMANSHIP (ANTI-FLUFF ENGINEERING SPECS) */}
      <View
        onLayout={onLayoutMaterial}
        role={Platform.OS === 'web' ? 'region' : undefined}
        aria-label="Material dan Spesifikasi Teknis"
        style={[
          styles.materialSection,
          {
            paddingTop: isMobile ? 52 : isTablet ? 72 : 96,
            paddingBottom: isMobile ? 52 : isTablet ? 72 : 96,
            paddingHorizontal: containerPadding,
          },
        ]}
      >
        <View style={styles.inner}>
          <View style={styles.introBlock}>
            <Text
              role={Platform.OS === 'web' ? 'heading' : undefined}
              aria-level={2}
              style={[styles.sectionTitle, { fontSize: isMobile ? 24 : 30 }]}
            >
              Material &amp; Spesifikasi Teknis
            </Text>
            <Text style={styles.sectionSub}>
              Setiap komponen dipilih berdasarkan kekakuan struktural, redaman akustik, dan kemudahan pemasangan ulang saat Anda menata ulang meja kerja.
            </Text>
          </View>

          <View style={styles.specRows}>
            {MATERIAL_SPECS.map((spec) => (
              <View
                key={spec.number}
                style={[
                  styles.specRow,
                  {
                    flexDirection: isDesktop ? 'row' : 'column',
                    gap: isDesktop ? 36 : 20,
                    paddingVertical: isMobile ? 24 : 32,
                  },
                ]}
              >
                {/* Index Column */}
                <View style={isDesktop ? styles.numColDesktop : styles.numColCompact}>
                  <Text style={styles.specNum}>{spec.number}</Text>
                </View>

                {/* Real Macro Material Photo */}
                <View
                  style={[
                    styles.mediaCol,
                    isDesktop ? { width: 320 } : { width: '100%' },
                  ]}
                >
                  <View style={styles.specImageFrame}>
                    <SmartImage
                      source={spec.image}
                      alt={spec.alt}
                      width={1000}
                      height={750}
                      aspectRatio={4 / 3}
                    />
                  </View>
                </View>

                {/* Technical Copy + Data Table */}
                <View style={styles.contentCol}>
                  <Text
                    role={Platform.OS === 'web' ? 'heading' : undefined}
                    aria-level={3}
                    style={[styles.specTitle, { fontSize: isMobile ? 20 : 22 }]}
                  >
                    {spec.title}
                  </Text>
                  <Text style={styles.specDesc}>{spec.description}</Text>

                  <View
                    style={[
                      styles.paramGrid,
                      { flexDirection: isMobile ? 'column' : 'row' },
                    ]}
                  >
                    {spec.specs.map((item) => (
                      <View
                        key={item.label}
                        style={[
                          styles.paramCell,
                          !isMobile && { flex: 1 },
                        ]}
                      >
                        <Text style={styles.paramLabel}>{item.label}</Text>
                        <Text style={styles.paramValue}>{item.value}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* STUDIO, SHIPPING & WARRANTY BLOCK (#tentang destination) */}
      <View
        onLayout={onLayoutAbout}
        role={Platform.OS === 'web' ? 'region' : undefined}
        aria-label="Tentang Studio GRIDLAB"
        style={[
          styles.aboutSection,
          {
            paddingVertical: isMobile ? 44 : 60,
            paddingHorizontal: containerPadding,
          },
        ]}
      >
        <View
          style={[
            styles.aboutInner,
            { flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 48 : 28 },
          ]}
        >
          <View style={isDesktop ? { flex: 5 } : null}>
            <Text
              role={Platform.OS === 'web' ? 'heading' : undefined}
              aria-level={2}
              style={[styles.aboutTitle, { fontSize: isMobile ? 21 : 24 }]}
            >
              Tentang Studio GRIDLAB
            </Text>
            <Text style={styles.aboutText}>
              GRIDLAB merancang perlengkapan meja kerja modular dari studio di Jakarta Selatan. Kami mengutamakan komponen yang dapat dibongkar pasang, ukuran metrik yang seragam antar produk, dan spesifikasi material yang ditulis secara terbuka.
            </Text>
          </View>

          <View
            style={[
              styles.policyGrid,
              isDesktop ? { flex: 7, flexDirection: 'row' } : { flexDirection: isTablet ? 'row' : 'column' },
            ]}
          >
            <View style={styles.policyItem}>
              <Text style={styles.policyLabel}>PENGIRIMAN</Text>
              <Text style={styles.policyDesc}>
                Jabodetabek 1 sampai 2 hari kerja, luar kota 3 sampai 5 hari kerja dengan pelindung sudut karton ganda.
              </Text>
            </View>
            <View style={styles.policyItem}>
              <Text style={styles.policyLabel}>GARANSI PRODUK</Text>
              <Text style={styles.policyDesc}>
                Garansi rangka aluminium dan baja 5 tahun. Unit pencahayaan dan pengisi daya GaN bergaransi 2 tahun.
              </Text>
            </View>
            <View style={styles.policyItem}>
              <Text style={styles.policyLabel}>STATUS KATALOG</Text>
              <Text style={styles.policyDesc}>
                Tampilan ini adalah prototipe e-commerce GRIDLAB dengan data katalog simulasi dan keranjang interaktif lokal.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  materialSection: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  introBlock: {
    maxWidth: 640,
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -0.6,
    marginBottom: 8,
  },
  sectionSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.muted,
  },
  specRows: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  specRow: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'flex-start',
  },
  numColDesktop: {
    width: 48,
    paddingTop: 2,
  },
  numColCompact: {
    marginBottom: -8,
  },
  specNum: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.blue,
    fontVariant: ['tabular-nums'],
  },
  mediaCol: {
    minWidth: 0,
  },
  specImageFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  contentCol: {
    flex: 1,
    minWidth: 0,
    gap: 12,
  },
  specTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -0.4,
  },
  specDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.muted,
    maxWidth: 620,
  },
  paramGrid: {
    marginTop: 8,
    gap: 12,
  },
  paramCell: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    padding: 12,
    gap: 4,
  },
  paramLabel: {
    fontFamily: FONTS.monoRegular,
    fontSize: 11,
    color: COLORS.muted,
  },
  paramValue: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 13,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  aboutSection: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  aboutInner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  aboutTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    color: COLORS.ink,
    letterSpacing: -0.4,
    marginBottom: 10,
  },
  aboutText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.muted,
  },
  policyGrid: {
    gap: 18,
  },
  policyItem: {
    flex: 1,
    gap: 6,
  },
  policyLabel: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 12,
    color: COLORS.ink,
    letterSpacing: 0.4,
  },
  policyDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.muted,
  },
});
