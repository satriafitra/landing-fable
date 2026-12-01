import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, useResponsive } from '../theme';
import { BrandMark, CartIcon, MenuIcon, SearchIcon } from './Icons';

export type SectionKey = 'top' | 'katalog' | 'bundle' | 'material' | 'tentang';

interface NavbarProps {
  cartCount: number;
  mobileMenuOpen: boolean;
  onNavigate: (section: SectionKey) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

const NAV_ITEMS: { key: SectionKey; label: string }[] = [
  { key: 'katalog', label: 'Katalog' },
  { key: 'bundle', label: 'Bundle Setup' },
  { key: 'material', label: 'Material' },
  { key: 'tentang', label: 'Tentang' },
];

export function Navbar({
  cartCount,
  mobileMenuOpen,
  onNavigate,
  onOpenSearch,
  onOpenCart,
  onOpenMobileMenu,
}: NavbarProps) {
  const { isMobile, isCompactNav, containerPadding } = useResponsive();

  return (
    <View
      role={Platform.OS === 'web' ? 'banner' : undefined}
      style={[
        styles.header,
        Platform.OS === 'web' ? ({ position: 'sticky', top: 0, zIndex: 50 } as any) : null,
      ]}
    >
      <View
        style={[
          styles.inner,
          {
            paddingHorizontal: containerPadding,
            height: isMobile ? 58 : 66,
          },
        ]}
      >
        {/* Brand Wordmark */}
        <Pressable
          onPress={() => onNavigate('top')}
          accessibilityRole="link"
          accessibilityLabel="GRIDLAB Beranda"
          style={({ hovered, pressed }) => [
            styles.brandBtn,
            (hovered || pressed) && styles.brandBtnActive,
          ]}
        >
          <BrandMark />
          <Text style={styles.brandText}>GRIDLAB</Text>
        </Pressable>

        {/* Desktop Navigation */}
        {!isCompactNav && (
          <View
            role={Platform.OS === 'web' ? 'navigation' : undefined}
            aria-label="Navigasi utama"
            style={styles.desktopNav}
          >
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => onNavigate(item.key)}
                accessibilityRole="link"
                style={({ hovered, pressed }) => [
                  styles.navLink,
                  (hovered || pressed) && styles.navLinkHover,
                ]}
              >
                {({ hovered }) => (
                  <Text style={[styles.navLinkText, hovered && styles.navLinkTextHover]}>
                    {item.label}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        )}

        {/* Utility Actions */}
        <View style={styles.actions}>
          <Pressable
            onPress={onOpenSearch}
            accessibilityRole="button"
            accessibilityLabel="Cari produk di katalog"
            style={({ hovered, pressed }) => [
              styles.iconBtn,
              hovered && styles.iconBtnHover,
              pressed && styles.iconBtnPressed,
            ]}
          >
            <SearchIcon size={17} color={COLORS.ink} />
            {!isMobile && <Text style={styles.actionText}>Cari</Text>}
          </Pressable>

          <Pressable
            onPress={onOpenCart}
            accessibilityRole="button"
            accessibilityLabel={`Buka keranjang belanja, ${cartCount} item`}
            style={({ hovered, pressed }) => [
              styles.cartBtn,
              hovered && styles.cartBtnHover,
              pressed && styles.cartBtnPressed,
            ]}
          >
            {({ hovered }) => (
              <>
                <CartIcon size={17} color={hovered ? COLORS.white : COLORS.ink} />
                {!isMobile && (
                  <Text style={[styles.actionText, hovered && styles.textWhite]}>
                    Keranjang
                  </Text>
                )}
                <View style={[styles.countBox, hovered && styles.countBoxHover]}>
                  <Text style={[styles.countText, hovered && styles.countTextHover]}>
                    {cartCount}
                  </Text>
                </View>
              </>
            )}
          </Pressable>

          {isCompactNav && (
            <Pressable
              onPress={onOpenMobileMenu}
              accessibilityRole="button"
              accessibilityLabel="Buka menu navigasi"
              accessibilityState={{ expanded: mobileMenuOpen }}
              style={({ hovered, pressed }) => [
                styles.menuBtn,
                hovered && styles.iconBtnHover,
                pressed && styles.iconBtnPressed,
              ]}
            >
              <MenuIcon size={17} color={COLORS.ink} />
              <Text style={styles.actionText}>Menu</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 44,
    paddingHorizontal: 4,
    borderRadius: RADIUS.control,
  },
  brandBtnActive: {
    opacity: 0.78,
  },
  brandText: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    fontSize: 17,
    letterSpacing: 1.4,
    color: COLORS.ink,
  },
  desktopNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navLink: {
    minHeight: 44,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: RADIUS.control,
  },
  navLinkHover: {
    backgroundColor: COLORS.surface,
  },
  navLinkText: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 14,
    color: COLORS.muted,
  },
  navLinkTextHover: {
    color: COLORS.ink,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.white,
  },
  iconBtnHover: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.ink,
  },
  iconBtnPressed: {
    backgroundColor: COLORS.border,
  },
  cartBtn: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: COLORS.ink,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.white,
  },
  cartBtnHover: {
    backgroundColor: COLORS.ink,
  },
  cartBtnPressed: {
    backgroundColor: COLORS.ink,
    opacity: 0.9,
  },
  menuBtn: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.surface,
  },
  actionText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 13,
    color: COLORS.ink,
  },
  textWhite: {
    color: COLORS.white,
  },
  countBox: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 5,
    borderRadius: RADIUS.tag,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBoxHover: {
    backgroundColor: COLORS.white,
  },
  countText: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 12,
    color: COLORS.white,
    fontVariant: ['tabular-nums'],
  },
  countTextHover: {
    color: COLORS.ink,
  },
});
