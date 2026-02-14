import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
  Share,
  FlatList,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import ImageViewer from 'react-native-image-zoom-viewer';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;

const ImageGallery = ({ images = [], item }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const product_id = item?.productModel;
  const appLink = `https://annecreationshb.com/product/${product_id}`;

  // Prepare images for zoom viewer
  const viewerImages = images.map((img) => ({
    url: img.url,
    headers: { 'User-Agent': 'Mozilla/5.0' },
  }));

  // ✅ Auto slide effect
  useEffect(() => {
    if (!images || images.length === 0) return;

    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % images.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setActiveIndex(nextIndex);
    }, 4000); // 4 sec per slide

    return () => clearInterval(timer);
  }, [activeIndex, images]);

  // Share function
  const handleShare = async () => {
    try {
      await Share.share({
        title: item?.productModel || 'Product',
        message: `Check out this product: ${appLink}`,
      });
    } catch (error) {
      console.error('❌ Error sharing product:', error.message);
    }
  };

  if (!images || images.length === 0) {
    return (
      <View style={styles.thumbnailPlaceholder}>
        <Ionicons name="image-outline" size={40} color="#fff" />
        <Text style={styles.placeholderText}>No Image</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ✅ Auto Carousel */}
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(
            event.nativeEvent.contentOffset.x / SCREEN_WIDTH
          );
          setActiveIndex(index);
        }}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              setActiveIndex(index);
              setModalVisible(true);
            }}
          >
            <Image
              source={{
                uri: item.url,
                headers: { 'User-Agent': 'Mozilla/5.0' },
              }}
              style={styles.image}
              contentFit="contain"
              cachePolicy="disk"
            />
          </TouchableOpacity>
        )}
      />

      {/* ✅ Pagination Dots */}
      <View style={styles.dotContainer}>
        {images.map((_, i) => {
          const inputRange = [(i - 1) * SCREEN_WIDTH, i * SCREEN_WIDTH, (i + 1) * SCREEN_WIDTH];

          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 30, 8],
            extrapolate: 'clamp',
          });

          const dotColor = scrollX.interpolate({
            inputRange,
            outputRange: ['#aaa', '#000', '#aaa'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={i}
              style={[styles.dot, { width: dotWidth, backgroundColor: dotColor }]}
            />
          );
        })}
      </View>

      {/* Share Button */}
      <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
        <Feather name="share" size={22} color="#fff" />
      </TouchableOpacity>

      {/* Zoom Modal */}
      <Modal visible={modalVisible} transparent>
        <ImageViewer
          imageUrls={viewerImages}
          index={activeIndex}
          enableSwipeDown
          onSwipeDown={() => setModalVisible(false)}
          renderHeader={() => (
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close-circle" size={36} color="#fff" />
            </TouchableOpacity>
          )}
          backgroundColor="rgba(0,0,0,0.95)"
          saveToLocalByLongPress={false}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: SCREEN_WIDTH*0.9,
    height: SCREEN_HEIGHT / 3.5,
  },
  thumbnailPlaceholder: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT / 3.5,
    borderRadius: 8,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#fff',
    marginTop: 5,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  shareButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  modalClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
});

export default ImageGallery;
