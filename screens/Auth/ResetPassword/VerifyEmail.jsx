import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useVerificationStore } from "../../../store/verification";
import { COLORS, SPACING } from "../../../styles/globals";

const VerifyEmail = () => {
  const {
    verifyEmail,
    isVerifying,
    verifyMessage,
    resendVerification,
    isResending,
    resendMessage,
  } = useVerificationStore();

  const route = useRoute();
  const navigation = useNavigation();
  const { email, token } = route.params || {};



  // Verify email on mount
  useEffect(() => {
    const verify = async () => {
      const success = await verifyEmail(email, token);
      if (success) {
        // Navigate to login tabs after success
        navigation.reset({
          index: 0,
          routes: [{ name: "Tabs" }],
        });
      }
    };
    if (email && token) verify();
  }, [email, token, verifyEmail, navigation]);

  // Handle resend
  const handleResend = async () => {
    if (!email) return;
    await resendVerification(email);
  };

  return (
    <>
    
    <Image
              source={require('../../../assets/images/AnneCreation-mobile-logo.png')}
              style={{backgroundColor:"#fff",width:"10%"}}
              resizeMode="contain"
            />

    <View style={styles.container}>
        <Text style={{color:COLORS.secondary,fontSize:28,fontWeight:"bold"}}>Verify Email</Text>
      {isVerifying ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : (
        <Text
          style={[
            styles.message,
            verifyMessage.includes("✅") && styles.success,
            verifyMessage.includes("❌") && styles.error,
            verifyMessage.includes("⚠️") && styles.warning,
          ]}
        >
          {verifyMessage}
        </Text>
      )}

      {/* Resend button */}
      <View style={styles.resendContainer}>
        <TouchableOpacity
          style={[
            styles.resendButton,
            (isResending || isVerifying) && styles.resendButtonDisabled,
          ]}
          onPress={handleResend}
          disabled={isResending || isVerifying}
        >
          {isResending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.resendButtonText}>Resend Verification Email</Text>
          )}
        </TouchableOpacity>

        {resendMessage ? (
          <Text
            style={[
              styles.message,
              resendMessage.includes("✅") && styles.success,
              resendMessage.includes("❌") && styles.error,
              resendMessage.includes("⚠️") && styles.warning,
            ]}
          >
            {resendMessage}
          </Text>
        ) : null}
      </View>
    </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: "center",
    padding: SPACING.lg,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",

    color: COLORS.primary,
  },
  message: {
    fontSize: 16,
    marginTop: SPACING.md,
    textAlign: "center",
    color: COLORS.secondary,
  },
  resendContainer: {
    
    width: "100%",
    alignItems: "center",
  },
  resendButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: "60%",
  },
  resendButtonDisabled: {
    opacity: 0.6,
  },
  resendButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  success: { color: COLORS.success, fontWeight: "600" },
  error: { color: COLORS.error, fontWeight: "600" },
  warning: { color: COLORS.warning, fontWeight: "600" },
});

export default VerifyEmail;
