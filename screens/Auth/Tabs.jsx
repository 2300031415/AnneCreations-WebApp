import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Linking,
} from 'react-native';
import PropTypes from 'prop-types';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import LoginScreen from './Login';
import RegisterScreen from './Register';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
} from '../../styles/globals';
import { SCREEN_HEIGHT } from '../../styles/responsive';
import Logo from '../../components/Login_image'; // ✅ Import reusable Logo
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
const Tab = createMaterialTopTabNavigator();

// Custom tab bar
const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabButtons}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel ?? options.title ?? route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          if (!isFocused) {
            navigation.navigate(route.name);
          }
        };

        const isLeft = index === 0;
        const isRight = index === state.routes.length - 1;

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.8}
            style={[
              styles.tabButton,
              isLeft && styles.leftButton,
              isRight && styles.rightButton,
              isLeft && !isFocused && styles.leftButtonBorder,
              isRight && !isFocused && styles.rightButtonBorder,
              isFocused && styles.activeTab,
            ]}
          >
            <Text style={[styles.tabText, isFocused && styles.activeTabText]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const Tabs = () => {
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);
const openWhatsApp = () => {
    const url = 'whatsapp://send?phone=+919951916767&text=Hi Anne Creations 👋I can’t log in to my account.Please help.';
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Make sure WhatsApp is installed on your device');
    });
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      {/* ✅ Reusable Logo */}
      <Logo />
    <View style={styles.contactContainer}>
      <Text style={styles.contactText}>
        If any login issues, please contact us on
      </Text>
      <TouchableOpacity onPress={openWhatsApp} activeOpacity={0.7}>
        <Image
          source={require('../../assets/whatsapp.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
       
      <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />}>
        <Tab.Screen name="Login" component={LoginScreen} />
        <Tab.Screen name="Register" component={RegisterScreen} />
      </Tab.Navigator>
    </Animated.View>
  );
};

CustomTabBar.propTypes = {
  state: PropTypes.shape({
    index: PropTypes.number.isRequired,
    routes: PropTypes.arrayOf(
      PropTypes.shape({
        key: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  descriptors: PropTypes.object.isRequired,
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  tabButtons: {
    flexDirection: 'row',
    marginVertical: SPACING.md,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
    overflow: 'hidden',
  },
 contactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  contactText: {
    fontSize: 16,
    color: COLORS.secondary,
    textAlign: 'center',
    marginRight: 8,
  },
  image: {
    width: 35,
    height: 35,
  },
  tabButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftButton: {
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderBottomLeftRadius: BORDER_RADIUS.lg,
    borderRightWidth: 0,
  },
  rightButton: {
    borderTopRightRadius: BORDER_RADIUS.lg,
    borderBottomRightRadius: BORDER_RADIUS.lg,
    borderLeftWidth: 0,
  },
  rightButtonBorder: {
    borderLeftWidth: 1,
  },
  leftButtonBorder: {
    borderRightWidth: 1,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.secondary,
  },
});

export default Tabs;
