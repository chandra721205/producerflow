import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlaceholderScreen } from './PlaceholderScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { SCREEN_ORDER } from './types';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * RootNavigator — the single navigation stack carrying the entire
 * 34-screen Figma flow (TRADIEProducerFlowPrototypeRefined.tsx).
 *
 * Architecture note: the Figma source drives the whole flow from ONE
 * `screen: number` state variable + a `screenMap` lookup — effectively a
 * single-container switch, not a multi-navigator app, and it has no
 * modal/sheet navigation (every transition is a full-screen replace via
 * `go(n)`). A single native-stack here is the closest structural
 * equivalent: one ordered set of routes, pushed/popped by screen-level
 * Next/Back/Skip actions exactly as the source's `go(n)` does. This
 * preserves the graph, including its two conditional-navigation cases
 * (Storage Decision -> Warehouse or Sell Method; Sell Method's
 * state-dependent back target) and its one loop-back (Reports -> Crop
 * Selection) — those are wired with real logic when each screen's
 * actual navigation calls are implemented (not in this phase).
 *
 * Screen content is a placeholder for 33 of the 34 routes. Phase 3B
 * resolved the DashboardScreen conflict (an orphaned, unrelated screen) by
 * implementing the real S4/Dashboard here — it is the only route below
 * that renders real content instead of PlaceholderScreen; S5-S34 remain
 * placeholders pending Phase 3C-3F.
 */
export function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Language" screenOptions={{ headerShown: false }}>
      {SCREEN_ORDER.map(({ number, route }) =>
        route === 'Dashboard' ? (
          <Stack.Screen key={route} name={route} component={DashboardScreen} />
        ) : (
          <Stack.Screen key={route} name={route}>
            {props => (
              <PlaceholderScreen
                navigation={props.navigation}
                screenNumber={number}
                routeName={route}
              />
            )}
          </Stack.Screen>
        )
      )}
    </Stack.Navigator>
  );
}
