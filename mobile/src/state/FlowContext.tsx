import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

/**
 * Shared producer-flow state, ported from the single parent component's
 * `useState` calls in TRADIEProducerFlowPrototypeRefined.tsx (lines 264-281,
 * 302-308). In source, every screen is an inner function closing over this
 * same state; React Navigation mounts each screen as a separate component,
 * so this Context replaces that closure to keep state shared across the
 * 34-screen flow and across the S31->S5 season loop.
 *
 * `screen`/`go()`/`nav()` are intentionally NOT part of this Context —
 * navigation itself is owned by React Navigation (RootNavigator), not by
 * this state layer.
 */

export interface CommodityItem {
  category: string;
  commodity: string;
  variety: string;
  fullName: string;
  key: string;
}

export interface FlowFormState {
  commodity: CommodityItem | null;
  acres: string;
  soil: string;
  water: string;
  surveyNo: string;
  activities: unknown[];
  inputs: unknown[];
  services: unknown[];
  mediaUploaded: boolean;
  qualityScore: number;
  quantity: string;
  harvestDate: string;
  grade: string;
  // Source writes this via upd('packaging', ...) on S15 without declaring it
  // in the initial form object (schema drift) — declared upfront here.
  packaging: string;
  lot: string;
  nft: string;
  samplingDone: boolean;
  storageDecision: string;
  sellMethod: string;
  buyer: string;
  saleAmount: number;
  agentName: string;
  transport: unknown | null;
  paymentDone: boolean;
  calendarEvents: unknown[];
  equipment: unknown[];
  financialApp: string;
}

const INITIAL_FORM: FlowFormState = {
  commodity: null,
  acres: '',
  soil: '',
  water: '',
  surveyNo: '',
  activities: [],
  inputs: [],
  services: [],
  mediaUploaded: false,
  qualityScore: 0,
  quantity: '',
  harvestDate: '',
  grade: 'A',
  packaging: '',
  lot: '',
  nft: '',
  samplingDone: false,
  storageDecision: '',
  sellMethod: '',
  buyer: '',
  saleAmount: 0,
  agentName: '',
  transport: null,
  paymentDone: false,
  calendarEvents: [],
  equipment: [],
  financialApp: '',
};

export interface WalletTx {
  id: string;
  type: 'earned' | 'spent';
  amount: number;
  reason: string;
  screen: string;
}

export interface WalletState {
  balance: number;
  transactions: WalletTx[];
}

const INITIAL_WALLET: WalletState = { balance: 0, transactions: [] };

export type BottomTabId = 'home' | 'crops' | 'trade' | 'wallet' | 'profile';

interface FlowContextValue {
  form: FlowFormState;
  /** Direct port of source's `upd(k, v) => setForm(p => ({...p, [k]: v}))` (line 308). */
  upd: <K extends keyof FlowFormState>(key: K, value: FlowFormState[K]) => void;
  setForm: React.Dispatch<React.SetStateAction<FlowFormState>>;

  wallet: WalletState;
  /** Direct port of source's `addToks` (lines 283-288): records a tx, bumps balance, triggers the award overlay for 1800ms. */
  addToks: (amount: number, reason: string, screen: string) => void;

  activeNav: BottomTabId;
  setActiveNav: React.Dispatch<React.SetStateAction<BottomTabId>>;

  lang: string;
  setLang: React.Dispatch<React.SetStateAction<string>>;

  role: string;
  setRole: React.Dispatch<React.SetStateAction<string>>;

  /** Drives the global TokenAwardOverlay (source: `showTokAnim`, lines 269, 286-287). */
  showTokAnim: boolean;

  /** Port of source's `screenToksRef` (line 270) — guards one-time per-screen-number auto-awards (e.g. S3/S4 entry bonuses). */
  screenToksRef: React.MutableRefObject<Set<number>>;
}

const FlowContext = createContext<FlowContextValue | undefined>(undefined);

export function FlowProvider({ children }: { children: React.ReactNode }) {
  const [form, setForm] = useState<FlowFormState>(INITIAL_FORM);
  const [wallet, setWallet] = useState<WalletState>(INITIAL_WALLET);
  const [activeNav, setActiveNav] = useState<BottomTabId>('home');
  const [lang, setLang] = useState('EN');
  const [role, setRole] = useState('');
  const [showTokAnim, setShowTokAnim] = useState(false);
  const screenToksRef = useRef<Set<number>>(new Set());

  const upd = useCallback(<K extends keyof FlowFormState>(key: K, value: FlowFormState[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  }, []);

  const addToks = useCallback((amount: number, reason: string, screen: string) => {
    const tx: WalletTx = { id: Date.now().toString(), type: 'earned', amount, reason, screen };
    setWallet(prev => ({
      ...prev,
      balance: prev.balance + amount,
      transactions: [tx, ...prev.transactions],
    }));
    setShowTokAnim(true);
    setTimeout(() => setShowTokAnim(false), 1800);
  }, []);

  const value = useMemo<FlowContextValue>(
    () => ({
      form,
      upd,
      setForm,
      wallet,
      addToks,
      activeNav,
      setActiveNav,
      lang,
      setLang,
      role,
      setRole,
      showTokAnim,
      screenToksRef,
    }),
    [form, upd, wallet, addToks, activeNav, lang, role, showTokAnim]
  );

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}

export function useFlow(): FlowContextValue {
  const ctx = useContext(FlowContext);
  if (!ctx) {
    throw new Error('useFlow must be used within a FlowProvider');
  }
  return ctx;
}
