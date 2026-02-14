import React from "react";
import { View, Text, StyleSheet } from "react-native";

const SummaryBox = ({ subtotal, discount, total }) => {
  const formatAmount = (amount) => Number(amount).toLocaleString();

  return (
    <View style={styles.summaryBox}>
      <View style={styles.summaryRow}>
        <Text>Subtotal</Text>
        <Text>₹{formatAmount(subtotal)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text>Discount</Text>
        <Text>- ₹{formatAmount(discount)}</Text>
      </View>
      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalText}>₹{formatAmount(total)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryBox: {
    borderWidth: 1,
    borderColor: "#FFC107",
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#FFC107",
    marginTop: 8,
    paddingTop: 8,
  },
  totalText: { fontWeight: "bold", fontSize: 16 },
});

export default SummaryBox;
