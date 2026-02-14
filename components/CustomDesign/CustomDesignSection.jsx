import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/globals';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const CustomDesignSection = () => {
    const navigation = useNavigation();
    const { t } = useTranslation();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>{t('custom_design.title')}</Text>

            <View style={styles.grid}>
                {/* New Request Card */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('NewCustomRequest')}
                >
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(49, 24, 7, 0.05)' }]}>
                        <Ionicons name="brush-outline" size={40} color={COLORS.secondary} />
                    </View>
                    <Text style={styles.cardTitle}>{t('custom_design.new_request')}</Text>
                    <Text style={styles.cardDescription}>
                        {t('custom_design.new_request_desc')}
                    </Text>
                </TouchableOpacity>

                {/* Previous Requests Card */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Profile', { screen: 'MyOrders' })} // Status checking
                >
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(49, 24, 7, 0.05)' }]}>
                        <Ionicons name="time-outline" size={40} color={COLORS.secondary} />
                    </View>
                    <Text style={styles.cardTitle}>{t('custom_design.check_requests')}</Text>
                    <Text style={styles.cardDescription}>
                        {t('custom_design.check_requests_desc')}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SPACING.md,
        backgroundColor: COLORS.background,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        color: COLORS.secondary,
        marginBottom: SPACING.xl,
        marginTop: SPACING.md,
    },
    grid: {
        gap: 20,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: '#ffffff',
        padding: 24,
        borderRadius: 20,
        alignItems: 'center',
        textAlign: 'center',
        borderWidth: 1.5,
        borderColor: '#f0f0f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 10,
        textAlign: 'center',
    },
    cardDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        textAlign: 'center',
    },
});

export default CustomDesignSection;
