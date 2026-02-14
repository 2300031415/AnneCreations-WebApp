import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import {COLORS,SPACING,} from "../../../styles/globals"
const RegisterSuccess = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* ✅ Success Icon */}
      <View style={styles.iconContainer}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✔️</Text>
        </View>
      </View>

      {/* ✅ Title */}
      <Text style={styles.title}>Registration Successful!</Text>

      {/* ✅ Email Verification Section */}
      <View style={styles.emailContainer}>
        <Text style={styles.subTitle}>📩 Email Verification Required</Text>
        <Text style={styles.infoText}>
          We have sent a verification link to your email address.{"\n"}
          Please check your inbox and click on the verification link to activate your account.
        </Text>
      </View>

      {/* ✅ Next Steps */}
      <View style={styles.stepsContainer}>
        <Text style={styles.stepsTitle}>Next Steps:</Text>
        <Text style={styles.step}>1. Check your email inbox (and spam folder).</Text>
        <Text style={styles.step}>2. Click on the verification link in the email.</Text>
        <Text style={styles.step}>3. Your account will be activated.</Text>
      </View>

      {/* ✅ Button to Continue */}
      <TouchableOpacity
        style={styles.button}
        onPress={()=>navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterSuccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  iconContainer: {
    marginBottom: 20,
  },
  checkCircle: {
    backgroundColor: COLORS.primary,
    borderRadius: 60,
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: {
    fontSize: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#444",
    marginBottom: 25,
  },
  emailContainer: {
    backgroundColor: "#f4f9ff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "100%",
  },
  subTitle: {
    fontWeight: "bold",
    color: "#1a73e8",
    fontSize: 16,
    marginBottom: 5,
  },
  infoText: {
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 20,
  },
  stepsContainer: {
    width: "100%",
    marginBottom: 25,
  },
  stepsTitle: {
    fontWeight: "bold",
    color: "#333",
    fontSize: 16,
    marginBottom: 8,
  },
  step: {
    color: "#555",
    fontSize: 14,
    marginBottom: 5,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
