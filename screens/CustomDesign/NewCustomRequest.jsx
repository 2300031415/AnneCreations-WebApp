import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    ActivityIndicator,
    Alert,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/globals';
import Header from '../../components/Header/Header';
import { useAuthStore } from '../../store/authStore';
import axios from 'axios';
import { API_URL } from '../../config/constants';

const NewCustomRequest = () => {
    const navigation = useNavigation();
    const { accessToken, isAuthenticated } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);

    const [formData, setFormData] = useState({
        size: '',
        format: '',
        fabric: '',
        placement: '',
        colors: '',
        description: '',
    });

    const handleInputChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const pickImage = async () => {
        if (selectedImages.length >= 5) {
            Alert.alert('Limit reached', 'You can only upload up to 5 images');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsMultipleSelection: true,
            quality: 1,
        });

        if (!result.canceled) {
            const newImages = result.assets.map(asset => asset.uri);
            setSelectedImages(prev => [...prev, ...newImages].slice(0, 5));
        }
    };

    const removeImage = (index) => {
        setSelectedImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (!isAuthenticated) {
            Alert.alert('Login Required', 'Please login to submit a request');
            navigation.navigate('Tabs');
            return;
        }

        if (selectedImages.length === 0) {
            Alert.alert('Required', 'Please upload at least one image');
            return;
        }

        if (!formData.description || !formData.size || !formData.format) {
            Alert.alert('Required', 'Please fill in description, size, and format');
            return;
        }

        setLoading(true);

        try {
            const combinedDescription = `
**Size:** ${formData.size}
**Format:** ${formData.format}
**Fabric:** ${formData.fabric}
**Placement:** ${formData.placement}

**Description:**
${formData.description}
      `.trim();

            const data = new FormData();
            data.append('description', combinedDescription);
            data.append('colors', formData.colors);

            selectedImages.forEach((uri, index) => {
                const filename = uri.split('/').pop();
                const match = /\.(\w+)$/.exec(filename);
                const type = match ? `image/${match[1]}` : `image`;
                data.append('images', { uri, name: filename, type });
            });

            await axios.post(`${API_URL}/api/design-requests`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            Alert.alert('Success', 'Your request has been submitted successfully!');
            navigation.navigate('Profile', { screen: 'MyOrders' });
        } catch (error) {
            console.error('Submission failed', error);
            Alert.alert('Error', error.response?.data?.message || 'Failed to submit request');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <Header showBack={true} />
            <ScrollView style={styles.container} contentContainerStyle={styles.content}>

                <Text style={styles.title}>Custom Design Request</Text>
                <Text style={styles.subtitle}>Upload reference images and tell us what you need.</Text>

                {/* Image Upload Area */}
                <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
                    <Ionicons name="cloud-upload-outline" size={40} color="#ccc" />
                    <Text style={styles.uploadTitle}>Click to upload images</Text>
                    <Text style={styles.uploadSubtitle}>Support JPG, PNG (Max 5 images)</Text>
                </TouchableOpacity>

                {/* Selected Images */}
                {selectedImages.length > 0 && (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagePreviewContainer}>
                        {selectedImages.map((uri, index) => (
                            <View key={index} style={styles.imageWrapper}>
                                <Image source={{ uri }} style={styles.previewImage} />
                                <TouchableOpacity style={styles.removeBtn} onPress={() => removeImage(index)}>
                                    <Ionicons name="close-circle" size={20} color="red" />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </ScrollView>
                )}

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Size (e.g. 4x4, 5x7 inch) *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter required size"
                        value={formData.size}
                        onChangeText={(v) => handleInputChange('size', v)}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Format (e.g. PES, DST, JEF) *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter preferred format"
                        value={formData.format}
                        onChangeText={(v) => handleInputChange('format', v)}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Fabric Type</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Cotton, Denim"
                        value={formData.fabric}
                        onChangeText={(v) => handleInputChange('fabric', v)}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Placement</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Left Chest, Cap"
                        value={formData.placement}
                        onChangeText={(v) => handleInputChange('placement', v)}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Preferred Colors</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Red, Black, Gold"
                        value={formData.colors}
                        onChangeText={(v) => handleInputChange('colors', v)}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Description & Requirements *</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Describe your design idea..."
                        multiline
                        numberOfLines={4}
                        value={formData.description}
                        onChangeText={(v) => handleInputChange('description', v)}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.submitBtn, loading && styles.disabledBtn]}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <>
                            <Ionicons name="send" size={20} color="#fff" />
                            <Text style={styles.submitText}>Submit Request</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
    },
    content: {
        padding: SPACING.lg,
        paddingBottom: 40,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backText: {
        marginLeft: 5,
        fontSize: 16,
        color: COLORS.secondary,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.secondary,
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
    },
    uploadBox: {
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: '#ccc',
        borderRadius: 12,
        padding: 30,
        alignItems: 'center',
        backgroundColor: '#fafafa',
        marginBottom: 20,
    },
    uploadTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginTop: 10,
    },
    uploadSubtitle: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    imagePreviewContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    imageWrapper: {
        position: 'relative',
        marginRight: 10,
    },
    previewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    removeBtn: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: 'white',
        borderRadius: 10,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: COLORS.text,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    submitBtn: {
        backgroundColor: COLORS.secondary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 10,
        gap: 10,
    },
    disabledBtn: {
        opacity: 0.7,
    },
    submitText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default NewCustomRequest;
