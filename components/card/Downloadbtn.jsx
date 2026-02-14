import React, { useState } from "react";
import {
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  Text,
} from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { encode } from "base64-arraybuffer";
import PropTypes from "prop-types";
import axiosClient from "../../services/axiosClient";
import { buttonPrimary, buttonText } from "../../styles/globals";
import Ionicons from "react-native-vector-icons/Ionicons"; // ✅ Vector icon import

const DownloadButton = ({ product_id, option_id, fileName,ProductModel, showIcon }) => {

  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const safeFileName =
        (ProductModel+"_"+fileName || "file").replace(/[^a-z0-9.-]/gi, "_") + ".zip";

      const tempUri = FileSystem.documentDirectory + safeFileName;
      const url = `/api/downloads/${product_id}/${option_id}`;

      const response = await axiosClient.get(url, {
        responseType: "arraybuffer",
      });
      const base64Data = encode(response.data);

      await FileSystem.writeAsStringAsync(tempUri, base64Data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      if (Platform.OS === "ios") {
        await Sharing.shareAsync(tempUri);
      } else if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (!permissions.granted) {
          Alert.alert(
            "Permission Denied",
            "Cannot save file without permission."
          );
          return;
        }

        let folderUri;
        try {
          folderUri = await FileSystem.StorageAccessFramework.createDirectoryAsync(
            permissions.directoryUri,
            "annecreations"
          );
        } catch (err) {
          folderUri = permissions.directoryUri;
        }

        const fileUri = await FileSystem.StorageAccessFramework.createFileAsync(
          folderUri,
          safeFileName,
          "application/zip"
        );

        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        Alert.alert(
          "Download Complete",
          "File saved in the 'annecreations' folder."
        );
      }
    } catch (error) {
      console.error("Download error:", error);
      Alert.alert("Error", "Failed to download file. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={[buttonPrimary, { width: "60%", marginTop: 5, flexDirection: 'row', justifyContent: 'center' }]}
      onPress={handleDownload}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : showIcon ? (
        <Ionicons name="download-outline" size={24} color="#fff" />
      ) : (
        <Text style={buttonText}>Download</Text>
      )}
    </TouchableOpacity>
  );
};

DownloadButton.propTypes = {
  product_id: PropTypes.string.isRequired,
  option_id: PropTypes.string.isRequired,
  fileName: PropTypes.string,
  showIcon: PropTypes.bool,
};

DownloadButton.defaultProps = {
  showIcon: false,
};

export default DownloadButton;
