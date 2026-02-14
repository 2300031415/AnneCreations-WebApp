import React, { useEffect, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import CategoryCard from '../card/CategoryCard';
import { COLORS, SPACING, Headtitle, container } from '../../styles/globals';

import useCategories from '../../hooks/useCategory';

const CategoriesSection = () => {
  const navigation = useNavigation();
  const { categories } = useCategories();
  const flatListRef = useRef(null);
  const scrollIndex = useRef(0);

  const handleScroll = (direction) => {
    if (!categories || !categories.length) return;

    let newIndex = scrollIndex.current;
    if (direction === 'next') {
      newIndex = Math.min(categories.length - 1, scrollIndex.current + 3); // Scroll 3 items
    } else {
      newIndex = Math.max(0, scrollIndex.current - 3);
    }

    scrollIndex.current = newIndex;
    flatListRef.current?.scrollToIndex({
      index: newIndex,
      animated: true,
      viewPosition: 0
    });
  };

  return (
    <View style={[styles.sectionWrapper]}>
      <View style={styles.sectionHeader}>
        <Text style={Headtitle}>Categories</Text>
        <Text style={styles.viewAllText} onPress={() => navigation.navigate('HomeMain', { tab: 'our_designs' })}>
          View All
        </Text>
      </View>

      <View style={styles.carouselContainer}>
        <TouchableOpacity
          onPress={() => handleScroll('prev')}
          style={styles.arrowButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={24} color={COLORS.secondary} />
        </TouchableOpacity>

        <FlatList
          ref={flatListRef}
          data={categories}
          renderItem={({ item }) => <CategoryCard item={item} />}
          keyExtractor={(item) => String(item._id || item.category_id)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: SPACING.xs }}
          onScrollToIndexFailed={(info) => {
            const wait = new Promise(resolve => setTimeout(resolve, 500));
            wait.then(() => {
              flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
            });
          }}
        />

        <TouchableOpacity
          onPress={() => handleScroll('next')}
          style={styles.arrowButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-forward" size={24} color={COLORS.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionWrapper: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: SPACING.sm,
    paddingHorizontal: 10, // Adjusted for arrows
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    paddingHorizontal: 10,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowButton: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
});

export default CategoriesSection;
