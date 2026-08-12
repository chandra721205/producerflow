import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { RootNavigator } from './navigation/RootNavigator';

/**
 * Root application component.
 *
 * Phase 2B (navigation foundation only): replaces the previous inline
 * two-stub-screen stack (`WelcomeScreen`/`DashboardScreen`, both
 * `return null`, defined directly in this file) with the real 34-route
 * RootNavigator (see navigation/RootNavigator.tsx). Screen content is
 * still a placeholder — only the navigation graph is being established
 * in this phase. No state management or shared UI components are wired
 * here yet (explicitly out of scope for Phase 2B); those are added in a
 * later phase without needing to touch this file's navigation wiring.
 */
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <RootNavigator />
    </NavigationContainer>
  );
}
