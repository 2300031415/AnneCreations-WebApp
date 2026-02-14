import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Image,
  Animated,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import axiosClient from '../../services/axiosInstance';
import { SCREEN_WIDTH as width } from '../../styles/responsive';
const BannerCarousel = () => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dynamicHeight, setDynamicHeight] = useState(Math.round(width * 0.33));

  const fetchBanners = async () => {
    try {
      const { data } = await axiosClient.get("/api/banners");
      setBanners(data || []);
      // If we have network banners, keep default ratio or handle first one
      if (data && data.length > 0) {
        setDynamicHeight(Math.round(width * 0.33));
      }
    } catch (error) {
      console.warn('❌ Error fetching banners:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  useEffect(() => {
    if (banners.length === 0) {
      // For local fallback, calculate perfect height
      const fallback = require("../../assets/images/anne-creations-banner.jpeg");
      const source = Image.resolveAssetSource(fallback);
      if (source) {
        const ratio = source.height / source.width;
        setDynamicHeight(Math.round(width * ratio));
      }
    }
  }, [banners]);

  useEffect(() => {
    if (banners.length > 0) {
      const timer = setInterval(() => {
        const nextIndex = (currentIndex + 1) % banners.length;
        flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
        setCurrentIndex(nextIndex);
      }, 3000);

      return () => clearInterval(timer);
    }
  }, [currentIndex, banners.length]);

  const bannerList = banners.length > 0
    ? banners
    : [{ id: 'fallback', image: require("../../assets/images/anne-creations-banner.jpeg") }];

  if (loading) {
    return (
      <View style={[styles.container, { height: dynamicHeight, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#FFB729" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={bannerList}
        ref={flatListRef}
        keyExtractor={(item) => String(item._id || item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          <View style={[styles.imageWrapper, { height: dynamicHeight }]}>
            <Image
              source={item.image?.url ? { uri: item.image.url } : item.image}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
        )}
      />

      {/* Dots */}
      {bannerList.length > 1 && (
        <View style={styles.dotContainer}>
          {bannerList.map((item, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 34, 8],
              extrapolate: 'clamp',
            });

            const dotColor = scrollX.interpolate({
              inputRange,
              outputRange: ['#aaa', '#000', '#aaa'],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View
                key={item._id || item.id}
                style={[
                  styles.dot,
                  {
                    width: dotWidth,
                    backgroundColor: dotColor,
                  },
                ]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
}

export default BannerCarousel;

const styles = StyleSheet.create({
  container: {
    width: '100%',

    alignItems: 'center',
    backgroundColor: '#fff',
  },
  imageWrapper: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#fff', // Match common banner backgrounds
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -15,

  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
