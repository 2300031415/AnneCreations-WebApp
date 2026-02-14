import React from 'react';
import { View, Text, StyleSheet,TouchableOpacity } from 'react-native';
import Checkbox from 'expo-checkbox';
import { COLORS, SPACING } from '../../../styles/globals';

const ProductDetails = ({ item, selectedAddons, toggleAddon }) => (
  <View>
    {/* Product Details Table */}
    <View style={styles.table}>
      {[ 
        { label: 'Model:', value: item.productModel },
        { label: 'Design:', value: item.sku },
        { label: 'Dimensions:', value: item.dimensions || 'N/A' },
        { label: 'Stitches:', value: item.stitches || 'N/A' },
        { label: 'Colors:', value: item.colourNeedles || 'N/A' },
      ].map(({ label, value }, idx) => (
        <View key={idx} style={styles.tableRow}>
          <Text style={styles.tableCellLabel}>{label}</Text>
          <Text style={styles.tableCellValue}>{value}</Text>
        </View>
      ))}
    </View>

    {/* Addons / Options */}
    {Array.isArray(item.options) && item.options.map(option => {
      const isSelected = selectedAddons.some(a => a.option_id === option._id);

      return (
       <View key={option._id} style={styles.checkboxRow}>
  <TouchableOpacity
    style={styles.addonLabelRow}
    activeOpacity={0.7}
    onPress={() => toggleAddon(option)} // Toggle on text press
    disabled={option.purchased} // optional: disable touch if purchased
  >
    <Checkbox
      value={option.purchased || isSelected}
      disabled={option.purchased}
      onValueChange={() => toggleAddon(option)}
      color={option.purchased ? 'green' : COLORS.secondary}
    />
    <View style={{ marginLeft: 8, flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={[styles.addonLabel, option.purchased && styles.purchasedText]}>
        {option.option.name}
      </Text>
      <Text style={styles.addonPrice}>₹{option.price}</Text>
    </View>
  </TouchableOpacity>
</View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  table: { marginTop: SPACING.sm },
  tableRow: { flexDirection: 'row', paddingVertical: 6 },
  tableCellLabel: { fontWeight: '600', color: '#333', fontSize: 14, width: '40%' },
  tableCellValue: { fontSize: 14, color: '#555', flex: 1, flexShrink: 1 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.sm },
  addonLabelRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginLeft: 8 },
  addonLabel: { fontSize: 14, color: '#333' },
  addonPrice: { fontSize: 14, fontWeight: '600', color: COLORS.secondary },
  purchasedText: {  color:COLORS.secondary },
});

export default ProductDetails;
