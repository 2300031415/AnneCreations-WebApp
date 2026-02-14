import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // For Search Icon
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSearchStore } from '../../store/searchStore';

// Safe import for ImagePicker
let ImagePicker = null;
try {
  ImagePicker = require('expo-image-picker');
} catch (error) {
  console.warn('❌ ImagePicker could not be loaded:', error.message);
}

import Header from '../../components/Header/Header';
import Banners from '../../components/Banner/Banner';
import ArrivalCard from '../../components/card/ArrivalCard';
import CategoryCard from '../../components/card/CategoryCard';
import CustomDesignSection from '../../components/CustomDesign/CustomDesignSection';
import { useProductStore } from '../../store/Product';
import { useCategoryStore } from '../../store/categoryStore';
import { COLORS, SPACING, Headtitle, container, FONT_SIZES, FONT_FAMILY } from '../../styles/globals';

// --- Category Tabs Data (Matching Web) ---
const CATEGORY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'our_designs', label: 'Our Designs' },
  { id: 'deals', label: "Today's Deals" },
  { id: 'new', label: 'New Arrivals' },
  { id: 'best', label: 'Best Sellers' },
  { id: 'free', label: 'Free Designs' },
  { id: 'custom', label: 'Custom Design' },
];

const CategoryTabs = ({ activeTab, onTabPress }) => {
  const { t } = useTranslation();
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (startIndex + visibleCount < CATEGORY_TABS.length) {
      setStartIndex(prev => prev + 1);
    }
  };

  const visibleTabs = CATEGORY_TABS.slice(startIndex, startIndex + visibleCount);

  return (
    <View style={styles.tabsWrapper}>
      <TouchableOpacity
        onPress={handlePrev}
        disabled={startIndex === 0}
        style={[styles.arrowButton, startIndex === 0 && { opacity: 0.3 }]}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="chevron-back" size={20} color={COLORS.secondary} />
      </TouchableOpacity>

      <View style={styles.tabsContainer}>
        {visibleTabs.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.tabItem, isActive && styles.activeTabItem]}
              onPress={() => onTabPress(item.id)}
            >
              <Text
                style={[styles.tabText, isActive && styles.activeTabText]}
                numberOfLines={1}
              >
                {t(`tabs.${item.id}`)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        onPress={handleNext}
        disabled={startIndex + visibleCount >= CATEGORY_TABS.length}
        style={[styles.arrowButton, startIndex + visibleCount >= CATEGORY_TABS.length && { opacity: 0.3 }]}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="chevron-forward" size={20} color={COLORS.secondary} />
      </TouchableOpacity>
    </View>
  );
};

// --- Search Bar Component (Matching Web Area) ---
const HomeSearchBar = () => {
  const navigation = useNavigation();
  const { visualSearch, loading } = useSearchStore();

  const handleCameraSearch = async () => {
    if (!ImagePicker) {
      alert('Camera search is not available in this build. Please update the app.');
      return;
    }
    // Request permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }

    // Launch camera
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      navigation.navigate('SearchScreen', { visualSearchUri: imageUri });
    }
  };

  const handleGallerySearch = async () => {
    if (!ImagePicker) {
      alert('Gallery search is not available in this build. Please update the app.');
      return;
    }
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need gallery permissions to make this work!');
      return;
    }

    // Launch gallery
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      navigation.navigate('SearchScreen', { visualSearchUri: imageUri });
    }
  };

  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={COLORS.muted || '#666'} />
        <TextInput
          placeholder="Search for designs..."
          placeholderTextColor={COLORS.muted || '#999'}
          style={styles.searchInput}
          onFocus={() => navigation.navigate('SearchScreen')}
        />
        <View style={styles.searchIcons}>
          <TouchableOpacity onPress={handleCameraSearch} style={styles.iconButton}>
            <Ionicons name="camera-outline" size={24} color={COLORS.secondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleGallerySearch} style={styles.iconButton}>
            <Ionicons name="image-outline" size={24} color={COLORS.secondary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};


const ListHeader = ({ activeTab, setActiveTab }) => {
  return (
    <View style={styles.headerContainer}>
      <Banners />

      {/* Search Bar Area */}
      <HomeSearchBar />

      {/* Category Tabs */}
      <CategoryTabs activeTab={activeTab} onTabPress={setActiveTab} />

      <View style={[container, styles.sectionHeaderWrapper]}>
        <View style={styles.sectionHeader}>
          <Text style={Headtitle}>
            {CATEGORY_TABS.find(t => t.id === activeTab)?.label || 'Designs'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const Home = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState(route.params?.tab || 'all');
  const [visibleCount, setVisibleCount] = useState(12); // Pagination: 12 products per load
  const { products, fetchProducts, isProductsLoading, error: productError } = useProductStore();
  const { categories, fetchCategories, isCategoriesLoading } = useCategoryStore();

  useEffect(() => {
    if (route.params?.tab) {
      setActiveTab(route.params.tab);
    }
  }, [route.params?.tab]);

  const fetchAllData = useCallback(async () => {
    setRefreshing(true);
    try {
      if (activeTab === 'our_designs') {
        await fetchCategories();
      } else {
        let params = { limit: 3500 };

        if (activeTab === 'new') {
          params.type = 'new';
          params.limit = 50;
        } else if (activeTab === 'best') {
          params.type = 'best'; // Backend pre-calculated best sellers
          params.limit = 20;    // Show exactly 20 products as requested
        } else if (activeTab === 'deals') {
          params.type = 'todays-deals'; // Backend matches todayDeal:true or activeDiscount:true
        } else if (activeTab === 'free') {
          params.type = 'free'; // Backend matches options.price <= 0
        }

        await fetchProducts(params);
      }
    } catch (err) {
      console.error('Home refresh failed:', err);
    } finally {
      setRefreshing(false);
    }
  }, [fetchProducts, fetchCategories, activeTab]);

  useEffect(() => {
    fetchAllData();
    setVisibleCount(12); // Reset page count when switching tabs
  }, [fetchAllData]);

  const allData = activeTab === 'our_designs'
    ? categories
    : activeTab === 'custom'
      ? [{ _id: 'custom_view' }] // Just one item to render the full CustomDesignSection
      : products;

  const displayedData = allData.slice(0, visibleCount);
  const hasMore = visibleCount < allData.length;

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const renderItem = ({ item }) => {
    if (activeTab === 'our_designs') {
      return (
        <View style={styles.catWrapper}>
          <CategoryCard item={item} />
        </View>
      );
    }
    if (activeTab === 'custom') {
      return <CustomDesignSection />;
    }
    return (
      <View style={styles.cardWrapper}>
        <ArrivalCard item={item} isLoading={false} />
      </View>
    );
  };

  if ((isProductsLoading || isCategoriesLoading) && !refreshing) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (productError) {
    return (
      <View style={styles.loaderContainer}>
        <Text style={{ color: 'red' }}>{productError}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Header />
      <FlatList
        key={activeTab === 'our_designs' ? 'categories' : activeTab === 'custom' ? 'custom' : 'products_3col'}
        data={displayedData}
        renderItem={renderItem}
        keyExtractor={(item) => item._id || item.product_id || String(Math.random())}
        numColumns={activeTab === 'our_designs' ? 4 : activeTab === 'custom' ? 1 : 3}
        ListHeaderComponent={<ListHeader activeTab={activeTab} setActiveTab={setActiveTab} />}
        ListFooterComponent={
          hasMore && activeTab !== 'custom' ? (
            <TouchableOpacity
              style={styles.showMoreButton}
              onPress={handleShowMore}
            >
              <Text style={styles.showMoreText}>{t('common.show_more')}</Text>
            </TouchableOpacity>
          ) : null
        }
        columnWrapperStyle={
          (activeTab === 'our_designs' || activeTab === 'all' || activeTab === 'new' || activeTab === 'best' || activeTab === 'deals' || activeTab === 'free') && activeTab !== 'custom'
            ? (activeTab === 'our_designs' ? styles.categoryGrid : styles.arrivalGrid)
            : null
        }
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={fetchAllData}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  contentContainer: { backgroundColor: COLORS.background, paddingBottom: SPACING.xl },
  headerContainer: { backgroundColor: COLORS.background, flex: 1 },

  // Search Bar Styles
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 50, // Pill shape like web
    paddingHorizontal: SPACING.md,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border || '#eee',
    elevation: 2, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    fontFamily: FONT_FAMILY?.regular || 'System',
    height: '100%',
  },
  searchIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    padding: 4,
  },

  // Tabs Styles
  tabsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.background,
    marginVertical: SPACING.sm,
  },
  arrowButton: {
    padding: 5,
  },
  tabsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabsContent: {
    paddingHorizontal: SPACING.lg,
  },
  tabItem: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabItem: {
    backgroundColor: COLORS.secondary,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  activeTabText: {
    color: '#ffffff',
  },

  // Grid Styles
  sectionHeaderWrapper: { marginVertical: 8 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  arrivalGrid: {
    justifyContent: 'flex-start',
    paddingHorizontal: SPACING.sm,
    gap: 8,
  },
  cardWrapper: {
    width: '31.3%',
    marginBottom: SPACING.md,
  },
  categoryGrid: {
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
  },
  catWrapper: {
    width: '23%',
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  loaderContainer: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' },
  Title: { color: COLORS.secondary, fontSize: 26, textAlign: 'center', fontWeight: "bold" },

  // Show More Button Styles
  showMoreButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    marginHorizontal: SPACING.xl,
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  showMoreText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  }
});

export default Home;
