import RazorpayCheckout from "react-native-razorpay";
import { Alert } from "react-native";

/**
 * Open Razorpay checkout for an order.
 * @param {string} orderId - Backend order id
 * @param {number} amount - Amount in paise
 * @param {string} key - Razorpay Key ID
 * @param {function} onSuccess - Callback for success
 * @param {function} onFailure - Callback for failure
 */
export const openRazorpayCheckout = ({
  orderId,
  amount,
  key,
  name = "Annecreations",
  description = "Order Payment",
  prefill = {},
  onSuccess,
  onFailure,
}) => {
  const options = {
    description,
    currency: "INR",
    key, // Razorpay key_id
    amount, // in paise
    name,
    order_id: orderId, 
    prefill,
    theme: { color: "#FFB729" },
  };
 
  RazorpayCheckout.open(options)
    .then((data) => {

      if (onSuccess) onSuccess(data);
    })
    .catch((error) => {
      
      
      if (onFailure) onFailure(error);
    
      else Alert.alert("Payment Failed", error.description || "Try again");
    });
};