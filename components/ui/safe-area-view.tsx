import React, { ReactNode } from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import { useSafeArea } from '@/hooks/use-safe-area';

interface SafeAreaViewProps {
  children: ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  style?: ViewStyle;
}

/**
 * SafeAreaView component that handles safe area insets
 * Use this instead of regular View for screens that need safe area handling
 */
export function SafeAreaView({ children, edges = ['top', 'bottom'], style }: SafeAreaViewProps) {
  return (
    <RNSafeAreaView edges={edges} style={[styles.container, style]}>
      {children}
    </RNSafeAreaView>
  );
}

/**
 * Hook-based safe area padding component
 * Use this when you need custom padding calculations
 */
export function SafeAreaPadding({ 
  children, 
  top = true, 
  bottom = false,
  style 
}: { 
  children: ReactNode; 
  top?: boolean;
  bottom?: boolean;
  style?: ViewStyle;
}) {
  const { paddingTop, paddingBottom } = useSafeArea();
  
  return (
    <View 
      style={[
        style,
        top && { paddingTop },
        bottom && { paddingBottom },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

