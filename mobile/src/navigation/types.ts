/**
 * Navigation type foundation for the 34-screen ProducerFlow (TRADIE) flow.
 *
 * Authoritative source: src/app/components/TRADIEProducerFlowPrototypeRefined.tsx
 * `SCREENS` map (screen key -> screen number, lines ~33-43) and the `BNav`
 * component's `tabs` array (lines ~238-244) — verified directly against
 * the actual repo file during the Phase 1 audit (byte-identical diff).
 *
 * Every one of the 34 Figma screens has exactly one route below — none
 * omitted, none invented. Route names are PascalCase equivalents of the
 * SCREENS keys (e.g. `sellMethod` -> `SellMethod`); no screen was renamed,
 * merged, or split.
 */

export type RootStackParamList = {
  Language: undefined;
  Role: undefined;
  Welcome: undefined;
  Dashboard: undefined;
  CropSelection: undefined;
  FarmDetails: undefined;
  CropCalendar: undefined;
  ActivityLog: undefined;
  InputsPurchase: undefined;
  EquipmentRental: undefined;
  FinancialServices: undefined;
  ServicesBooking: undefined;
  MediaCapture: undefined;
  AIQuality: undefined;
  HarvestListing: undefined;
  LotTokenize: undefined;
  QRDocs: undefined;
  Sampling: undefined;
  StorageDecision: undefined;
  Warehouse: undefined;
  SellMethod: undefined;
  Marketplace: undefined;
  Negotiation: undefined;
  SaleConfirm: undefined;
  CommissionAgent: undefined;
  Transport: undefined;
  DeliveryTracking: undefined;
  BuyerAcceptance: undefined;
  Settlement: undefined;
  Ledger: undefined;
  Reports: undefined;
  Notifications: undefined;
  Profile: undefined;
  HelpSupport: undefined;
};

export type RootStackScreenName = keyof RootStackParamList;

/**
 * Ordered 1:1 mirror of the Figma source's `SCREENS` map. `number` is the
 * exact screen index used by the source's `screen` state / `screenMap`;
 * `route` is this RN port's Stack route name for that same screen.
 */
export const SCREEN_ORDER: { number: number; key: string; route: RootStackScreenName }[] = [
  { number: 1, key: 'language', route: 'Language' },
  { number: 2, key: 'role', route: 'Role' },
  { number: 3, key: 'welcome', route: 'Welcome' },
  { number: 4, key: 'dashboard', route: 'Dashboard' },
  { number: 5, key: 'crop', route: 'CropSelection' },
  { number: 6, key: 'farm', route: 'FarmDetails' },
  { number: 7, key: 'calendar', route: 'CropCalendar' },
  { number: 8, key: 'activity', route: 'ActivityLog' },
  { number: 9, key: 'inputs', route: 'InputsPurchase' },
  { number: 10, key: 'equipment', route: 'EquipmentRental' },
  { number: 11, key: 'financial', route: 'FinancialServices' },
  { number: 12, key: 'services', route: 'ServicesBooking' },
  { number: 13, key: 'media', route: 'MediaCapture' },
  { number: 14, key: 'aiQuality', route: 'AIQuality' },
  { number: 15, key: 'harvest', route: 'HarvestListing' },
  { number: 16, key: 'lot', route: 'LotTokenize' },
  { number: 17, key: 'qrDocs', route: 'QRDocs' },
  { number: 18, key: 'sampling', route: 'Sampling' },
  { number: 19, key: 'storage', route: 'StorageDecision' },
  { number: 20, key: 'warehouse', route: 'Warehouse' },
  { number: 21, key: 'sellMethod', route: 'SellMethod' },
  { number: 22, key: 'marketplace', route: 'Marketplace' },
  { number: 23, key: 'negotiate', route: 'Negotiation' },
  { number: 24, key: 'saleConfirm', route: 'SaleConfirm' },
  { number: 25, key: 'agent', route: 'CommissionAgent' },
  { number: 26, key: 'transport', route: 'Transport' },
  { number: 27, key: 'delivery', route: 'DeliveryTracking' },
  { number: 28, key: 'buyerAccept', route: 'BuyerAcceptance' },
  { number: 29, key: 'settlement', route: 'Settlement' },
  { number: 30, key: 'ledger', route: 'Ledger' },
  { number: 31, key: 'reports', route: 'Reports' },
  { number: 32, key: 'notifications', route: 'Notifications' },
  { number: 33, key: 'profile', route: 'Profile' },
  { number: 34, key: 'help', route: 'HelpSupport' },
];

export const SCREEN_ROUTE_BY_NUMBER: Record<number, RootStackScreenName> = Object.fromEntries(
  SCREEN_ORDER.map(s => [s.number, s.route])
) as Record<number, RootStackScreenName>;

export const TOTAL_SCREENS = SCREEN_ORDER.length; // 34 — matches T.TOTAL in the Figma source

/**
 * The Figma source's `BNav` bottom bar — the app's 5 primary tabs.
 * IMPORTANT: in the source this is NOT a persistent app-wide tab shell.
 * `<BNav />` is rendered inline only by 3 of the 34 screens
 * (Dashboard[4], Reports[31], Profile[33]), using the exact same
 * `nav(id, n) -> go(n)` mechanism as every other button in the app —
 * there is no navigator-level tab container in the source, and the bar
 * is absent from the other 31 screens.
 *
 * DECISION (Phase 2B, approved): Option 1 — no nested tab navigator, no
 * @react-navigation/bottom-tabs dependency. The 5 tabs below are exposed
 * as plain route/type data only; the destinations are ordinary routes on
 * this single RootNavigator. The future BNav visual component (a later,
 * separate shared-component-foundation phase) will call
 * `navigation.navigate(tab.screen)` directly against this same stack —
 * exactly mirroring the source's `nav(id, n) -> go(n)`, with the numeric
 * screen index replaced by a route name (the only substitution, since RN
 * addresses screens by route name rather than an integer `screen` state).
 */
export type BottomTabId = 'home' | 'crops' | 'trade' | 'wallet' | 'profile';

export interface BottomTabConfig {
  id: BottomTabId;
  label: string;
  screen: RootStackScreenName;
}

/** Direct port of the source's BNav `tabs` array (lines ~238-244). */
export const BOTTOM_TABS: BottomTabConfig[] = [
  { id: 'home', label: 'Home', screen: 'Dashboard' },
  { id: 'crops', label: 'Crops', screen: 'CropSelection' },
  { id: 'trade', label: 'Trade', screen: 'Marketplace' },
  { id: 'wallet', label: 'Wallet', screen: 'Ledger' },
  { id: 'profile', label: 'Profile', screen: 'Profile' },
];
