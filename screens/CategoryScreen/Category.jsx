import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { LegendList } from '@legendapp/list';
import Header from '../../components/Header/Header';
import Banners from '../../components/Banner/Banner';
import CategoryCard from '../../components/card/CategoryCard';
import Backbtn from '../../components/Backbtn';
import { COLORS } from '../../styles/globals';
import { SCREEN_HEIGHT as height, SCREEN_WIDTH as width } from '../../styles/responsive';
import { useCategoryStore } from '../../store/categoryStore';


const Category = ({ navigation }) => {
  const { categories,fetchCategories, isCategoriesLoading, error } = useCategoryStore();

  const renderItem = ({ item }) => <CategoryCard item={item} />;
  useEffect(()=>{
    fetchCategories()
  },[])

  if (isCategoriesLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />


      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()} // ✅ add back functionality
        >
          <Backbtn />
        </TouchableOpacity>
        <Text style={styles.greeting}>All Categories!</Text>
      </View>

      <LegendList
        data={categories} // ✅ use correct variable
        renderItem={renderItem}
        keyExtractor={(item) => String(item._id)}
        numColumns={4}
        columnWrapperStyle={styles.columnWrapper}
        estimatedItemSize={150}
        recycleItems
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    marginTop: height * 0.015,
    marginBottom: height * 0.01,
  },
  backButton: {
    padding: width * 0.015,
    borderRadius: 5,
  },
  greeting: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: width * 0.1,
  },
  listContainer: {
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: height * 0.02,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    paddingHorizontal: width * 0.05,
    marginTop: height * 0.02,
  },
  errorText: {
    color: 'red',
    fontSize: width * 0.04,
  },
});

export default Category;
