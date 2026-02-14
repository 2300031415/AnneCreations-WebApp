import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tabScreens } from './TabConfig';
import { buildStack } from './StackBuilder';
import PropTypes from 'prop-types';
import { CommonActions } from '@react-navigation/native'; // 👈 import this
import { COLORS } from '../styles/globals';

const Tab = createBottomTabNavigator();

const getScreenOptions = (route, insets) => {
  const currentTab = tabScreens.find(tab => tab.name === route.name);
  const [iconOutline, iconFilled] = currentTab?.icon || [];

  return {
    headerShown: false,
    tabBarIcon: ({ focused, color, size }) => (
      <Ionicons
        name={focused ? iconFilled : iconOutline}
        size={size}
        color={color}
      />
    ),
    tabBarActiveTintColor: COLORS.primary, // #ccd88f
    tabBarInactiveTintColor: COLORS.secondary, // #311807
    tabBarStyle: {
      backgroundColor: COLORS.white,
      height: 70 + insets.bottom,
      paddingTop: 10,
      paddingBottom: insets.bottom,
      borderTopWidth: 1,
      borderTopColor: COLORS.border || '#eee',
      elevation: 8, // Shadow for Android
      shadowColor: '#000', // Shadow for iOS
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      marginBottom: 5,
      fontWeight: '600',
    },
  };
};

const TabScreens = ({ cartItemCount = 0 }) => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator screenOptions={({ route }) => getScreenOptions(route, insets)}>
      {tabScreens.map(({ name, stack }) => {
        let extraOptions = {};

        if (name === 'Cart') {
          extraOptions = {
            tabBarBadge: cartItemCount > 0 ? cartItemCount : null,
            tabBarBadgeStyle: {
              backgroundColor: COLORS.primary,
              color: '#fff',
              fontSize: 10,
              fontWeight: 'bold',
            },
          };
        }

        return (
          <Tab.Screen
            key={name}
            name={name}
            component={buildStack(stack)}
            options={extraOptions}
            // 👇 Add listener to reset stack on re-tap
            listeners={({ navigation, route }) => ({
              tabPress: e => {
                const state = navigation.getState();
                const tab = state.routes.find(r => r.name === route.name);

                // If the tab has a nested stack and user is not on its root screen
                if (tab?.state && tab.state.index > 0) {
                  e.preventDefault(); // Prevent default navigation

                  // Reset the stack to its root screen
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: route.name }],
                    })
                  );
                }
              },
            })}
          />
        );
      })}
    </Tab.Navigator>
  );
};

TabScreens.propTypes = {
  cartItemCount: PropTypes.number,
  wishlistItemCount: PropTypes.number,
};

export default TabScreens;
