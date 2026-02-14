/**
 * Centralized utility to reset all Zustand stores on logout
 * This ensures complete state cleanup when user logs out
 */

import useCartStore from '../store/cartStore';
import useWishlistStore from '../store/wishlistStore';
import { useProductStore } from '../store/Product';
import { useCategoryStore } from '../store/categoryStore';
import { useCheckoutStore } from '../store/CheckoutStore';
import { useBillingStore } from '../store/BillingStore';
import { useOrderStore } from '../store/OrderStore';
import { usePaymentStore } from '../store/PaymentStore';
import { useSearchStore } from '../store/searchStore';
import { useContactStore } from '../store/ContactUsStore';
import { useReferralStore } from '../store/referralStore';
import { useTrackingStore } from '../store/trackingStore';
import { useVerificationStore } from '../store/verification';
import { useWalletStore } from '../store/walletStore';

/**
 * Resets all application stores to their initial state
 * Call this function during logout to ensure clean state
 */
export const resetAllStores = () => {
  // Reset cart store
  useCartStore.getState().clearCart();

  // Reset wishlist store
  useWishlistStore.getState().resetWishlist();

  // Reset product store
  useProductStore.getState().resetProductStore();

  // Reset category store
  useCategoryStore.getState().resetCategoryStore();

  // Reset checkout store
  useCheckoutStore.getState().clearCheckout();

  // Reset billing store
  useBillingStore.getState().clearBilling();

  // Reset order store
  useOrderStore.getState().resetOrderStore();

  // Reset payment store
  usePaymentStore.getState().resetPaymentStore();

  // Reset search store
  useSearchStore.getState().resetSearchStore();

  // Reset contact store
  useContactStore.getState().resetContactStore();

  // Reset referral store
  useReferralStore.getState().clearReferral();

  // Reset tracking store
  useTrackingStore.getState().resetTrackingStore();

  // Reset verification store
  useVerificationStore.getState().resetVerificationStore();

  // Reset wallet store
  useWalletStore.getState().resetWalletStore();

  console.log('✅ All stores have been reset');
};

