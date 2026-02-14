import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SPACING } from '../../styles/globals';
import axiosClient from '../../services/axiosClient';

// Prevent splash screen from auto-hiding before app is ready
SplashScreen.preventAutoHideAsync();

const Starter = () => {
  const navigation = useNavigation();
  const accessToken = useAuthStore((state) => state.accessToken);
  const [isInitialized, setIsInitialized] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Animated dot references
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  // 🔹 Animate dots in a loop
  const animateDot = (dot, delay) => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(dot, {
          toValue: 1,
          duration: 300,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(dot, {
          toValue: 0.3,
          duration: 300,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    animateDot(dot1, 0);
    animateDot(dot2, 200);
    animateDot(dot3, 400);
  }, []);

  // 🔹 Initialize analytics
  useEffect(() => {
    const initializeAnalytics = async () => {
      try {
        
        await axiosClient.get('/api/analytics/start', {
          withCredentials: true,
        });
        
      } catch (error) {
        console.warn('⚠️ Failed to initialize analytics:', error.message);
      } finally {
        setIsInitialized(true);
        setLoading(false);
      }
    };

    initializeAnalytics();
  }, []);

  // 🔹 Navigate after analytics initialization
  useEffect(() => {
    const loadApp = async () => {
      if (!isInitialized) return;

      // Add a *tiny delay* to make the transition smoother
      await new Promise((resolve) => setTimeout(resolve, 1000));

      try {
        if (accessToken) {
          navigation.replace('Layout');
        } else {
          navigation.replace('Tabs');
        }
      } catch (error) {
        console.error('Starter navigation error:', error);
        navigation.replace('Tabs');
      } finally {
        await SplashScreen.hideAsync();
      }
    };

    loadApp();
  }, [isInitialized, accessToken, navigation]);

  // 🔹 Animated dot style
  const animatedStyle = (dot) => ({
    opacity: dot,
    transform: [
      {
        scale: dot.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.3],
        }),
      },
    ],
  });

  // 🔹 Render
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.message}>Welcome to Anne Creations!</Text>

      {/* Dot Loading Animation during analytics initialization */}
      {loading && (
        <View style={styles.dotContainer}>
          <Animated.View style={[styles.dot, animatedStyle(dot1)]} />
          <Animated.View style={[styles.dot, animatedStyle(dot2)]} />
          <Animated.View style={[styles.dot, animatedStyle(dot3)]} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: SPACING.lg,
  },
  message: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.secondary,
    textAlign: 'center',
  },
  dotContainer: {
    flexDirection: 'row',
    marginTop: 24,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.secondary,
    marginHorizontal: 6,
  },
});

export default Starter;
