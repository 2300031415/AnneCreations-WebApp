import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import Header from '../../../components/Header/Header';
import { COLORS, SPACING } from "../../../styles/globals";
import { Ionicons } from '@expo/vector-icons';

const InfoScreen = () => {
    const list = [
        {
            id: 1,
            name: "Terms and Conditions",
            link: "https://annecreationshb.com/terms_conditions",
            icon: 'document-text-outline',
        },
        {
            id: 2,
            name: "Privacy Policy",
            link: "https://annecreationshb.com/privacypolicy",
            icon: 'shield-checkmark-outline',
        },
        {
            id: 3,
            name: "Delivery Info",
            link: "https://annecreationshb.com/DeliveryInfo",
            icon: 'bicycle-outline',
        },
        {
            id: 4,
            name: "Return and Policy",
            link: "https://annecreationshb.com/return",
            icon: 'refresh-outline',
        }
    ];

    const openLink = (url) => {
        if (url.startsWith('https')) {
            Linking.openURL(url);
        } else {
            alert(url);
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => openLink(item.link)}>
            <Ionicons name={item.icon} size={24} color={COLORS.primary} style={styles.icon} />
            <Text style={styles.text}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1 }}>
            {/* Header Component */}
            <Header title="Information" />

            <View style={styles.container}>
                <FlatList
                    data={list}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingTop: SPACING.md }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        paddingHorizontal: SPACING.lg,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    icon: {
        marginRight: SPACING.md,
    },
    text: {
        fontSize: 16,
        color: COLORS.secondary,
        fontWeight: "bold",
    },
});

export default InfoScreen;
