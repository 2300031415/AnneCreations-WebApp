import React, { useEffect, useState, Suspense } from 'react';
import { StatusBar, View, ActivityIndicator, Text, Button } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Application from 'expo-application';
import * as Linking from 'expo-linking'; // ✅ use Expo Linking for all URL handling
import Constants from 'expo-constants';

import { navigationRef, getCurrentRoute } from './services/NavigationService';
import { useReferralStore } from './store/referralStore';
import { useTrackingStore } from './store/trackingStore';
import VerifyEmail from './screens/Auth/ResetPassword/VerifyEmail';
import { API_URL } from './config/constants';

// --- Lazy-loaded screens ---
import Starter from './screens/Start/starter';
import Email from './screens/Auth/ResetPassword/emall';
import ResetPsswd from './screens/Auth/ResetPassword/Resetpswd';
import Layout from './layout/layout';
import LoginTabs from './screens/Auth/Tabs';
import RegisterSuccess from './screens/Auth/ResetPassword/Register';
import NewCustomRequest from './screens/CustomDesign/NewCustomRequest';
import './services/i18n';

// --- Stack setup ---
const Stack = createNativeStackNavigator();

// --- Custom theme ---
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#ffffff',
  },
};

// --- Linking config ---
const linking = {
  prefixes: [
    Linking.createURL('/'), // ✅ automatically use your app’s scheme
    'https://annecreationshb.com/',
    'https://annecreation.reesanit.com/',
    "annecreations.com//"
  ],
  config: {
    screens: {
      Starter: 'starter',
      Home: {
        path: '',
        parse: { ref: (ref) => `${ref}` },
      },
      Tabs: 'tabs',
      Email: 'email',
      VerifyEmail: {
        path: 'verify-email',
        parse: {
          token: (token) => `${token}`,
          email: (email) => decodeURIComponent(email),
        },
      },
      ResetPsswd: { path: 'reset-password', parse: { token: (token) => `${token}` } },
      Layout: 'Layout',
    },
  },
};

// --- Loading screen ---
const LoadingScreen = ({ message = 'Loading...' }) => (
  <View style={{ flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" color="#FFB729" />
    <Text style={{ marginTop: 10, color: '#333' }}>{message}</Text>
  </View>
);

export default function App() {
  const [initialUrlHandled, setInitialUrlHandled] = useState(false);
  const [checkingUpdate, setCheckingUpdate] = useState(true);
  const [mustUpdate, setMustUpdate] = useState(false);

  const setReferral = useReferralStore((state) => state.setReferral);
  const setCurrentScreen = useTrackingStore((state) => state.setCurrentScreen);

  useEffect(() => {
    handleInitialURL();
    checkForAppUpdate();

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleReferralFromUrl(url);
    });

    return () => subscription.remove();
  }, []);

  // --- Handle initial referral URL ---
  const handleInitialURL = async () => {
    try {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) handleReferralFromUrl(initialUrl);
    } catch (error) {
      console.warn('Error getting initial URL:', error);
    } finally {
      setInitialUrlHandled(true);
    }
  };

  // --- Parse and store referral code ---
  const handleReferralFromUrl = (url) => {
    try {
      const parsed = Linking.parse(url); // ✅ from expo-linking
      const referralCode = parsed.queryParams?.ref;
      if (referralCode) {
        console.log('🔗 Referral code detected:', referralCode);
        setReferral(referralCode);

        if (navigationRef.isReady()) {
          navigationRef.navigate('Tabs', {
            screen: 'Home',
            params: { screen: 'HomeMain', params: { referral: referralCode } },
          });
        }
      }
    } catch (error) {
      console.error('Error parsing referral URL:', error);
    }
  };

  // --- Check for app updates ---
  const checkForAppUpdate = async () => {
    try {
      // Create a timeout using AbortController as standard fetch doesn't support 'timeout' option
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch(`${API_URL}/app-version.json`, {
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        console.log('Version check endpoint not available or returned error');
        return;
      }

      const data = await response.json();

      // Get the version from app.json/manifest
      const currentVersion = Constants.expoConfig?.version || Application.nativeApplicationVersion;

      // Log the versions but DO NOT force update during development/debugging
      console.log('App version check:', { currentVersion, latestVersion: data.latestVersion });

      // FORCE FALSE for now to unblock development
      setMustUpdate(false);
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log('Version check timed out');
      } else {
        console.log('Error checking update (non-blocking):', error.message);
      }
    } finally {
      setCheckingUpdate(false);
    }
  };

  // --- Display update or loading screens ---
  if (checkingUpdate || !initialUrlHandled) {
    return <LoadingScreen message="Checking for updates..." />;
  }

  if (mustUpdate) {
    return (
      <View style={{ flex: 1, backgroundColor: "#ffffff", justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20, color: '#333' }}>
          A new version of this app is available. Please update to continue.
        </Text>
        <Button
          title="Update Now"
          onPress={() =>
            Linking.openURL(
              'https://play.google.com/store/apps/details?id=com.embroidery.annecreations'
            )
          }
          color="#FFB729"
        />
      </View>
    );
  }

  // --- Normal app flow ---
  return (
    <SafeAreaProvider>
      <NavigationContainer
        theme={MyTheme}
        linking={linking}
        ref={navigationRef}
        onStateChange={() => {
          const currentRoute = getCurrentRoute();
          if (currentRoute) {
            setCurrentScreen(currentRoute.name);
          }
        }}
        fallback={<LoadingScreen />}
      >
        <StatusBar hidden />
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#FFB729' },
          }}
        >
          <Stack.Screen name="Starter" component={Starter} />
          <Stack.Screen name="Tabs" component={LoginTabs} />
          <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
          <Stack.Screen name="Email" component={Email} />
          <Stack.Screen name="RegisterSuccess" component={RegisterSuccess} />
          <Stack.Screen name="ResetPsswd" component={ResetPsswd} />
          <Stack.Screen name="Layout" component={Layout} />
          <Stack.Screen name="NewCustomRequest" component={NewCustomRequest} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
