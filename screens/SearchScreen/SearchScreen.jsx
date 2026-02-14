import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useSearchStore } from '../../store/searchStore';
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import { API_URL } from '../../config/constants';
import Backbtn from '../../components/Backbtn';
import { COLORS } from '../../styles/globals';
import { SCREEN_WIDTH } from '../../styles/responsive';
import { Image } from 'expo-image';
import { useRefresh } from '../../hooks/useRefresh';

const cardWidth = (SCREEN_WIDTH - 48) / 2;

const SearchScreen = () => {
  const {
    matchingProducts,
    fetchMatchingProducts,
    loading,
    error,
    clearMatchingProducts,
    visualSearch,
  } = useSearchStore();

  const navigation = useNavigation();
  const route = useRoute();
  const { visualSearchUri } = route.params || {};

  const [query, setQuery] = useState('');
  const [hasTyped, setHasTyped] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // ✅ Trigger visual search if URI is passed
  useEffect(() => {
    if (visualSearchUri) {
      visualSearch(visualSearchUri).then((res) => {
        if (res && res.length < 10) setHasMore(false);
      });
      // Clear visualSearchUri from route params after using it
      navigation.setParams({ visualSearchUri: null });
    }
  }, [visualSearchUri]);

  // ✅ Refresh hook integration
  const { isRefreshing, refresh } = useRefresh(async () => {
    setPage(1);
    setHasMore(true);
    if (query) {
      await fetchMatchingProducts(query, 1, 10);
    } else {
      clearMatchingProducts();
    }
  });

  // ✅ Clear results when returning to this screen if query is empty
  useFocusEffect(
    useCallback(() => {
      if (!query) {
        clearMatchingProducts();
      }
    }, [query])
  );

  // ✅ Debounce search input
  useEffect(() => {
    if (!hasTyped) return;

    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);

      if (query.trim()) {
        fetchMatchingProducts(query.trim(), 1, 10).then((resLength) => {
          if (resLength < 10) setHasMore(false);
        });
      } else {
        clearMatchingProducts();
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query, hasTyped]);

  // ✅ Reset typed state and clear results if query is empty
  useEffect(() => {
    if (query === '') {
      clearMatchingProducts();
      setHasTyped(false);
    }
  }, [query]);

  // ✅ Load more results
  const loadMore = async () => {
    if (loading || !hasMore || !query) return;

    const nextPage = page + 1;
    const resLength = await fetchMatchingProducts(query, nextPage, 10);
    if (resLength < 10) setHasMore(false);
    setPage(nextPage);
  };

  // ✅ Render each product card
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('ProductScreen', {
          product_id: item.productModel,
        })
      }
    >
      <Image
        source={{ uri: `${API_URL}/${item.image}` }}
        contentFit="contain"
        transition={300}
        cachePolicy="memory-disk"
        placeholder={require('../../assets/placeholder.png')}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.model}>{item.productModel}</Text>
      </View>
    </TouchableOpacity>
  );

  // ✅ Render footer loader
  const renderFooter = () => {
    if (!loading) return null;
    return (
      <ActivityIndicator
        style={{ marginVertical: 10 }}
        size="large"
        color={COLORS.primary}
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* 🔙 Back button + search input */}
      <View style={styles.searchRow}>
        <Backbtn />
        <TextInput
          style={styles.inputRow}
          placeholder="Search products..."
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (!hasTyped) setHasTyped(true);
          }}
        />
      </View>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={matchingProducts}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.row}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          refreshing={isRefreshing}
          onRefresh={refresh}
          ListEmptyComponent={
            !loading && (
              <Text style={{ textAlign: 'center', marginTop: 20 }}>
                No products found
              </Text>
            )
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 76,
    backgroundColor: COLORS.white,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  inputRow: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 8,
    borderRadius: 5,
    marginLeft: 8,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 5,
    marginBottom: 8,
  },
  info: {
    justifyContent: 'center',
  },
  model: {
    fontWeight: 'bold',
    fontSize: 14,
    color: COLORS.secondary,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
});
