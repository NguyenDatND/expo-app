import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Hook to get safe area insets with convenient defaults
 */
export function useSafeArea() {
  const insets = useSafeAreaInsets();

  return {
    top: insets.top,
    bottom: insets.bottom,
    left: insets.left,
    right: insets.right,
    // Convenience values
    paddingTop: Math.max(insets.top, 20), // Minimum 20 for older devices
    paddingBottom: Math.max(insets.bottom, 0),
    paddingHorizontal: Math.max(insets.left, insets.right, 0),
  };
}

