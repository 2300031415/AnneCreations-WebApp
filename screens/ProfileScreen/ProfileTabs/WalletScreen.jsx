import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useWalletStore } from '../../../store/walletStore';
import Header from '../../../components/Header/Header';
import Backbtn from '../../../components/Backbtn';
import { COLORS, SPACING, container, FONT_SIZES } from '../../../styles/globals';
import { useAuthStore } from '../../../store/authStore';
import { openRazorpayCheckout } from '../../../services/PaymentService';

const WalletScreen = () => {
    const navigation = useNavigation();
    const { balance, transactions, isLoading, fetchWallet, createAddMoneyOrder, verifyAddMoney } = useWalletStore();
    const { isAuthenticated, user } = useAuthStore();
    const [amount, setAmount] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            fetchWallet();
        }
    }, [isAuthenticated]);

    const handleAddMoney = async () => {
        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount greater than 0.');
            return;
        }

        try {
            setIsAdding(true);
            const orderData = await createAddMoneyOrder(numAmount);

            openRazorpayCheckout({
                orderId: orderData.id,
                amount: orderData.amount, // backend returns in paise usually
                key: "rzp_live_47g3aF5ACGAQPF", // Using the same live key found in CheckoutScreen
                name: "Annecreations",
                description: "Add Money to Wallet",
                prefill: {
                    name: `${user?.firstName || ''} ${user?.lastName || ''}`,
                    email: user?.email || '',
                    contact: user?.mobile || '',
                },
                onSuccess: async (data) => {
                    try {
                        const payload = {
                            razorpay_payment_id: data.razorpay_payment_id,
                            razorpay_order_id: data.razorpay_order_id,
                            razorpay_signature: data.razorpay_signature,
                        };
                        await verifyAddMoney(payload);
                        Alert.alert('Success', `₹${amount} added to your wallet!`);
                        setAmount('');
                        fetchWallet();
                    } catch (err) {
                        Alert.alert('Error', 'Payment verification failed.');
                    }
                },
                onFailure: (err) => {
                    console.error('Payment failed:', err);
                }
            });
        } catch (err) {
            Alert.alert('Error', err.message || 'Failed to initiate payment.');
        } finally {
            setIsAdding(false);
        }
    };

    const renderTransaction = ({ item }) => (
        <View style={styles.transactionItem}>
            <View style={styles.transactionInfo}>
                <Text style={styles.transactionType}>{item.type === 'credit' ? 'Added Money' : 'Paid for Order'}</Text>
                <Text style={styles.transactionDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            <Text style={[styles.transactionAmount, { color: item.type === 'credit' ? 'green' : 'red' }]}>
                {item.type === 'credit' ? '+' : '-'} ₹{item.amount}
            </Text>
        </View>
    );

    return (
        <>
            <Header showBack={true} onBackPress={() => navigation.navigate('Home', { screen: 'HomeMain' })} />
            <ScrollView contentContainerStyle={[container, { paddingBottom: 40 }]}>

                <View style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Current Balance</Text>
                    <Text style={styles.balanceAmount}>₹{balance}</Text>
                </View>

                {/* Add Money Section */}
                <View style={styles.addMoneySection}>
                    <Text style={styles.sectionTitle}>Add Money</Text>
                    <View style={styles.inputRow}>
                        <TextInput
                            style={styles.amountInput}
                            placeholder="Enter amount (₹)"
                            keyboardType="numeric"
                            value={amount}
                            onChangeText={setAmount}
                            placeholderTextColor="#999"
                        />
                        <TouchableOpacity
                            style={[styles.addButton, isAdding && styles.disabledButton]}
                            onPress={handleAddMoney}
                            disabled={isAdding}
                        >
                            {isAdding ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={styles.addButtonText}>Add</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.transactionsHeader}>
                    <Text style={styles.sectionTitle}>Transaction History</Text>
                    <TouchableOpacity onPress={() => fetchWallet()} disabled={isLoading}>
                        <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Refresh</Text>
                    </TouchableOpacity>
                </View>

                {isLoading && !isAdding ? (
                    <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
                ) : (
                    <View style={styles.transactionList}>
                        {transactions.length > 0 ? (
                            transactions.map((item) => (
                                <View key={item._id} style={styles.transactionItem}>
                                    <View style={styles.transactionInfo}>
                                        <Text style={styles.transactionType}>{item.type === 'credit' ? 'Added Money' : 'Paid for Order'}</Text>
                                        <Text style={styles.transactionDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                                    </View>
                                    <Text style={[styles.transactionAmount, { color: item.type === 'credit' ? 'green' : 'red' }]}>
                                        {item.type === 'credit' ? '+' : '-'} ₹{item.amount}
                                    </Text>
                                </View>
                            ))
                        ) : (
                            <Text style={styles.emptyText}>No transactions found</Text>
                        )}
                    </View>
                )}
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    balanceCard: {
        backgroundColor: COLORS.secondary,
        padding: 30,
        borderRadius: 15,
        alignItems: 'center',
        marginVertical: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    balanceLabel: {
        color: '#fff',
        fontSize: 18,
        opacity: 0.8,
    },
    balanceAmount: {
        color: COLORS.primary,
        fontSize: 36,
        fontWeight: 'bold',
        marginTop: 10,
    },
    addMoneySection: {
        marginBottom: 30,
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 15,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    amountInput: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 50,
        fontSize: 16,
        color: '#333',
    },
    addButton: {
        backgroundColor: COLORS.primary,
        height: 50,
        paddingHorizontal: 25,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.6,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    transactionsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    transactionList: {
        backgroundColor: '#fff',
    },
    transactionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    transactionInfo: {
        flex: 1,
    },
    transactionType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    transactionDate: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 4,
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        color: COLORS.gray,
        marginTop: 20,
    },
});

export default WalletScreen;
