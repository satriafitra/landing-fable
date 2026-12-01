import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  LayoutChangeEvent,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import {
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
  IBMPlexMono_600SemiBold,
} from '@expo-google-fonts/ibm-plex-mono';

import { COLORS } from './src/theme';
import {
  BundleKit,
  Category,
  fetchCatalogProducts,
  HERO_COMBO,
  Product,
  PRODUCTS,
} from './src/data/catalog';
import { WebAccessibilityStyles } from './src/components/WebAccessibilityStyles';
import { Navbar, SectionKey } from './src/components/Navbar';
import { HeroSection } from './src/components/HeroSection';
import { CatalogSection } from './src/components/CatalogSection';
import { BundlesSection } from './src/components/BundlesSection';
import { MaterialSection } from './src/components/MaterialSection';
import { FooterSection } from './src/components/FooterSection';
import {
  CartItem,
  CartModal,
  MobileNavModal,
  ProductDetailModal,
  SearchModal,
} from './src/components/Overlays';

function GridlabApp() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    IBMPlexMono_400Regular,
    IBMPlexMono_500Medium,
    IBMPlexMono_600SemiBold,
  });

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const sectionOffsets = useRef<Record<SectionKey, number>>({
    top: 0,
    katalog: 0,
    bundle: 0,
    material: 0,
    tentang: 0,
  });

  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    setTimeout(() => setLiveAnnouncement(message), 40);
  }, []);

  const flashAdded = useCallback((id: string) => {
    setRecentlyAddedId(id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  }, []);

  const loadCatalog = useCallback(async (simulateError = false) => {
    setIsLoadingCatalog(true);
    setCatalogError(null);
    try {
      const data = await fetchCatalogProducts(simulateError);
      setCatalog(data);
    } catch (err) {
      setCatalogError(
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan saat memuat data katalog.'
      );
    } finally {
      setIsLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog(false);
  }, [loadCatalog]);

  const handleLayout = useCallback(
    (key: SectionKey) => (e: LayoutChangeEvent) => {
      sectionOffsets.current[key] = e.nativeEvent.layout.y;
    },
    []
  );

  const handleNavigate = useCallback((section: SectionKey) => {
    const y = section === 'top' ? 0 : Math.max(0, sectionOffsets.current[section] - 12);
    scrollRef.current?.scrollTo({ y, animated: true });
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      const catMatch =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.materialShort.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [catalog, selectedCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const addItemToCart = useCallback(
    (newItem: Omit<CartItem, 'qty'>) => {
      setCheckoutDone(false);
      setCart((prev) => {
        const existing = prev.find((i) => i.id === newItem.id);
        if (existing) {
          return prev.map((i) =>
            i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { ...newItem, qty: 1 }];
      });
      flashAdded(newItem.id);
      announce(`${newItem.name} ditambahkan ke keranjang.`);
    },
    [announce, flashAdded]
  );

  const handleAddProduct = useCallback(
    (product: Product) => {
      addItemToCart({
        id: product.id,
        name: product.name,
        subtitle: product.materialShort,
        price: product.price,
        image: product.image,
      });
    },
    [addItemToCart]
  );

  const handleAddHeroSet = useCallback(() => {
    addItemToCart({
      id: HERO_COMBO.id,
      name: HERO_COMBO.name,
      subtitle: HERO_COMBO.material,
      price: HERO_COMBO.price,
      image: HERO_COMBO.image,
    });
  }, [addItemToCart]);

  const handleBuyBundle = useCallback(
    (bundle: BundleKit) => {
      addItemToCart({
        id: bundle.id,
        name: `Paket ${bundle.name}`,
        subtitle: `${bundle.items.length} unit, hemat Rp ${bundle.savings
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`,
        price: bundle.bundlePrice,
        image: bundle.image,
      });
    },
    [addItemToCart]
  );

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCheckoutDone(false);
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (id: string) => {
      setCheckoutDone(false);
      setCart((prev) => prev.filter((item) => item.id !== id));
      announce('Item dihapus dari keranjang.');
    },
    [announce]
  );

  const handleSelectCategory = useCallback(
    (cat: Category) => {
      setSelectedCategory(cat);
      announce(`Menampilkan kategori ${cat}.`);
    },
    [announce]
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    announce('Filter pencarian dihapus, menampilkan semua produk.');
  }, [announce]);

  const handleApplySearch = useCallback(() => {
    setSearchOpen(false);
    setSelectedCategory('Semua');
    handleNavigate('katalog');
    announce(
      searchQuery.trim()
        ? `Menampilkan hasil pencarian untuk ${searchQuery}.`
        : 'Menampilkan seluruh katalog.'
    );
  }, [announce, handleNavigate, searchQuery]);

  // Keep layout instant even while native font files load
  void fontsLoaded;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <WebAccessibilityStyles />

      {Platform.OS === 'web' &&
        React.createElement(
          'a',
          {
            href: '#main-content',
            className: 'gridlab-skip-link',
            onClick: (e: Event) => {
              e.preventDefault();
              handleNavigate('katalog');
            },
          },
          'Lewati ke konten utama'
        )}

      {/* Screen-reader live announcer */}
      <View
        style={styles.srOnly}
        accessibilityLiveRegion="polite"
        {...(Platform.OS === 'web' ? { 'aria-live': 'polite', 'aria-atomic': true } : {})}
      >
        <Text>{liveAnnouncement}</Text>
      </View>

      <Navbar
        cartCount={totalCartCount}
        mobileMenuOpen={mobileMenuOpen}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View
          nativeID="main-content"
          role={Platform.OS === 'web' ? 'main' : undefined}
          style={styles.main}
        >
          <HeroSection
            onNavigate={handleNavigate}
            onAddHeroSet={handleAddHeroSet}
            heroAdded={recentlyAddedId === HERO_COMBO.id}
          />

          <CatalogSection
            products={filteredProducts}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            isLoading={isLoadingCatalog}
            errorMessage={catalogError}
            recentlyAddedId={recentlyAddedId}
            onSelectCategory={handleSelectCategory}
            onClearSearch={handleClearSearch}
            onRetry={() => loadCatalog(false)}
            onAddToCart={handleAddProduct}
            onSelectProduct={setActiveProduct}
            onLayoutSection={handleLayout('katalog')}
          />

          <BundlesSection
            recentlyAddedId={recentlyAddedId}
            onBuyBundle={handleBuyBundle}
            onLayoutSection={handleLayout('bundle')}
          />

          <MaterialSection
            onLayoutMaterial={handleLayout('material')}
            onLayoutAbout={handleLayout('tentang')}
          />
        </View>

        <FooterSection onNavigate={handleNavigate} onAnnounce={announce} />
      </ScrollView>

      {/* Modals & Drawers */}
      <CartModal
        visible={cartOpen}
        items={cart}
        checkoutDone={checkoutDone}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCheckoutDone(true);
          announce('Ringkasan pesanan tercatat dalam mode prototipe.');
        }}
        onGoToCatalog={() => handleNavigate('katalog')}
      />

      <SearchModal
        visible={searchOpen}
        query={searchQuery}
        allProducts={catalog}
        onChangeQuery={setSearchQuery}
        onApplyToCatalog={handleApplySearch}
        onSelectProduct={setActiveProduct}
        onClose={() => setSearchOpen(false)}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddProduct}
      />

      <MobileNavModal
        visible={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <GridlabApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  main: {
    width: '100%',
  },
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
});
