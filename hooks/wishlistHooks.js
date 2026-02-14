import { useCallback } from 'react';
import useWishlistStore from '../store/wishlistStore';

const useWishlist = () => {
  const {
    wishlist,
    wishlistCount,
    loading,
    error,
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    wishlistLoading
  } = useWishlistStore();

  // ✅ Fetch wishlist items (memoized)
  const getWishlistItems = useCallback(async () => {
    await getWishlist();
  }, [getWishlist]);

  // ✅ Toggle wishlist (add/remove)
  const toggleWishlist = useCallback(
    async (product) => {
      const productId = product._id || product.id;
      const exists = wishlist.some((item) => item._id === productId || item.id === productId);

      if (exists) {
        await removeFromWishlist(productId);
      } else {
        await addToWishlist(product);
      }
    },
    [wishlist, addToWishlist, removeFromWishlist]
  );

  // ✅ Check if product exists in wishlist
  const hasInWishlist = useCallback(
    (productId) => {
      return wishlist.some((item) => item._id === productId || item.id === productId);
    },
    [wishlist]
  );

  return {
    items: wishlist,
   wishlistCount,
    loading,
    error,
    getWishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    hasInWishlist,
    wishlistLoading
  };
};

export default useWishlist;
