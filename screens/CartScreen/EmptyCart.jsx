import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SCREEN_WIDTH } from '../../styles/responsive';
import { COLORS, SPACING } from '../../styles/globals';

const EmptyCart = () => {
  return (
    <View style={styles.emptyCartContainer}>
      <Text style={styles.emptyCartText}>Your cart is empty.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyCartContainer: {
    flex: 1,

  },
  emptyCartText: {
    textAlign: 'center',
    marginTop: SPACING.xl,
    fontSize: SCREEN_WIDTH * 0.045,
    color: COLORS.secondary,
  },
});

export default EmptyCart;
