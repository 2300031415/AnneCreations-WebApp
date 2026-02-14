import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  Modal,
  Animated,
  Easing,
} from "react-native";
import { CommonActions, useNavigation } from "@react-navigation/native";
import CartItemRow from "../CartScreen/CartItem";
import Header from "../../components/Header/Header";
import { COLORS } from "../../styles/globals";
import { useCheckoutStore } from "../../store/CheckoutStore";
import { usePaymentStore } from "../../store/PaymentStore";
import TermsModal from "./TermsModal";
import SummaryBox from "./SummaryBox";
import CouponInputSection from "./CouponInputSection";
import { openRazorpayCheckout } from "../../services/PaymentService";
import useCartStore from "../../store/cartStore";


const OrderSummary = () => {
  const navigation = useNavigation();
  const [couponCode, setCouponCode] = useState("");
  const [message, setMessage] = useState("");
  const [termsVisible, setTermsVisible] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  const {
    orderId,
    loading,
    applyCoupon,
    fetchCheckoutStatus,
    cancelCheckout,
    checkoutStatus,
    coupon,
    applyCouponError,
    resetCoupon,
    clearCheckout,
    autoApplyCoupon,
  } = useCheckoutStore();

  const { createPaymentInfo, verifyPayment } = usePaymentStore();
  const { clearCart } = useCartStore();

  const order =
    Array.isArray(checkoutStatus) && checkoutStatus.length > 0
      ? checkoutStatus[0]
      : checkoutStatus || {};

  const products = order?.products || [];
  const orderTotal = order?.totalAmount ?? 0;

  // --- Handle active coupon state (manual or auto)
  const [activeCoupon, setActiveCoupon] = useState(null);

  // ✅ Fetch checkout status when orderId changes
  useEffect(() => {
    if (orderId) {
      fetchCheckoutStatus(orderId);
    }
  }, [orderId]);

  // ✅ Auto apply coupon when orderId is available
  useEffect(() => {
    const handleAutoCoupon = async () => {
      if (!orderId) return;
      try {
        const res = await autoApplyCoupon(orderId);

        // Apply only if backend confirms and no manual coupon is active
        if (res?.applied && !coupon?.calculation) {
          setActiveCoupon(res);
        }
      } catch (err) {
        console.log("Auto coupon not available:", err.message);
      }
    };

    handleAutoCoupon();
  }, [orderId]);

  // ✅ Auto-reset coupon after 30 minutes
  useEffect(() => {
    let timer;
    if (coupon?.calculation || activeCoupon?.calculation) {
      timer = setTimeout(() => {
        resetCoupon();
        setCouponCode("");
        setMessage("");
        setActiveCoupon(null);
      }, 30 * 60 * 1000);
    }
    return () => clearTimeout(timer);
  }, [coupon, activeCoupon]);

  // ✅ Handle manual coupon
  const handleApplyCoupon = async () => {
    setMessage("");
    if (!couponCode) return setMessage("❌ Please enter a coupon code.");
    if (orderTotal < 100) {
      return setMessage("❌ Coupons are not applicable for orders below ₹100.");
    }

    try {
      setLoadingAction(true);
      const response = await applyCoupon({ orderId, couponCode });
      if (response?.calculation) {
        setMessage(`✅ Coupon applied: ${couponCode}!`);
        setActiveCoupon(response);
      } else {
        setMessage(`❌ ${applyCouponError || "Failed to apply coupon"}`);
      }
    } catch (error) {
      setMessage(`❌ ${error.message || "Something went wrong"}`);
    } finally {
      setLoadingAction(false);
    }
  };

  // ✅ Cancel checkout
  const handleCancelCheckout = async () => {
    if (!orderId) return Alert.alert("Error", "Order ID is missing.");
    Alert.alert("Cancel Checkout", "Are you sure?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes",
        onPress: async () => {
          try {
            setLoadingAction(true);
            await cancelCheckout(orderId);
            resetCoupon();
            clearCheckout();
            setCouponCode("");
            setMessage("");
            setActiveCoupon(null);
            Alert.alert("Cancelled", "Checkout cancelled.");

            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: "Cart" }],
              })
            );
          } catch {
            Alert.alert("Error", "Failed to cancel checkout.");
          } finally {
            setLoadingAction(false);
          }
        },
      },
    ]);
  };

  // ✅ Continue to payment
  const handleContinuePayment = () => {
    if (!orderId || products.length === 0) {
      Alert.alert("Error", "No items to checkout.");
      return;
    }
    setTermsVisible(true);
  };

  // ✅ Agree to terms and open Razorpay
  const handleAgreeTerms = async () => {
    setTermsVisible(false);
    try {
      setLoadingAction(true);
      const paymentInfo = await createPaymentInfo(orderId);

      // Check if payment is required
      if (paymentInfo?.paymentRequired === false) {
        Alert.alert("Success", "Payment Completed Successfully.");
        clearCheckout();
        clearCart();
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: "Profile", params: { screen: "MyOrders" } }],
          })
        );
        return;
      }

      openRazorpayCheckout({
        orderId: paymentInfo.razorpayOrderId,
        amount: paymentInfo.amount,
        key: "rzp_live_47g3aF5ACGAQPF",
        prefill: {
          name: paymentInfo.customerName,
          email: paymentInfo.customerEmail,
          contact: paymentInfo.customerContact,
        },
        onSuccess: async (data) => {
          clearCheckout();

          if (!data?.razorpay_payment_id) {
            Alert.alert("Error", "Payment ID missing");
            return;
          }

          const payload = {
            orderId,
            razorpayPaymentId: data.razorpay_payment_id,
            razorpayOrderId: data.razorpay_order_id,
            razorpaySignature: data.razorpay_signature,
          };

          try {
            const res = await verifyPayment(payload);
            if (res) {
              clearCart();
              clearCheckout();
              Alert.alert("Success", "Payment completed successfully!");
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: "Profile", params: { screen: "MyOrders" } }],
                })
              );
            } else {
              Alert.alert("Error", "Payment verification failed.");
            }
          } catch {
            Alert.alert("Error", "Payment verification failed.");
          }
        },
        onFailure: () => {
          Alert.alert("Payment Failed", "Do you want to retry?", [
            {
              text: "Cancel",
              style: "cancel",
              onPress: () => {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{ name: "Cart" }],
                  })
                );
              },
            },
          ]);
        },
      });
    } catch (err) {
      Alert.alert("Error", err.message || "Something went wrong");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleCancelTerms = () => setTermsVisible(false);

  // ✅ Compute totals
  const subtotal =
    activeCoupon?.calculation?.originalAmount ??
    coupon?.calculation?.originalAmount ??
    orderTotal;

  const discount =
    activeCoupon?.calculation?.discountAmount ??
    coupon?.calculation?.discountAmount ??
    0;

  const total = orderTotal - discount;

  // ✅ Compute amount needed for discount eligibility
  const amountNeeded = orderTotal < 100 ? 100 - orderTotal : 0;

  // ✅ Animation for glowing offer
  const scaleAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <>
      <Header />
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
          <Text style={styles.heading}>Your Checkout</Text>

          {/* ✅ Animated Exclusive Offer */}
          <View style={{ alignItems: "center", marginBottom: 10 }}>
            <Animated.View
              style={[
                styles.offerBox,
                { transform: [{ scale: scaleAnim }] },
                { shadowColor: "#ffd148", shadowOpacity: 0.6, shadowRadius: 10 },
              ]}
            >
              <Text style={styles.offerText}>
                🎉 Exclusive offer! Get 10% OFF on orders above ₹100
              </Text>
            </Animated.View>
          </View>

          {products.length === 0 ? (
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          ) : (
            <FlatList
              data={products}
              keyExtractor={(item) => item.product._id}
              renderItem={({ item }) => (
                <CartItemRow item={item} disableRemove />
              )}
              scrollEnabled={false}
              contentContainerStyle={{ paddingBottom: 0}}
            />
          )}

          {/* ✅ Show encouragement if total < 100 */}
          {orderTotal < 100 && (
            <Text style={styles.infoText}>
              💡 Add items worth ₹{amountNeeded.toFixed(2)} more to unlock
              discounts and coupons!
            </Text>
          )}

          {/* ✅ Coupon Input Section */}
       
            <CouponInputSection
              couponCode={couponCode}
              setCouponCode={setCouponCode}
              coupon={activeCoupon}
              discount={discount}
              loading={loading}
              orderId={orderId}
              handleApplyCoupon={handleApplyCoupon}
              message={message}
            />
          

          {/* ✅ Auto coupon message */}
          {activeCoupon?.applied && !coupon?.calculation && (
            <Text style={styles.autoCouponMsg}>
              🎉 Auto coupon "{activeCoupon?.coupon?.code}" applied! You saved ₹
              {activeCoupon?.calculation?.discountAmount}.
            </Text>
          )}

          {/* ✅ Summary */}
          <SummaryBox subtotal={subtotal} discount={discount} total={total} />
        </ScrollView>

        {/* ✅ Footer buttons */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelCheckout}
            disabled={loading || loadingAction}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.continueButton]}
            onPress={handleContinuePayment}
            disabled={
              loading || loadingAction || products.length === 0 || !orderId
            }
          >
            <Text style={styles.buttonText}>Continue to Payment</Text>
          </TouchableOpacity>
        </View>

        <TermsModal
          visible={termsVisible}
          onAgree={handleAgreeTerms}
          onCancel={handleCancelTerms}
        />

        {(loading || loadingAction) && (
          <Modal transparent animationType="fade" visible>
            <View style={styles.loaderContainer}>
              <View style={styles.loaderBox}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loaderText}>Processing...</Text>
              </View>
            </View>
          </Modal>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 12,
    marginHorizontal: 16,
  },
  offerBox: {
    backgroundColor: "#96d358ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 4,
    width:'90%'
    
  },
  offerText: {
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
    fontSize:18,
    flexWrap:"wrap",
  },
  emptyText: { textAlign: "center", padding: 20, color: "#777" },
  infoText: {
    textAlign: "center",
    color: COLORS.secondary,
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 10,
  },
  footer: {
    position: "absolute",
    bottom: 21,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  actionButton: {
    width: "60%",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  cancelButton: {
    backgroundColor: "#FF4C4C",
    borderRadius: 6,
    width: "35%",
    alignItems: "center",
    justifyContent: "center",
  },
  continueButton: { backgroundColor: COLORS.primary },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  loaderContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  loaderBox: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 10,
    alignItems: "center",
    width: 200,
  },
  loaderText: {
    marginTop: 12,
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  autoCouponMsg: {
    color: "green",
    textAlign: "center",

  },
});

export default OrderSummary;
