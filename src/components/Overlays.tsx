import React, { useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  ImageSourcePropType,
} from 'react-native';
import { COLORS, FONTS, RADIUS, formatIDR, useResponsive } from '../theme';
import { Product } from '../data/catalog';
import { CloseIcon, MinusIcon, PlusIcon } from './Icons';
import { SmartImage } from './SmartImage';
import { SectionKey } from './Navbar';

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  qty: number;
  image: ImageSourcePropType;
}

function useEscapeClose(visible: boolean, onClose: () => void) {
  useEffect(() => {
    if (!visible || Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, onClose]);
}

/* 1. CART DRAWER MODAL */
interface CartModalProps {
  visible: boolean;
  items: CartItem[];
  checkoutDone: boolean;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onGoToCatalog: () => void;
}

export function CartModal({
  visible,
  items,
  checkoutDone,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onGoToCatalog,
}: CartModalProps) {
  useEscapeClose(visible, onClose);
  const { isMobile } = useResponsive();
  if (!visible) return null;
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <Modal
      visible={visible}
      transparent
      animationType={Platform.OS === 'web' ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={styles.backdropRight}>
        <Pressable
          style={styles.backdropScrim}
          onPress={onClose}
          accessibilityLabel="Tutup panel keranjang"
        />
        <View
          role={Platform.OS === 'web' ? 'dialog' : undefined}
          aria-modal={true}
          aria-label="Keranjang Belanja"
          style={[styles.drawerPanel, { width: isMobile ? '100%' : 440 }]}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Keranjang Belanja</Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Tutup keranjang belanja"
              style={({ hovered }) => [styles.closeBtn, hovered && styles.closeBtnHover]}
            >
              <CloseIcon size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          <ScrollView style={styles.drawerScroll} contentContainerStyle={styles.drawerScrollContent}>
            {items.length === 0 ? (
              <View style={styles.emptyCart}>
                <Text style={styles.emptyTitle}>Keranjang masih kosong.</Text>
                <Text style={styles.emptyDesc}>
                  Pilih unit satuan atau paket setup dari katalog untuk menyusun perlengkapan meja kerja Anda.
                </Text>
                <Pressable
                  onPress={() => {
                    onClose();
                    onGoToCatalog();
                  }}
                  accessibilityRole="button"
                  style={({ hovered }) => [
                    styles.primaryFullBtn,
                    hovered && styles.primaryFullBtnHover,
                  ]}
                >
                  <Text style={styles.primaryBtnText}>Buka Katalog</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.cartList}>
                {items.map((item) => (
                  <View key={item.id} style={styles.cartRow}>
                    <View style={styles.cartThumb}>
                      <SmartImage
                        source={item.image}
                        alt={item.name}
                        width={160}
                        height={160}
                        aspectRatio={1}
                      />
                    </View>
                    <View style={styles.cartInfo}>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemSub}>{item.subtitle}</Text>
                      <Text style={styles.cartItemPrice}>{formatIDR(item.price)}</Text>

                      <View style={styles.qtyRow}>
                        <Pressable
                          onPress={() => onUpdateQty(item.id, -1)}
                          accessibilityRole="button"
                          accessibilityLabel={`Kurangi jumlah ${item.name}`}
                          style={({ hovered }) => [styles.qtyBtn, hovered && styles.qtyBtnHover]}
                        >
                          <MinusIcon size={13} color={COLORS.ink} />
                        </Pressable>
                        <Text style={styles.qtyValue}>{item.qty}</Text>
                        <Pressable
                          onPress={() => onUpdateQty(item.id, 1)}
                          accessibilityRole="button"
                          accessibilityLabel={`Tambah jumlah ${item.name}`}
                          style={({ hovered }) => [styles.qtyBtn, hovered && styles.qtyBtnHover]}
                        >
                          <PlusIcon size={13} color={COLORS.ink} />
                        </Pressable>

                        <Pressable
                          onPress={() => onRemoveItem(item.id)}
                          accessibilityRole="button"
                          accessibilityLabel={`Hapus ${item.name} dari keranjang`}
                          style={({ hovered }) => [styles.removeBtn, hovered && styles.removeBtnHover]}
                        >
                          <Text style={styles.removeBtnText}>Hapus</Text>
                        </Pressable>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>

          {items.length > 0 && (
            <View style={styles.drawerFooter}>
              <View style={styles.subtotalRow}>
                <Text style={styles.subtotalLabel}>Total sementara</Text>
                <Text style={styles.subtotalValue}>{formatIDR(subtotal)}</Text>
              </View>
              <Text style={styles.taxNote}>
                Ongkos kirim dihitung saat konfirmasi alamat.
              </Text>

              <Pressable
                onPress={onCheckout}
                accessibilityRole="button"
                style={({ hovered }) => [
                  styles.primaryFullBtn,
                  hovered && styles.primaryFullBtnHover,
                ]}
              >
                <Text style={styles.primaryBtnText}>Buat Ringkasan Pesanan</Text>
              </Pressable>

              {checkoutDone && (
                <View style={styles.checkoutNotice} accessibilityLiveRegion="polite">
                  <Text style={styles.checkoutNoticeTitle}>RINGKASAN TERCATAT (MODE PROTOTIPE)</Text>
                  <Text style={styles.checkoutNoticeText}>
                    Total {formatIDR(subtotal)} siap diproses. Integrasi pembayaran belum aktif pada katalog demo ini.
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

/* 2. SEARCH MODAL */
interface SearchModalProps {
  visible: boolean;
  query: string;
  allProducts: Product[];
  onChangeQuery: (q: string) => void;
  onApplyToCatalog: () => void;
  onSelectProduct: (p: Product) => void;
  onClose: () => void;
}

export function SearchModal({
  visible,
  query,
  allProducts,
  onChangeQuery,
  onApplyToCatalog,
  onSelectProduct,
  onClose,
}: SearchModalProps) {
  useEscapeClose(visible, onClose);
  if (!visible) return null;
  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.materialShort.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
      )
    : allProducts.slice(0, 4);

  return (
    <Modal
      visible={visible}
      transparent
      animationType={Platform.OS === 'web' ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={styles.backdropCenter}>
        <Pressable
          style={styles.backdropScrim}
          onPress={onClose}
          accessibilityLabel="Tutup jendela pencarian"
        />
        <View
          role={Platform.OS === 'web' ? 'dialog' : undefined}
          aria-modal={true}
          aria-label="Cari Katalog GRIDLAB"
          style={styles.modalPanel}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Cari Katalog GRIDLAB</Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Tutup pencarian"
              style={({ hovered }) => [styles.closeBtn, hovered && styles.closeBtnHover]}
            >
              <CloseIcon size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          <View style={styles.searchBody}>
            <Text nativeID="search-field-label" style={styles.fieldLabel}>
              Kata kunci produk atau material
            </Text>
            <View style={styles.searchRow}>
              <TextInput
                value={query}
                onChangeText={onChangeQuery}
                onSubmitEditing={onApplyToCatalog}
                placeholder="Contoh: merino, monitor arm, 200W"
                placeholderTextColor={COLORS.muted}
                autoFocus
                returnKeyType="search"
                accessibilityLabel="Cari produk GRIDLAB"
                accessibilityLabelledBy="search-field-label"
                style={styles.searchInput}
              />
              <Pressable
                onPress={onApplyToCatalog}
                accessibilityRole="button"
                style={({ hovered }) => [
                  styles.searchApplyBtn,
                  hovered && styles.primaryFullBtnHover,
                ]}
              >
                <Text style={styles.primaryBtnText}>Terapkan</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.searchResultsScroll}>
              {matches.length === 0 ? (
                <View style={styles.searchEmpty}>
                  <Text style={styles.emptyTitle}>Tidak ada produk untuk "{query}".</Text>
                  <Text style={styles.emptyDesc}>
                    Coba kata kunci: Desk Mat, Aluminium, Monitor Arm, Cable, Lighting, atau GaN.
                  </Text>
                </View>
              ) : (
                <View style={styles.searchList}>
                  {matches.map((p) => (
                    <Pressable
                      key={p.id}
                      onPress={() => {
                        onClose();
                        onSelectProduct(p);
                      }}
                      accessibilityRole="button"
                      style={({ hovered }) => [
                        styles.searchResultRow,
                        hovered && styles.searchResultRowHover,
                      ]}
                    >
                      <View style={styles.searchThumb}>
                        <SmartImage source={p.image} alt={p.alt} width={120} height={120} aspectRatio={1} />
                      </View>
                      <View style={styles.searchResultInfo}>
                        <Text style={styles.cartItemName}>{p.name}</Text>
                        <Text style={styles.cartItemSub} numberOfLines={1}>
                          {p.materialShort}
                        </Text>
                      </View>
                      <Text style={styles.cartItemPrice}>{formatIDR(p.price)}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* 3. PRODUCT DETAIL QUICK-VIEW MODAL */
interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  useEscapeClose(!!product, onClose);
  const { isMobile } = useResponsive();
  if (!product) return null;

  return (
    <Modal
      visible={!!product}
      transparent
      animationType={Platform.OS === 'web' ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={styles.backdropCenter}>
        <Pressable
          style={styles.backdropScrim}
          onPress={onClose}
          accessibilityLabel="Tutup detail produk"
        />
        <View
          role={Platform.OS === 'web' ? 'dialog' : undefined}
          aria-modal={true}
          aria-label={`Detail ${product.name}`}
          style={[styles.modalPanel, { maxWidth: 720 }]}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalSku}>
              {product.category.toUpperCase()} / {product.sku}
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Tutup detail produk"
              style={({ hovered }) => [styles.closeBtn, hovered && styles.closeBtnHover]}
            >
              <CloseIcon size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.detailContent}>
            <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 24 }}>
              <View style={[styles.detailImageBox, !isMobile && { width: 280 }]}>
                <SmartImage
                  source={product.image}
                  alt={product.alt}
                  width={900}
                  height={900}
                  aspectRatio={1}
                />
              </View>

              <View style={styles.detailInfoCol}>
                <Text style={styles.detailName}>{product.name}</Text>
                <Text style={styles.detailPrice}>{formatIDR(product.price)}</Text>
                <Text style={styles.detailDesc}>{product.description}</Text>

                <View style={styles.detailSpecs}>
                  <View style={styles.detailSpecRow}>
                    <Text style={styles.detailSpecKey}>DIMENSI</Text>
                    <Text style={styles.detailSpecVal}>{product.dimensions}</Text>
                  </View>
                  <View style={styles.detailSpecRow}>
                    <Text style={styles.detailSpecKey}>BERAT</Text>
                    <Text style={styles.detailSpecVal}>{product.weight}</Text>
                  </View>
                  <View style={styles.detailSpecRow}>
                    <Text style={styles.detailSpecKey}>FINISHING</Text>
                    <Text style={styles.detailSpecVal}>{product.finish}</Text>
                  </View>
                </View>

                <View style={styles.inBoxBlock}>
                  <Text style={styles.detailSpecKey}>ISI KEMASAN</Text>
                  {product.inBox.map((line) => (
                    <Text key={line} style={styles.inBoxItem}>
                      {line}
                    </Text>
                  ))}
                </View>

                <Pressable
                  onPress={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  accessibilityRole="button"
                  style={({ hovered }) => [
                    styles.primaryFullBtn,
                    hovered && styles.primaryFullBtnHover,
                  ]}
                >
                  <Text style={styles.primaryBtnText}>+ Tambah ke Keranjang</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

/* 4. MOBILE NAVIGATION DRAWER */
interface MobileNavModalProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (section: SectionKey) => void;
}

export function MobileNavModal({ visible, onClose, onNavigate }: MobileNavModalProps) {
  useEscapeClose(visible, onClose);
  if (!visible) return null;
  const links: { key: SectionKey; label: string; desc: string }[] = [
    { key: 'katalog', label: 'Katalog', desc: '8 unit perlengkapan meja satuan' },
    { key: 'bundle', label: 'Bundle Setup', desc: 'The Deep Work Kit & Minimalist Coder Kit' },
    { key: 'material', label: 'Material', desc: 'CNC Aluminum 6061, Merino Felt, Cable Channel' },
    { key: 'tentang', label: 'Tentang', desc: 'Studio Jakarta, pengiriman, dan garansi' },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType={Platform.OS === 'web' ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <View style={styles.backdropLeft}>
        <View
          role={Platform.OS === 'web' ? 'dialog' : undefined}
          aria-modal={true}
          aria-label="Menu Navigasi Mobile"
          style={styles.mobileNavPanel}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Menu Navigasi</Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Tutup menu navigasi"
              style={({ hovered }) => [styles.closeBtn, hovered && styles.closeBtnHover]}
            >
              <CloseIcon size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          <View style={styles.mobileNavList}>
            {links.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => {
                  onClose();
                  onNavigate(item.key);
                }}
                accessibilityRole="link"
                style={({ hovered, pressed }) => [
                  styles.mobileNavItem,
                  (hovered || pressed) && styles.mobileNavItemHover,
                ]}
              >
                <Text style={styles.mobileNavLabel}>{item.label}</Text>
                <Text style={styles.mobileNavDesc}>{item.desc}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Pressable
          style={styles.backdropScrim}
          onPress={onClose}
          accessibilityLabel="Tutup menu navigasi"
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 17, 21, 0.45)',
  },
  backdropLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    backgroundColor: 'rgba(15, 17, 21, 0.45)',
  },
  backdropCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(15, 17, 21, 0.48)',
  },
  backdropScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  drawerPanel: {
    height: '100%',
    backgroundColor: COLORS.white,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.border,
    zIndex: 2,
    ...(Platform.OS === 'web'
      ? ({ boxShadow: '-8px 0 28px rgba(15, 17, 21, 0.14)' } as any)
      : { elevation: 12 }),
  },
  mobileNavPanel: {
    width: '84%',
    maxWidth: 340,
    height: '100%',
    backgroundColor: COLORS.white,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    zIndex: 2,
  },
  modalPanel: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '88%',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.panel,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    zIndex: 2,
    ...(Platform.OS === 'web'
      ? ({ boxShadow: '0 16px 40px rgba(15, 17, 21, 0.18)' } as any)
      : { elevation: 12 }),
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    fontSize: 17,
    color: COLORS.ink,
  },
  modalSku: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.muted,
  },
  closeBtn: {
    minWidth: 44,
    minHeight: 44,
    borderRadius: RADIUS.control,
    borderWidth: 1,
    borderColor: COLORS.muted,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  closeBtnHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  drawerScroll: {
    flex: 1,
  },
  drawerScrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  emptyCart: {
    paddingVertical: 32,
    gap: 10,
  },
  emptyTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 16,
    color: COLORS.ink,
  },
  emptyDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
    marginBottom: 8,
  },
  cartList: {
    gap: 16,
  },
  cartRow: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cartThumb: {
    width: 76,
    height: 76,
    borderRadius: RADIUS.control,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  cartInfo: {
    flex: 1,
    gap: 3,
  },
  cartItemName: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.ink,
  },
  cartItemSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  cartItemPrice: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 13,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  qtyBtn: {
    minWidth: 44,
    minHeight: 44,
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: RADIUS.control,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  qtyBtnHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  qtyValue: {
    minWidth: 26,
    textAlign: 'center',
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.ink,
  },
  removeBtn: {
    marginLeft: 'auto',
    minHeight: 44,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  removeBtnHover: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.control,
  },
  removeBtnText: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.muted,
    textDecorationLine: 'underline',
  },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
    gap: 10,
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtotalLabel: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 14,
    color: COLORS.muted,
  },
  subtotalValue: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 18,
    color: COLORS.ink,
    fontVariant: ['tabular-nums'],
  },
  taxNote: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  primaryFullBtn: {
    width: '100%',
    minHeight: 48,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.blue,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryFullBtnHover: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.white,
  },
  checkoutNotice: {
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.ink,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.white,
    gap: 4,
  },
  checkoutNoticeTitle: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 11,
    color: COLORS.blue,
  },
  checkoutNoticeText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.ink,
  },
  searchBody: {
    padding: 20,
    gap: 12,
  },
  fieldLabel: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.ink,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.muted,
    borderRadius: RADIUS.control,
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
    backgroundColor: COLORS.white,
  },
  searchApplyBtn: {
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchResultsScroll: {
    maxHeight: 320,
    marginTop: 4,
  },
  searchList: {
    gap: 8,
  },
  searchResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.white,
  },
  searchResultRowHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  searchThumb: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.tag,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
  },
  searchResultInfo: {
    flex: 1,
    minWidth: 0,
  },
  searchEmpty: {
    paddingVertical: 20,
    gap: 6,
  },
  detailContent: {
    padding: 20,
  },
  detailImageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: RADIUS.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  detailInfoCol: {
    flex: 1,
    gap: 10,
  },
  detailName: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    fontSize: 22,
    color: COLORS.ink,
  },
  detailPrice: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 18,
    color: COLORS.blue,
    fontVariant: ['tabular-nums'],
  },
  detailDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
  },
  detailSpecs: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
    gap: 8,
  },
  detailSpecRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailSpecKey: {
    fontFamily: FONTS.monoRegular,
    fontSize: 11,
    color: COLORS.muted,
  },
  detailSpecVal: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.ink,
    textAlign: 'right',
    flexShrink: 1,
  },
  inBoxBlock: {
    gap: 4,
    marginBottom: 6,
  },
  inBoxItem: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    color: COLORS.ink,
  },
  mobileNavList: {
    padding: 16,
    gap: 8,
  },
  mobileNavItem: {
    minHeight: 58,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.control,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    gap: 2,
  },
  mobileNavItemHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  mobileNavLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 15,
    color: COLORS.ink,
  },
  mobileNavDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
});
