import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
} from '../../styles/globals';

const ArrivalCardSkeleton = () => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.touchable}>
        <View style={styles.card}>
          <View style={[styles.image, styles.skeleton]} />
          <View style={styles.cardFooter}>
            <View style={[styles.priceWrapper, styles.skeletonText, { width: 60 }]} />
            <View style={[styles.skeletonText, { width: 80 }]} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '48%',
    marginVertical: SPACING.sm,
    backgroundColor:COLORS.white
  },
  touchable: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 130,
    borderRadius: 0,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.sm,
  },
  priceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skeleton: {
    backgroundColor: '#e0e0e0',
  },
  skeletonText: {
    backgroundColor: '#e0e0e0',
    height: 16,
    borderRadius: 4,
  },
});

export default ArrivalCardSkeleton;
