import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

// Navigate anywhere
export function navigate(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

// Get current route
export function getCurrentRoute() {
  if (!navigationRef.isReady()) return null;
  return navigationRef.getCurrentRoute();
}

// Reset navigation stack (use for logout)
export function resetToScreen(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name, params }],
    });
  }
}