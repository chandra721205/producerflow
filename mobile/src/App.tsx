import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { RootNavigator } from './navigation/RootNavigator';
import { FlowProvider } from './state/FlowContext';
import { TokenAwardOverlay } from './components';

/**
 * Root application component.
 *
 * Phase 2B (navigation foundation only) replaced the previous inline
 * two-stub-screen stack with the real 34-route RootNavigator (see
 * navigation/RootNavigator.tsx). Screen content was still a placeholder.
 *
 * Phase 3B adds the shared architecture: `FlowProvider` wraps the navigator
 * so `form`/`wallet`/`activeNav`/`lang`/`role` state (source:
 * TRADIEProducerFlowPrototypeRefined.tsx's parent-component state, lines
 * 264-281) survives across the 34 separately-mounted screens and the
 * S31->S5 season loop. `TokenAwardOverlay` is mounted once here (source:
 * the global token-burst overlay, lines 2510-2519) so it renders above
 * every screen exactly as it does in source. Screen content is still a
 * placeholder — no individual screen is implemented in this phase.
 */
export default function App() {
  return (
    <FlowProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <RootNavigator />
        <TokenAwardOverlay />
      </NavigationContainer>
    </FlowProvider>
  );
}
