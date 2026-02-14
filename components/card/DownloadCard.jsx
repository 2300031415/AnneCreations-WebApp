import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { Image } from "expo-image";
import { SPACING, BORDER_RADIUS, COLORS } from "../../styles/globals";
import axiosClient from "../../services/axiosClient";
import DownloadButton from "./Downloadbtn"; // ✅ Import new button

const DownloadCard = ({ item }) => {

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: `${axiosClient.defaults.baseURL}/${item.image}` }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.text}>
          Design: <Text style={styles.value}>{item.name}</Text>
        </Text>
        <Text style={styles.text}>
          Design Code: <Text style={styles.value}>{item.model}</Text>
        </Text>
        <Text style={styles.text}>
          Purchase Date: <Text style={styles.value}>{formatDate(item.date)}</Text>
        </Text>
        
        {/* ✅ Reusable button */}
        <DownloadButton
          product_id={item.product_id}
          option_id={item.option_id}
          fileName={item.name}
          ProductModel={item.model}
        />
      </View>
    </View>
  );
};

DownloadCard.propTypes = {
  item: PropTypes.shape({
    product_id: PropTypes.string.isRequired,
    option_id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    backgroundColor: "#fff",
    padding: SPACING.sm,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.md,
    backgroundColor: "#eee",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  text: {
    color: COLORS.secondary,
    fontWeight: "600",
    marginVertical: 2,
  },
  value: {
    fontWeight: "400",
  },
});

export default DownloadCard;
