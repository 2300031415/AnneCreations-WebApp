import React, { useState, useMemo, useEffect } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { useNavigation } from '@react-navigation/native';
import useWishlist from '../../../hooks/wishlistHooks';
import useCartStore from '../../../store/cartStore';
import { useAuthStore } from '../../../store/authStore';
import { API_URL } from '../../../config/constants';
import Toast from 'react-native-toast-message';
import { useCheckoutStore } from '../../../store/CheckoutStore';
import ImageGallery from './ImageGallery';
import ProductDetails from './ProductDetails';
import Actions from './Actions';
import { navigationRef } from '../../../services/NavigationService';
const CardContent = ({ item }) => {
  const navigation = useNavigation();
  const { accessToken } = useAuthStore();
  const { addItemToCart, cartLoading } = useCartStore();
  const { hasInWishlist, toggleWishlist, wishlistLoading } = useWishlist();
  const { startCheckout } = useCheckoutStore();

  const [selectedAddons, setSelectedAddons] = useState([]);

  const isInWishlist = useMemo(() => hasInWishlist(item._id), [item._id, hasInWishlist]);

  // Toggle Addon
  const toggleAddon = (option) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.option_id === option._id);
      if (exists) return prev.filter(a => a.option_id !== option._id);
      return [...prev, { option_id: option._id, name: option.option.name, price: option.price || 0 }];
    });
  };

  // Check if required addons are selected
  const checkRequiredAddons = () => {
    const requiredOptions = item.options?.filter(opt => opt.required && !opt.purchased);
    const allSelected = requiredOptions?.every(reqOpt =>
      selectedAddons.some(a => a.option_id === reqOpt._id)
    );

    if (!allSelected && requiredOptions?.length > 0) {
      Toast.show({
        type: 'error',
        text1: 'Required Options Missing',
        text2: 'Please select all required addons before proceeding.',
        position: 'top',
        visibilityTime: 3000,
      });
    }

    return allSelected;
  };


 
  // Add to Cart
  const handleAddToCart = async () => {
    if (!accessToken) {
      Toast.show({
        type: 'error',
        text1: 'Login Required',
        text2: 'Please login to add items to your cart.',
        position: 'top',
      });
      return;
    }

    if (!checkRequiredAddons()) return;

    try {
      const selectedOptionIds = selectedAddons.map(a => a.option_id);
      if (selectedOptionIds.length === 0) {
        Toast.show({
          type: 'error',
          text1: 'No Option Selected',
          text2: 'Please select at least one option before adding to cart.',
          position: 'top',
          visibilityTime: 3000,
        });
        return;
      }

      await addItemToCart({ productId: item._id, selectedOptions: selectedOptionIds });

      Toast.show({
        type: 'success',
        text1: 'Item Added',
        text2: 'This product is now in your cart.',
        position: 'top',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Add to Cart Failed',
        text2: 'Something went wrong. Please try again.',
        position: 'top',
        visibilityTime: 3000,
      });
    }
  };

  // Buy Now
//   const handleBuyNow = async () => {
//   if (!accessToken) {
//     Toast.show({
//       type: 'error',
//       text1: 'Login Required',
//       text2: 'Please login to continue.',
//       position: 'top',
//       visibilityTime: 3000,
//     });
//     return;
//   }

//   if (!checkRequiredAddons()) return;

//   try {
//     const selectedOptionIds = selectedAddons.map(a => a.option_id);
//     if (selectedOptionIds.length === 0) {
//       Toast.show({
//         type: 'error',
//         text1: 'No Option Selected',
//         text2: 'Please select at least one option before proceeding.',
//         position: 'top',
//         visibilityTime: 3000,
//       });
//       return;
//     }

//     // ✅ Add to cart
//     await addItemToCart({ productId: item._id, selectedOptions: selectedOptionIds });

//     // ✅ Start checkout
//     await startCheckout();

//     // ✅ Use stable navigation ref to navigate safely
//     if (navigationRef.isReady()) {
//       navigationRef.navigate('CheckoutScreen');
//     } else {
//       console.warn('Navigation not ready');
//     }

//   } catch (error) {
//     Toast.show({
//       type: 'error',
//       text1: 'Buy Now Failed',
//       text2: 'Could not proceed with purchase. Please try again.',
//       position: 'top',
//     });
//   }
// };

  // Images
  const images = [
    ...(item.image ? [{ url: item.image.startsWith('https') ? item.image : `${API_URL}/${item.image}` }] : []),
    ...(item.additionalImages?.map(img => ({
      url: img?.image.startsWith('https') ? img.image : `${API_URL}/${img?.image}`
    })) || []),
  ];

  return (
    <View>
      <ImageGallery images={images} item={item} />
      <ProductDetails item={item} selectedAddons={selectedAddons} toggleAddon={toggleAddon} />
      <Actions
        item={item}
        accessToken={accessToken}
        isInWishlist={isInWishlist}
        toggleWishlist={toggleWishlist}
        handleAddToCart={handleAddToCart} 
        cartLoading={cartLoading}
        wishlistLoading={wishlistLoading}
      />
      <Toast />
    </View>
  );
};

CardContent.propTypes = { item: PropTypes.object.isRequired };
export default CardContent;
