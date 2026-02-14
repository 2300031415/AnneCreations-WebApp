import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../styles/globals';
import i18n from '../../services/i18n';

const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'te', label: 'తెలుగు', short: 'TE' },
    { code: 'hi', label: 'हिंदी', short: 'HI' },
];

const LanguagePill = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [currentLang, setCurrentLang] = useState(languages.find(l => l.code === i18n.language) || languages[0]);

    // Load language from storage on mount
    useEffect(() => {
        const loadLanguage = async () => {
            try {
                const savedCode = await AsyncStorage.getItem('user_language');
                if (savedCode) {
                    const lang = languages.find(l => l.code === savedCode);
                    if (lang) setCurrentLang(lang);
                }
            } catch (e) {
                console.error('Failed to load language:', e);
            }
        };
        loadLanguage();
    }, []);

    // Sync state with global i18n language
    useEffect(() => {
        const handleLangChange = (lng) => {
            const lang = languages.find(l => l.code === lng);
            if (lang) setCurrentLang(lang);
        };
        i18n.on('languageChanged', handleLangChange);
        return () => i18n.off('languageChanged', handleLangChange);
    }, []);

    const selectLanguage = async (lang) => {
        try {
            await i18n.changeLanguage(lang.code);
            await AsyncStorage.setItem('user_language', lang.code);
            setModalVisible(false);
        } catch (e) {
            console.error('Failed to change language:', e);
        }
    };

    return (
        <View>
            <TouchableOpacity
                style={styles.pill}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.pillText}>{currentLang.short}</Text>
            </TouchableOpacity>

            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select Language</Text>
                        <FlatList
                            data={languages}
                            keyExtractor={(item) => item.code}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.langItem,
                                        currentLang.code === item.code && styles.activeLangItem
                                    ]}
                                    onPress={() => selectLanguage(item)}
                                >
                                    <Text style={[
                                        styles.langText,
                                        currentLang.code === item.code && styles.activeLangText
                                    ]}>
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    pill: {
        backgroundColor: 'rgba(49, 24, 7, 0.08)',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 50,
        borderWidth: 1.5,
        borderColor: 'rgba(49, 24, 7, 0.15)',
        minWidth: 55, // Increased size
        alignItems: 'center',
        justifyContent: 'center',
    },
    pillText: {
        fontSize: 14, // Increased font size
        fontWeight: 'bold',
        color: COLORS.secondary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: COLORS.secondary,
        textAlign: 'center',
    },
    langItem: {
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 8,
        marginBottom: 5,
    },
    activeLangItem: {
        backgroundColor: 'rgba(49, 24, 7, 0.05)',
    },
    langText: {
        fontSize: 16,
        color: COLORS.secondary,
    },
    activeLangText: {
        fontWeight: 'bold',
    }
});

export default LanguagePill;
