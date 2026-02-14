import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

import Header from '../../components/Header/Header';
import { COLORS, SPACING, FONT_SIZES } from '../../styles/globals';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../styles/responsive';
import Button from '../../components/Button';
import profileImg from '../../assets/images/profile.png';
import { useProfile } from '../../hooks/useProfile';
import { logout as performLogout } from '../../services/authHelpers';

// ✅ Menu items
const menuItems = [
  { id: '1', title: 'My Profile', icon: 'user', screen: 'MyProfile' },
  { id: '2', title: 'My Orders', icon: 'shopping-bag', screen: 'MyOrders' },
  { id: '3', title: 'Change Password', icon: 'eye-slash', screen: 'ChangePassword' },
  { id: '4', title: 'Help Center', icon: 'question-circle', screen: 'HelpCenter' },
  { id: '5', title: 'Contact Us', icon: 'envelope', screen: 'ContactUs' },
  { id: '6', title: 'WhatsApp', icon: 'whatsapp' }, // ✅ WhatsApp option
  { id: '10', title: 'My Wallet', icon: 'credit-card', screen: 'Wallet' },
  { id: '7', title: 'Info', icon: 'info-circle', screen: 'InfoScreen' },
];

const Profile = () => {
  const navigation = useNavigation();
  const { profile, isLoading } = useProfile();

  // ✅ Navigate to screen
  const handlePress = (screenName) => {
    navigation.navigate(screenName);
  };

  // ✅ Open WhatsApp chat
  const openWhatsApp = () => {
    const phoneNumber = '+919951916767';
    const message = 'Hello Annecreations👋,I need help with my order';
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Make sure WhatsApp is installed on your device.');
    });
  };

  // ✅ Logout handler
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: async () => {
            // performLogout handles everything: API, state, storage, navigation
            await performLogout();
          },
        },
      ],
      { cancelable: false }
    );
  };

  // ✅ Render each menu item
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={() => {
        if (item.title === 'WhatsApp') {
          openWhatsApp(); // ✅ Open WhatsApp
        } else if (item.screen) {
          handlePress(item.screen); // ✅ Navigate to screen
        } else {
          Alert.alert('Info', 'No screen assigned to this item.');
        }
      }}
    >
      <FontAwesome
        name={item.icon}
        size={20}
        color={COLORS.secondary} // ✅ WhatsApp green
        style={styles.icon}
      />
      <Text style={styles.menuText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <Header />
      <View style={styles.container}>
        {isLoading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <>
            {/* ✅ Profile Section */}
            <View style={styles.profileBox}>
              <Image
                source={profile?.image ? { uri: profile?.image } : profileImg}
                style={styles.profileIcon}
                resizeMode="cover"
              />
              <View style={styles.userData}>
                <Text style={styles.userName}>{profile?.lastName}</Text>
                <Text style={styles.userEmail}>{profile?.email}</Text>
              </View>
            </View>

            {/* ✅ Menu List */}
            <FlatList
              data={menuItems}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
            />

            {/* ✅ Logout Button */}
            <View style={styles.btnContainer}>
              <Button title="Logout" onPress={handleLogout} />
            </View>
          </>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SCREEN_HEIGHT * 0.3,
  },
  profileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  profileIcon: {
    width: SCREEN_WIDTH * 0.2,
    height: SCREEN_WIDTH * 0.2,
    borderRadius: SCREEN_WIDTH * 0.1,
    borderWidth: 4,
    borderColor: COLORS.primary,
  },
  userData: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  userEmail: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 1,
  },
  icon: {
    width: 30,
  },
  menuText: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.md,
    marginLeft: 10,
    fontWeight: '600',
  },
  btnContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
});

export default Profile;
