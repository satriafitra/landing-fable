import React from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  LayoutChangeEvent,
} from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, formatIDR, useResponsive } from '../theme';
import { CATEGORIES, Category, Product } from '../data/catalog';
import { SmartImage } from './SmartImage';
import { CheckIcon } from './Icons';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: Category;
  searchQuery: string;
  isLoading: boolean;
  errorMessage: string | null;
  recentlyAddedId: string | null;
  onSelectCategory: (cat: Category) => void;
  onClearSearch: () => void;
  onRetry: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onLayoutSection: (e: LayoutChangeEvent) => void;
}

export function CatalogSection({
  products,
  selectedCategory,
  searchQuery,
  isLoading,
  errorMessage,
  recentlyAddedId,
  onSelectCategory,
  onClearSearch,
  onRetry,
  onAddToCart,
  onSelectProduct,
  onLayoutSection,
}: CatalogSectionProps) {
  const { isMobile, isTablet, isDesktop, containerPadding, productColumns } = useResponsive();
  const cardGap = isMobile ? 12 : 20;

  return (
    <View
      onLayout={onLayoutSection}
      role={Platform.OS === 'web' ? 'region' : undefined}
      aria-label="Katalog Perlengkapan"
      style={[
        styles.section,
        {
          paddingTop: isMobile ? 48 : isTablet ? 64 : 84,
          paddingBottom: isMobile ? 52 : isTablet ? 72 : 88,
          paddingHorizontal: containerPadding,
        },
      ]}
    >
      <View style={styles.inner}>
        {/* Header Split */}
        <View style={[styles.headerRow, isMobile && styles.headerRowMobile]}>
          <View style={styles.headerTextWrap}>
            <Text
              role={Platform.OS === 'web' ? 'heading' : undefined}
              aria-level={2}
              style={[styles.sectionTitle, { fontSize: isMobile ? 24 : 30 }]}
            >
              Katalog Perlengkapan
            </Text>
            <Text style={styles.sectionSub}>
              Pilih unit satuan sesuai dimensi meja dan konfigurasi perangkat kerja Anda.
            </Text>
          </View>

          <View style={styles.metaWrap}>
            <Text style={styles.countText} accessibilityLiveRegion="polite">
              Menampilkan {products.length} produk
            </Text>
            {searchQuery.trim().length > 0 && (
              <Pressable
                onPress={onClearSearch}
                accessibilityRole="button"
                style={({ hovered, pressed }) => [
                  styles.clearChip,
                  hovered && styles.clearChipHover,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.clearChipText}>
                  Pencarian: "{searchQuery}" (Hapus)
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* 3. Horizontal Category Strip / Quick Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScrollContent}
          style={styles.categoryScroll}
        >
          <View
            style={styles.categoryStrip}
            role={Platform.OS === 'web' ? 'tablist' : undefined}
            aria-label="Filter kategori produk"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => onSelectCategory(cat)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  style={({ hovered, pressed }) => [
                    styles.catBtn,
                    active && styles.catBtnActive,
                    !active && hovered && styles.catBtnHover,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={[styles.catBtnText, active && styles.catBtnTextActive]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {/* R-27: Loading State */}
        {isLoading && (
          <View style={styles.stateBox} accessibilityLiveRegion="polite">
            <Text style={styles.stateTitleMono}>Memuat katalog produk...</Text>
            <Text style={styles.stateDesc}>
              Menyesuaikan daftar unit berdasarkan kategori {selectedCategory}.
            </Text>
          </View>
        )}

        {/* R-27: Error State */}
        {!isLoading && errorMessage && (
          <View style={[styles.stateBox, styles.errorBox]} accessibilityLiveRegion="assertive">
            <Text style={styles.stateTitle}>Daftar produk gagal dimuat.</Text>
            <Text style={styles.stateDesc}>{errorMessage}</Text>
            <Pressable
              onPress={onRetry}
              accessibilityRole="button"
              style={({ hovered, pressed }) => [
                styles.retryBtn,
                hovered && styles.retryBtnHover,
                pressed && styles.pressed,
              ]}
            >
              {({ hovered }) => (
                <Text style={[styles.retryBtnText, hovered && styles.textWhite]}>
                  Muat Ulang Katalog
                </Text>
              )}
            </Pressable>
          </View>
        )}

        {/* R-27: Empty State */}
        {!isLoading && !errorMessage && products.length === 0 && (
          <View style={styles.stateBox} accessibilityLiveRegion="polite">
            <Text style={styles.stateTitle}>
              Tidak ada produk untuk "{searchQuery || selectedCategory}".
            </Text>
            <Text style={styles.stateDesc}>
              Coba kata kunci lain seperti merino, monitor arm, atau reset ke seluruh katalog.
            </Text>
            <Pressable
              onPress={onClearSearch}
              accessibilityRole="button"
              style={({ hovered, pressed }) => [
                styles.retryBtn,
                hovered && styles.retryBtnHover,
                pressed && styles.pressed,
              ]}
            >
              {({ hovered }) => (
                <Text style={[styles.retryBtnText, hovered && styles.textWhite]}>
                  Tampilkan Semua Produk
                </Text>
              )}
            </Pressable>
          </View>
        )}

        {/* 4. Featured Products Grid (4 Desktop / 3 Tablet / 2 Mobile) */}
        {!isLoading && !errorMessage && products.length > 0 && (
          <View
            style={[
              styles.grid,
              Platform.OS === 'web'
                ? ({
                    display: 'grid',
                    gridTemplateColumns: `repeat(${productColumns}, minmax(0, 1fr))`,
                    gap: cardGap,
                  } as any)
                : {
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    gap: cardGap,
                  },
            ]}
          >
            {products.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              const nativeCardWidth =
                productColumns === 2 ? '48%' : productColumns === 3 ? '31.5%' : '23.5%';

              return (
                <View
                  key={product.id}
                  {...(Platform.OS === 'web' ? { dataSet: { productCard: 'true' } } : {})}
                  style={[
                    styles.card,
                    Platform.OS !== 'web' ? { width: nativeCardWidth as any } : null,
                  ]}
                >
                  <Pressable
                    onPress={() => onSelectProduct(product)}
                    accessibilityRole="button"
                    accessibilityLabel={`Lihat detail spesifikasi ${product.name}`}
                    style={({ hovered }) => [
                      styles.cardMediaWrap,
                      hovered && styles.cardMediaWrapHover,
                    ]}
                  >
                    <View
                      style={styles.cardImgBox}
                      {...(Platform.OS === 'web' ? { className: 'gridlab-card-img' } : {})}
                    >
                      <SmartImage
                        source={product.image}
                        alt={product.alt}
                        width={900}
                        height={900}
                        aspectRatio={1}
                      />
                    </View>
                  </Pressable>

                  <View style={[styles.cardBody, isMobile && styles.cardBodyMobile]}>
                    <Text style={styles.cardSku} numberOfLines={1}>
                      {product.category.toUpperCase()} / {product.sku}
                    </Text>

                    <Pressable
                      onPress={() => onSelectProduct(product)}
                      accessibilityRole="button"
                      style={({ hovered }) => [
                        styles.cardTitleBtn,
                        hovered && styles.cardTitleBtnHover,
                      ]}
                    >
                      <Text
                        style={[
                          styles.cardTitle,
                          { fontSize: isMobile ? 14 : 16, lineHeight: isMobile ? 20 : 22 },
                        ]}
                        numberOfLines={2}
                      >
                        {product.name}
                      </Text>
                    </Pressable>

                    <Text style={styles.cardMaterial} numberOfLines={1}>
                      {product.materialShort}
                    </Text>

                    <View style={styles.cardFooter}>
                      <Text style={[styles.cardPrice, { fontSize: isMobile ? 13 : 15 }]}>
                        {formatIDR(product.price)}
                      </Text>

                      <Pressable
                        onPress={() => onAddToCart(product)}
                        accessibilityRole="button"
                        accessibilityLabel={`Tambah ${product.name} ke keranjang`}
                        style={({ hovered, pressed }) => [
                          styles.addBtn,
                          isAdded && styles.addBtnAdded,
                          !isAdded && hovered && styles.addBtnHover,
                          pressed && styles.pressed,
                        ]}
                      >
                        {({ hovered }) => (
                          <View style={styles.addBtnInner}>
                            {isAdded && <CheckIcon size={13} color={COLORS.white} />}
                            <Text
                              style={[
                                styles.addBtnText,
                                (isAdded || hovered) && styles.textWhite,
                              ]}
                            >
                              {isAdded ? 'Ditambahkan' : '+ Keranjang'}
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
        )}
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
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 24,
  },
  headerRowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  headerTextWrap: {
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
  },
  metaWrap: {
    alignItems: 'flex-end',
    gap: 8,
  },
  countText: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.muted,
    fontVariant: ['tabular-nums'],
  },
  clearChip: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.ink,
    borderRadius: RADIUS.control,
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  clearChipHover: {
    backgroundColor: COLORS.border,
  },
  clearChipText: {
    fontFamily: FONTS.monoRegular,
    fontSize: 12,
    color: COLORS.ink,
  },
  categoryScroll: {
    marginBottom: 28,
  },
  categoryScrollContent: {
    paddingVertical: 2,
  },
  categoryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catBtn: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: RADIUS.control,
    borderWidth: 1,
    borderColor: COLORS.muted,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catBtnHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  catBtnActive: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  catBtnText: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 14,
    color: COLORS.ink,
  },
  catBtnTextActive: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    color: COLORS.white,
  },
  grid: {
    width: '100%',
  },
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  cardMediaWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: COLORS.surface,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cardMediaWrapHover: {
    opacity: 0.96,
  },
  cardImgBox: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    padding: 16,
    flex: 1,
    justifyContent: 'space-between',
    gap: 6,
  },
  cardBodyMobile: {
    padding: 12,
  },
  cardSku: {
    fontFamily: FONTS.monoRegular,
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 0.3,
  },
  cardTitleBtn: {
    alignSelf: 'stretch',
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 2,
  },
  cardTitleBtnHover: {
    opacity: 0.72,
  },
  cardTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    color: COLORS.ink,
  },
  cardMaterial: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.muted,
    marginBottom: 8,
  },
  cardFooter: {
    marginTop: 'auto',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 10,
  },
  cardPrice: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  addBtn: {
    width: '100%',
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: RADIUS.control,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnHover: {
    backgroundColor: COLORS.blue,
    borderColor: COLORS.blue,
  },
  addBtnAdded: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  addBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 13,
    color: COLORS.ink,
  },
  textWhite: {
    color: COLORS.white,
  },
  pressed: {
    opacity: 0.82,
  },
  stateBox: {
    padding: 32,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.surface,
    alignItems: 'flex-start',
    gap: 8,
  },
  errorBox: {
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
  },
  stateTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 17,
    color: COLORS.ink,
  },
  stateTitleMono: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 15,
    color: COLORS.ink,
  },
  stateDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
    maxWidth: 520,
  },
  retryBtn: {
    marginTop: 8,
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: RADIUS.control,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryBtnHover: {
    backgroundColor: COLORS.ink,
  },
  retryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.ink,
  },
});
