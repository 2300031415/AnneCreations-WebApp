import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import PropTypes from 'prop-types';
import Header from '../Header/Header';
import CategoriesSection from '../categorySection/CategorySection';
import { Headtitle, COLORS, SPACING } from '../../styles/globals';
import { API_URL } from '../../config/constants';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import axios from 'axios';
import { encode } from 'base64-arraybuffer';

const CategoryHeader = ({ categoryName, productscount, id }) => {
  const [loadingCategoryId, setLoadingCategoryId] = useState(null);

  // Reset loading when category changes
  useEffect(() => {
    setLoadingCategoryId(null);
  }, [id]);

  const handleDownloadCategoryPdf = async (categoryId) => {
    if (loadingCategoryId === categoryId) return;
    setLoadingCategoryId(categoryId);

    try {
      const response = await axios.get(
        `${API_URL}/api/categories/${categoryId}/catalog/pdf`,
        {
          responseType: 'arraybuffer',
        }
      );

      if (!response.data) {
        Alert.alert('Error', 'No file received from server.');
        return;
      }

      const base64Data = encode(response.data);
      const safeFileName = categoryName.replace(/[^a-z0-9.-]/gi, '_') + '.pdf';
      const tempUri = FileSystem.documentDirectory + safeFileName;

      // Write file locally
      await FileSystem.writeAsStringAsync(tempUri, base64Data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Share / Save file
      if (Platform.OS === 'ios') {
        await Sharing.shareAsync(tempUri);
      } else if (Platform.OS === 'android') {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
        if (!permissions.granted) {
          Alert.alert(
            'Permission Denied',
            'Cannot save file without permission.'
          );
          return;
        }

        // Create folder or use existing one
        let folderUri;
        try {
          folderUri =
            await FileSystem.StorageAccessFramework.createDirectoryAsync(
              permissions.directoryUri,
              categoryName
            );
        } catch (err) {
          folderUri = permissions.directoryUri;
        }

        const fileUri =
          await FileSystem.StorageAccessFramework.createFileAsync(
            folderUri,
            safeFileName,
            'application/pdf'
          );

        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        Alert.alert(
          'Download Complete',
          `File saved in the '${categoryName}' folder.`
        );
      }
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Error', 'Failed to download file. Please try again later.');
    } finally {
      setLoadingCategoryId(null);
    }
  };

  return (
    <View style={styles.container}>
      {/* Main App Header */}
      <Header />

      {/* Top category section */}
      <CategoriesSection />

      {/* Category Name */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 20,
        }}
      >
        <Text style={[Headtitle, styles.categoryTitle,{ flexShrink: 1, flexWrap: 'wrap' }]}>{categoryName}</Text>

        <TouchableOpacity
          onPress={() => handleDownloadCategoryPdf(id)}
          disabled={loadingCategoryId === id}
        >
          {loadingCategoryId === id ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>
              Download PDF
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Product count */}
      {productscount !== undefined && (
        <Text style={styles.countText}>
          {productscount} {productscount === 1 ? 'product' : 'products'}
        </Text>
      )}
    </View>
  );
};

CategoryHeader.propTypes = {
  categoryName: PropTypes.string.isRequired,
  productscount: PropTypes.number,
  id: PropTypes.string.isRequired,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
  },
  categoryTitle: {
    paddingVertical: SPACING.sm,
  },
  countText: {
    paddingLeft: 20,
    fontSize: 14,
    color: COLORS.secondary,
  },
});

export default CategoryHeader;
