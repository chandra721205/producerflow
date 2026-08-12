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
import { FinancialServicesScreen } from '../screens/FinancialServicesScreen';
import { ServicesBookingScreen } from '../screens/ServicesBookingScreen';
import { MediaCaptureScreen } from '../screens/MediaCaptureScreen';
import { AIQualityScreen } from '../screens/AIQualityScreen';
import { HarvestListingScreen } from '../screens/HarvestListingScreen';
import { LotTokenizeScreen } from '../screens/LotTokenizeScreen';
import { QRDocsScreen } from '../screens/QRDocsScreen';
import { SamplingScreen } from '../screens/SamplingScreen';
import { StorageDecisionScreen } from '../screens/StorageDecisionScreen';
import { WarehouseScreen } from '../screens/WarehouseScreen';
import { SellMethodScreen } from '../screens/SellMethodScreen';
import { MarketplaceScreen } from '../screens/MarketplaceScreen';
import { NegotiationScreen } from '../screens/NegotiationScreen';
import { SaleConfirmScreen } from '../screens/SaleConfirmScreen';
import { CommissionAgentScreen } from '../screens/CommissionAgentScreen';
import { TransportScreen } from '../screens/TransportScreen';
import { DeliveryTrackingScreen } from '../screens/DeliveryTrackingScreen';
import { BuyerAcceptanceScreen } from '../screens/BuyerAcceptanceScreen';
import { SettlementScreen } from '../screens/SettlementScreen';
import { LedgerScreen } from '../screens/LedgerScreen';
import { ReportsScreen } from '../screens/ReportsScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { HelpSupportScreen } from '../screens/HelpSupportScreen';
import { SCREEN_ORDER } from './types';
import type { RootStackParamList, RootStackScreenName } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Phase 3E: routes with a real, implemented screen (S1-S34 — every screen
// in the flow). This lookup replaces Phase 3B's single-route ternary with
// a table that scales to more screens without growing a branch chain —
// still exactly one registration loop (SCREEN_ORDER.map below), one
// Stack.Screen per route. PlaceholderScreen below is now unreachable for
// any route in SCREEN_ORDER but is left in place as the fallback for the
// (currently impossible) case of a route missing from this table.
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
  FinancialServices: FinancialServicesScreen,
  ServicesBooking: ServicesBookingScreen,
  MediaCapture: MediaCaptureScreen,
  AIQuality: AIQualityScreen,
  HarvestListing: HarvestListingScreen,
  LotTokenize: LotTokenizeScreen,
  QRDocs: QRDocsScreen,
  Sampling: SamplingScreen,
  StorageDecision: StorageDecisionScreen,
  Warehouse: WarehouseScreen,
  SellMethod: SellMethodScreen,
  Marketplace: MarketplaceScreen,
  Negotiation: NegotiationScreen,
  SaleConfirm: SaleConfirmScreen,
  CommissionAgent: CommissionAgentScreen,
  Transport: TransportScreen,
  DeliveryTracking: DeliveryTrackingScreen,
  BuyerAcceptance: BuyerAcceptanceScreen,
  Settlement: SettlementScreen,
  Ledger: LedgerScreen,
  Reports: ReportsScreen,
  Notifications: NotificationsScreen,
  Profile: ProfileScreen,
  HelpSupport: HelpSupportScreen,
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
 * preserves the graph, including both conditional-navigation cases
 * (Storage Decision -> Warehouse or Sell Method, wired in Phase 3D's
 * StorageDecisionScreen; Sell Method's state-dependent back target,
 * wired in Phase 3E's SellMethodScreen) and its one loop-back (Reports
 * -> Crop Selection, wired in Phase 3E's ReportsScreen — React
 * Navigation resolves `navigate('CropSelection')` by popping to the
 * existing stack instance rather than pushing a duplicate, the native
 * equivalent of source's `screen` state reset).
 *
 * Screen content: Phase 3B implemented S4/Dashboard (resolving the
 * orphaned DashboardScreen conflict). Phase 3C implements S1-S10
 * (Language/Role/Welcome/CropSelection/FarmDetails/CropCalendar/
 * ActivityLog/InputsPurchase/EquipmentRental — Dashboard already existed).
 * Phase 3D implements S11-S20 (FinancialServices/ServicesBooking/
 * MediaCapture/AIQuality/HarvestListing/LotTokenize/QRDocs/Sampling/
 * StorageDecision/Warehouse). Phase 3E implements S21-S34 (SellMethod/
 * Marketplace/Negotiation/SaleConfirm/CommissionAgent/Transport/
 * DeliveryTracking/BuyerAcceptance/Settlement/Ledger/Reports/
 * Notifications/Profile/HelpSupport) — every one of the 34 screens now
 * has a real implementation; PlaceholderScreen is unused in practice.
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
