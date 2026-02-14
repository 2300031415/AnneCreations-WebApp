import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Text,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING } from '../../styles/globals';
import { useWalletStore } from '../../store/walletStore';
import { useAuthStore } from '../../store/authStore';
import LanguagePill from './LanguagePill';
import { useEffect } from 'react';

const Header = ({ showBack, onBackPress }) => {
  const navigation = useNavigation();
  const { balance, fetchWallet } = useWalletStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchWallet();
    }
  }, [isAuthenticated, fetchWallet]);

  const handleMenuPress = () => {
    if (showBack) {
      if (onBackPress) {
        onBackPress();
      } else {
        navigation.goBack();
      }
    } else if (navigation.openDrawer) {
      navigation.openDrawer();
    } else {
      navigation.navigate('Profile');
    }
  };

  const goToWallet = () => {
    navigation.navigate('Profile', { screen: 'Wallet' });
  };

  const goToNotifications = () => {
    // navigation.navigate('Notifications');
  };

  return (
    <View style={styles.headerContainer}>
      {/* Left Section: Interaction Button (Menu/Back) + Logo */}
      <View style={styles.leftSection}>
        <TouchableOpacity onPress={handleMenuPress} style={styles.iconButton}>
          <Ionicons
            name={showBack ? "arrow-back" : "menu-outline"}
            size={28}
            color={COLORS.secondary}
          />
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Right Section: Icons */}
      <View style={styles.rightIcons}>
        {/* Language Pill */}
        <LanguagePill />

        {/* Notification Icon */}
        <TouchableOpacity onPress={goToNotifications} style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={26} color={COLORS.secondary} />
        </TouchableOpacity>

        {/* Wallet Icon */}
        <TouchableOpacity onPress={goToWallet} style={styles.walletButton}>
          <Ionicons name="wallet-outline" size={26} color={COLORS.secondary} />
          {balance > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>₹</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    paddingTop: Platform.OS === 'android' ? 45 : 0,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  logoContainer: {
    paddingLeft: 2,
  },
  logo: {
    width: 140,
    height: 45,
  },
  iconButton: {
    padding: 6,
    borderRadius: 20,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  walletButton: {
    position: 'relative',
    padding: 6,
    borderRadius: 20,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#EAB308', // Gold/Primary color
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
  },
});

export default Header;
