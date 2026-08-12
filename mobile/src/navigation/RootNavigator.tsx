import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlaceholderScreen } from './PlaceholderScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { LanguageScreen } from '../screens/LanguageScreen';
import { RoleScreen } from '../screens/RoleScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { CropSelectionScreen } from '../screens/CropSelectionScreen';
import { FarmDetailsScreen } from '../screens/FarmDetailsScreen';
import { CropCalendarScreen } from '../screens/CropCalendarScreen';
import { ActivityLogScreen } from '../screens/ActivityLogScreen';
import { InputsPurchaseScreen } from '../screens/InputsPurchaseScreen';
import { EquipmentRentalScreen } from '../screens/EquipmentRentalScreen';
import { SCREEN_ORDER } from './types';
import type { RootStackParamList, RootStackScreenName } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Phase 3C: routes with a real, implemented screen (S1-S10). Every other
// route falls back to PlaceholderScreen below, pending Phase 3D-3F. This
// lookup replaces Phase 3B's single-route ternary with a table that scales
// to more screens without growing a branch chain — still exactly one
// registration loop (SCREEN_ORDER.map below), one Stack.Screen per route.
const IMPLEMENTED_SCREENS: Partial<Record<RootStackScreenName, React.ComponentType>> = {
  Language: LanguageScreen,
  Role: RoleScreen,
  Welcome: WelcomeScreen,
  Dashboard: DashboardScreen,
  CropSelection: CropSelectionScreen,
  FarmDetails: FarmDetailsScreen,
  CropCalendar: CropCalendarScreen,
  ActivityLog: ActivityLogScreen,
  InputsPurchase: InputsPurchaseScreen,
  EquipmentRental: EquipmentRentalScreen,
};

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
 * Screen content: Phase 3B implemented S4/Dashboard (resolving the
 * orphaned DashboardScreen conflict). Phase 3C implements S1-S10
 * (Language/Role/Welcome/CropSelection/FarmDetails/CropCalendar/
 * ActivityLog/InputsPurchase/EquipmentRental — Dashboard already existed).
 * S11-S34 remain PlaceholderScreen pending Phase 3D-3F.
 */
export function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Language" screenOptions={{ headerShown: false }}>
      {SCREEN_ORDER.map(({ number, route }) => {
        const RealScreen = IMPLEMENTED_SCREENS[route];
        if (RealScreen) {
          return <Stack.Screen key={route} name={route} component={RealScreen} />;
        }
        return (
          <Stack.Screen key={route} name={route}>
            {props => (
              <PlaceholderScreen
                navigation={props.navigation}
                screenNumber={number}
                routeName={route}
              />
            )}
          </Stack.Screen>
        );
      })}
    </Stack.Navigator>
  );
}
