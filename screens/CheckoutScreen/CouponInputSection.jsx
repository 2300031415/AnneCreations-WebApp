import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const CouponInputSection = ({
  couponCode,
  setCouponCode,
  coupon,
  discount,
  loading,
  orderId,
  handleApplyCoupon,
  message,
}) => {
  const [debouncedCode, setDebouncedCode] = useState(couponCode);

  // Disable input if coupon is successfully applied
  const isApplied = coupon?.code && discount > 0;

  // Debounce input: update parent only after 500ms of inactivity
  useEffect(() => {
    const handler = setTimeout(() => {
      setCouponCode(debouncedCode);
    }, 500);

    return () => clearTimeout(handler);
  }, [debouncedCode]);

  return (
    <View style={{ marginHorizontal: 16, marginBottom: 16 }}>
      <View style={styles.couponContainer}>
        <TextInput
          value={debouncedCode}
          onChangeText={setDebouncedCode}
          placeholder="Enter coupon code"
          style={[
            styles.input,
            isApplied && { backgroundColor: "#f0f0f0" }
          ]}
          editable={!isApplied}  // Disable typing if applied
        />
        <TouchableOpacity
          style={[
            styles.applyButton,
            (loading || !orderId || isApplied) && { opacity: 0.6 },
          ]}
          onPress={handleApplyCoupon}
          disabled={loading || !orderId || isApplied} // Disable button if applied
        >
          <Text style={styles.applyButtonText}>
            {isApplied ? "Applied" : "Apply"}
          </Text>
        </TouchableOpacity>
      </View>

      {message ? (
        <Text
          style={[
            styles.message,
            message.includes("✅") ? { color: "green" } : { color: "#d32f2f" },
          ]}
        >
          {message}
        </Text>
      ) : null}

      {isApplied && (
        <View style={styles.appliedBox}>
          <Text style={styles.appliedText}>
            ✅ Coupon <Text style={{ fontWeight: "bold" }}>{coupon.code}</Text> applied (Saved ₹{discount})
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  couponContainer: { flexDirection: "row" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  applyButton: {
    marginLeft: 8,
    backgroundColor: "#FFC107",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  applyButtonText: { fontWeight: "bold" },
  message: { textAlign: "center", fontWeight: "500" },
  appliedBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E6F4EA",
    borderColor: "#34A853",
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    
  },
  appliedText: { color: "#2E7D32" },
});

export default CouponInputSection;
