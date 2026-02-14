import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BORDER_RADIUS,COLORS ,SPACING } from '../../styles/globals';

const CategoryCardSkeleton = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.card, styles.skeletonBox]} />
      <View style={[styles.textSkeleton]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: SPACING.sm,
  },
  card: {
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:COLORS.primary
  },
  skeletonBox: {
    backgroundColor: '#e0e0e0',
  },
  textSkeleton: {
    marginTop: 5,
    width: 60,
    height: 12,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
});

export default CategoryCardSkeleton;
