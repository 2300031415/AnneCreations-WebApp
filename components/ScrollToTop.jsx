import React, { useState, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../styles/globals';

const ScrollToTop = ({ flatListRef, visibleOffset = 0 }) => {
  const [visible, setVisible] = useState(false);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: visible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setVisible(offsetY > visibleOffset);
  };

  const scrollToTop = () => {
    if (flatListRef?.current) {
      flatListRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  };

  return (
    visible && (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={scrollToTop} style={styles.button}>
          <Ionicons name="arrow-up" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </Animated.View>
    )
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: SPACING.lg,
    right: SPACING.lg,
    zIndex: 10,
  },
  button: {
    backgroundColor: COLORS.primary,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default ScrollToTop;
