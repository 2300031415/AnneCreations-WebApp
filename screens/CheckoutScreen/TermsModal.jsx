import React from "react";
import { View, Text, Modal, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from "react-native";
import { COLORS, SPACING, BORDER_RADIUS } from "../../styles/globals";

const { width, height } = Dimensions.get("window");

const TermsModal = ({ visible, onAgree, onCancel }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
            <Text style={styles.modalTitle}>Terms & Conditions</Text>
            <Text style={styles.modalText}>
              The purchased products will be available in downloads. If you
              cannot find them in your downloads, please report the issue via
              WhatsApp. Do not purchase the same products again. No refunds/exchange
              will be issued for any digital goods purchased.
            </Text>
            <Text style={[styles.modalText, { marginTop: SPACING.sm }]}>
              మీరు కొనుగోలు చేసిన డిజైన్లు మీ డౌన్లోడ్స్ లో ఉంటాయి. మీకు
              డిజైన్ కనపడకుంటే దయచేసి మళ్లీ కొనవద్దు. వాట్సాప్ లో మమ్మల్ని
              సంప్రదించండి. కొనుగోలు చేసిన డిజైన్లకు రీఫండు/మార్పులు
              చేయబడవు.
            </Text>
          </ScrollView>

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: "#FF4C4C" }]}
              onPress={onCancel}
            >
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: COLORS.primary }]}
              onPress={onAgree}
            >
              <Text style={styles.modalButtonText}>Agree</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContainer: { width: width * 0.9, maxHeight: height * 0.8, backgroundColor: "#fff", borderRadius: BORDER_RADIUS.md, padding: SPACING.md },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: SPACING.sm, textAlign: "center" },
  modalText: { fontSize: 14, color: COLORS.secondary, lineHeight: 20 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: SPACING.md },
  modalButton: { flex: 1, paddingVertical: 12, borderRadius: 6, marginHorizontal: SPACING.xs, alignItems: "center" },
  modalButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default TermsModal;
