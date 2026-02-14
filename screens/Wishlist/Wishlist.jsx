import React, { use, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Header from '../../components/Header/Header';
import Banners from '../../components/Banner/Banner';
import WishlistCard from '../../components/card/WishlistCard';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../styles/responsive';
import { COLORS, Headtitle, SPACING } from '../../styles/globals';
import { LegendList } from '@legendapp/list';

import useWishlist from '../../hooks/wishlistHooks';

const Wishlist = () => {
  const {
    items: wishlist,
    loading,
    error,
    getWishlistItems ,
  } = useWishlist();

  // ✅ Run once on mount
 
 useEffect(() => {
    getWishlistItems();
  }, []);
  const renderItem = ({ item }) => <WishlistCard item={item} />;

  return (
    <View style={styles.containerTop}>
      <Header />
      
      <Text style={styles.title}>Wishlist</Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />
      ) : error ? (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>{error}</Text>
        </View>
      ) : wishlist.length === 0 ? (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>Your wishlist is empty.</Text>
        </View>
      ) : (
        <LegendList
          data={wishlist}
          renderItem={renderItem}
          keyExtractor={(item, ) =>
            String(item._id )
          }
          recycleItems
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerTop: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContainer: {
    paddingBottom: SCREEN_HEIGHT * 0.05,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
  },
  title: {
    ...Headtitle,
    marginLeft: SPACING.lg,
    marginBottom: SPACING.md,
    marginTop:20,
  },
  loader: {
    marginTop: 20,
  },
  messageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  messageText: {
    textAlign: 'center',
    fontSize: SCREEN_WIDTH * 0.045,
    color: COLORS.secondary,
  },
});

export default Wishlist;
