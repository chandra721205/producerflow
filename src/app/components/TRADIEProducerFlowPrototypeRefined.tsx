import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Mic, Home, Truck,
  DollarSign, ShoppingCart, Bell, ChevronRight,
  Camera, Upload, Check, X, QrCode, TrendingUp,
  Coins, Award, Star, Leaf, Sprout, Package,
  Users, CheckCircle, Zap, Sparkles,
  Search, Lock, TrendingDown,
  RefreshCw, Send, MessageCircle, Plus,
  Download, Share2, ArrowRight, CreditCard,
  Activity, Layers, Settings,
  ThumbsUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// ─── DESIGN TOKENS ────────────────────────────────────────
const T = {
  gold: '#F4D03F', goldDark: '#F39C12', blue: '#003E6D', blueLight: '#0066B3',
  green: '#27AE60', red: '#E74C3C', purple: '#8B5CF6', white: '#FFFFFF',
  grayDark: '#4A4A4A', grayMid: '#9CA3AF', grayLight: '#E5E7EB', grayBg: '#F5F5F5',
  gradientBg: 'linear-gradient(to bottom, #F7FAFC, #D9F2FF)',
  gradientGold: 'linear-gradient(135deg, #F4D03F 0%, #F39C12 100%)',
  gradientBlue: 'linear-gradient(135deg, #003E6D 0%, #0066B3 100%)',
  gradientGreen: 'linear-gradient(135deg, #27AE60 0%, #2ECC71 100%)',
  shadow: { sm: '0 2px 8px rgba(0,0,0,0.06)', md: '0 4px 16px rgba(0,0,0,0.10)', lg: '0 8px 32px rgba(0,0,0,0.14)' },
  heading: 'Playfair Display, Georgia, serif',
  TOTAL_SCREENS: 26,
};

// ─── LANGUAGES ────────────────────────────────────────────
const LANGUAGES = {
  EN: { name: 'English', flag: '🇬🇧', nativeName: 'English' },
  HI: { name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' },
  TE: { name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  TM: { name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
  KN: { name: 'Kannada', flag: '🇮🇳', nativeName: 'ಕನ್ನಡ' },
  BN: { name: 'Bengali', flag: '🇮🇳', nativeName: 'বাংলা' },
  MR: { name: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
};

// ─── COMMODITIES (abbreviated for render performance) ──────
const COMMODITY_LIST = [
  { category: 'Cereals', commodity: 'Wheat', variety: 'HD2967' },
  { category: 'Cereals', commodity: 'Rice', variety: 'Basmati 1121' },
  { category: 'Cereals', commodity: 'Maize', variety: 'HQPM1' },
  { category: 'Cereals', commodity: 'Sorghum', variety: 'CSV 15' },
  { category: 'Pulses', commodity: 'Arhar', variety: 'Pusa 992' },
  { category: 'Pulses', commodity: 'Moong', variety: 'SML 668' },
  { category: 'Pulses', commodity: 'Chana', variety: 'JG 11' },
  { category: 'Pulses', commodity: 'Urad', variety: 'Type 9' },
  { category: 'Oilseeds', commodity: 'Mustard', variety: 'Pusa Bold' },
  { category: 'Oilseeds', commodity: 'Groundnut', variety: 'JL 24' },
  { category: 'Oilseeds', commodity: 'Soybean', variety: 'JS 335' },
  { category: 'Spices', commodity: 'Turmeric', variety: 'Erode Local' },
  { category: 'Spices', commodity: 'Chilli', variety: 'Teja' },
  { category: 'Spices', commodity: 'Coriander', variety: 'RCr 41' },
  { category: 'Fruits', commodity: 'Mango', variety: 'Alphonso' },
  { category: 'Fruits', commodity: 'Banana', variety: 'Grand Naine' },
  { category: 'Vegetables', commodity: 'Potato', variety: 'Kufri Jyoti' },
  { category: 'Vegetables', commodity: 'Onion', variety: 'Bhima Kiran' },
  { category: 'Vegetables', commodity: 'Tomato', variety: 'Arka Rakshak' },
  { category: 'Mushrooms', commodity: 'Oyster', variety: 'Grey Oyster' },
].map(c => ({ ...c, fullName: `${c.commodity} - ${c.variety}`, searchText: `${c.category} ${c.commodity} ${c.variety}`.toLowerCase() }));

const getAIPrice = (name: string) => {
  const h = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return `₹${((h % 6800) + 1200).toLocaleString('en-IN')}/qtl`;
};

// ─── ACTIVITY TYPES ────────────────────────────────────────
const ACTIVITY_TYPES = [
  { id: 'sowing', label: 'Sowing', icon: '🌱', color: T.green },
  { id: 'transplanting', label: 'Transplanting', icon: '🌿', color: '#16A085' },
  { id: 'irrigation', label: 'Irrigation', icon: '💧', color: T.blueLight },
  { id: 'fertilizer', label: 'Fertilizer', icon: '🧪', color: '#8E44AD' },
  { id: 'organic', label: 'Organic Inputs', icon: '🍃', color: '#27AE60' },
  { id: 'pesticide', label: 'Pesticide Spray', icon: '🐛', color: '#E74C3C' },
  { id: 'micronutrient', label: 'Micronutrients', icon: '⚗️', color: '#F39C12' },
  { id: 'growth', label: 'Growth Regulators', icon: '📈', color: '#2980B9' },
  { id: 'harvest', label: 'Harvest', icon: '🌾', color: T.goldDark },
  { id: 'sorting', label: 'Sorting & Grading', icon: '📦', color: '#7F8C8D' },
  { id: 'packing', label: 'Packing', icon: '📫', color: '#95A5A6' },
  { id: 'storage', label: 'Storage', icon: '🏭', color: T.blue },
  { id: 'transport', label: 'Transport', icon: '🚛', color: '#E67E22' },
  { id: 'quality', label: 'Quality Check', icon: '✅', color: T.green },
  { id: 'custom', label: 'Custom Activity', icon: '➕', color: '#BDC3C7' },
];

// ─── INPUT CATEGORIES ──────────────────────────────────────
const INPUT_CATEGORIES = [
  { id: 'seeds', label: 'Seeds', icon: '🌱', items: ['Hybrid Seeds', 'Open-Pollinated', 'Certified Seeds', 'GM Seeds'] },
  { id: 'seedlings', label: 'Seedlings', icon: '🌿', items: ['Vegetable Seedlings', 'Fruit Saplings', 'Rootstock'] },
  { id: 'fertilizers', label: 'Fertilizers', icon: '🧪', items: ['Urea', 'DAP', 'MOP', 'NPK Complex', 'SSP'] },
  { id: 'organic', label: 'Organic Fertilizers', icon: '🍃', items: ['Vermicompost', 'FYM', 'Neem Cake', 'Bone Meal'] },
  { id: 'bio', label: 'Bio Fertilizers', icon: '🦠', items: ['Rhizobium', 'PSB', 'KSB', 'Azospirillum'] },
  { id: 'pesticides', label: 'Pesticides', icon: '🐛', items: ['Insecticide', 'Fungicide', 'Herbicide', 'Rodenticide'] },
  { id: 'biopest', label: 'Bio Pesticides', icon: '🌿', items: ['Neem Oil', 'Bt', 'Trichoderma', 'Beauveria'] },
  { id: 'micronutrients', label: 'Micronutrients', icon: '⚗️', items: ['Zinc Sulphate', 'Boron', 'Iron', 'Manganese'] },
  { id: 'equipment', label: 'Equipment', icon: '🔧', items: ['Sprayer', 'Pump', 'Tractor Attachment', 'Harvester'] },
  { id: 'irrigation', label: 'Irrigation', icon: '💧', items: ['Drip Kit', 'Sprinkler', 'Pipes', 'Filters'] },
  { id: 'packaging', label: 'Packaging', icon: '📦', items: ['PP Bags', 'Jute Bags', 'HDPE Bags', 'Cartons'] },
  { id: 'lab', label: 'Lab Testing', icon: '🔬', items: ['Soil Test', 'Water Test', 'Residue Test', 'Nutrient Test'] },
];

// ─── SERVICE CATEGORIES ────────────────────────────────────
const SERVICE_CATEGORIES = [
  { id: 'landprep', label: 'Land Preparation', icon: '🚜', services: ['Ploughing', 'Rotavator', 'Levelling', 'Bed Making'] },
  { id: 'sowing_svc', label: 'Seed Sowing', icon: '🌱', services: ['Manual Sowing', 'Machine Sowing', 'Transplanting'] },
  { id: 'spraying', label: 'Spraying', icon: '💦', services: ['Tractor Spraying', 'Drone Spraying', 'Manual Spraying'] },
  { id: 'harvesting', label: 'Harvesting', icon: '🌾', services: ['Manual Harvest', 'Combine Harvester', 'Thresher'] },
  { id: 'lab_svc', label: 'Lab Testing', icon: '🔬', services: ['NABL Lab', 'Government Lab', 'Private Lab'] },
  { id: 'transport_svc', label: 'Transportation', icon: '🚛', services: ['Truck Hire', 'Mini Truck', 'Tempo', 'Bullock Cart'] },
  { id: 'storage_svc', label: 'Cold Storage', icon: '🏭', services: ['Govt. Warehouse', 'Private Cold Store', 'CWC Storage'] },
  { id: 'financial', label: 'Financial Services', icon: '🏦', services: ['Crop Loan', 'KCC', 'Warehouse Receipt Loan'] },
  { id: 'insurance', label: 'Insurance', icon: '🛡️', services: ['PMFBY', 'Private Crop Insurance', 'Weather Insurance'] },
  { id: 'advisory', label: 'AI Advisory', icon: '🤖', services: ['Crop Planning', 'Market Advisory', 'Weather Alert'] },
];

// ─── SELL METHODS ──────────────────────────────────────────
const SELL_METHODS = [
  { id: 'location', icon: '📍', label: 'Sell at Farm Gate', desc: 'Buyer picks up directly from your farm. Minimal effort, quick payment.', badge: null, recommended: false },
  { id: 'agent', icon: '🤝', label: 'Via Commission Agent', desc: 'Agent arranges buyer and handles negotiation. 2–4% commission.', badge: 'Popular', recommended: false },
  { id: 'warehouse', icon: '🏭', label: 'Sell at Warehouse', desc: 'Transport to certified warehouse. Better price discovery, grade inspection.', badge: null, recommended: false },
  { id: 'auction', icon: '🔨', label: 'Open Auction (Mandi)', desc: 'Listed on TRADIE marketplace. Multiple buyers bid simultaneously.', badge: 'Best Price', recommended: true },
  { id: 'registered', icon: '✅', label: 'Registered Buyer', desc: 'Sell to a pre-verified institutional buyer at a negotiated price.', badge: null, recommended: false },
  { id: 'direct', icon: '💬', label: 'Direct Negotiation', desc: 'One-on-one chat + counter-offer with a specific buyer.', badge: null, recommended: false },
];

// ─── TOKEN REWARDS ─────────────────────────────────────────
const REWARDS = {
  signup: 50, dailyLogin: 5, cropSelect: 5, activity: 3, input: 2,
  service: 2, media: 3, quality: 10, harvest: 5, tokenize: 10,
  sampling: 10, trade: 20, logistics: 5, delivery: 5, payment: 15,
};

// ─── TYPES ─────────────────────────────────────────────────
interface Tx { id: string; type: 'earned' | 'spent'; amount: number; reason: string; screen: string; }
interface Wallet { balance: number; transactions: Tx[]; }

// ─── SHARED ANIMATIONS ─────────────────────────────────────
const anim = {
  slideUp: { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -18 }, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } },
  tap: { whileHover: { scale: 1.03 }, whileTap: { scale: 0.96 }, transition: { duration: 0.12 } },
  burst: { initial: { scale: 0 }, animate: { scale: [0, 1.4, 1] }, transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] as any } },
};

// ─── SHARED UI ─────────────────────────────────────────────
const Wrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen pb-24" style={{ background: T.gradientBg }}>{children}</div>
);

const Header: React.FC<{
  title: string; screen: number; onBack: () => void; subtitle?: string;
  onSaveDraft?: () => void; onHelp?: () => void;
}> = ({ title, screen, onBack, subtitle, onSaveDraft }) => (
  <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm" style={{ boxShadow: T.shadow.sm }}>
    <div className="flex items-center gap-3 px-4 py-3 max-w-sm mx-auto">
      <motion.button {...anim.tap} onClick={onBack}
        className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0"
        style={{ minWidth: 40, minHeight: 40 }}>
        <ChevronRight className="w-5 h-5 text-gray-500 rotate-180" />
      </motion.button>
      <div className="flex-1 min-w-0">
        <h2 className="font-bold text-sm truncate" style={{ color: T.blue, fontFamily: T.heading }}>{title}</h2>
        {subtitle && <p className="text-xs text-gray-400 truncate">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {onSaveDraft && (
          <motion.button {...anim.tap} onClick={onSaveDraft}
            className="text-xs px-2.5 py-1.5 rounded-lg border font-medium"
            style={{ borderColor: T.grayLight, color: T.grayMid, minHeight: 32 }}>
            Save Draft
          </motion.button>
        )}
        <span className="text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: `${T.gold}25`, color: T.goldDark, border: `1px solid ${T.gold}40` }}>
          {screen}/{T.TOTAL_SCREENS}
        </span>
      </div>
    </div>
    <div className="px-4 pb-2 max-w-sm mx-auto">
      <div className="bg-gray-100 rounded-full h-1.5">
        <motion.div className="h-1.5 rounded-full" initial={{ width: 0 }}
          animate={{ width: `${(screen / T.TOTAL_SCREENS) * 100}%` }} transition={{ duration: 0.5 }}
          style={{ background: T.gradientGold }} />
      </div>
    </div>
  </div>
);

const Gold: React.FC<{ children: React.ReactNode; onClick: () => void; disabled?: boolean; outline?: boolean }> = ({ children, onClick, disabled, outline }) => (
  <motion.button {...anim.tap} onClick={onClick} disabled={disabled}
    className="w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-opacity"
    style={{
      background: outline ? 'transparent' : (disabled ? '#D1D5DB' : T.gradientGold),
      color: outline ? T.blue : (disabled ? '#9CA3AF' : T.blue),
      border: outline ? `2px solid ${T.blue}` : 'none',
      boxShadow: (!outline && !disabled) ? '0 8px 24px rgba(244,208,63,0.38)' : 'none',
      minHeight: 52, fontSize: 15,
    }}>
    {children}
  </motion.button>
);

const Ghost: React.FC<{ children: React.ReactNode; onClick: () => void }> = ({ children, onClick }) => (
  <motion.button {...anim.tap} onClick={onClick}
    className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2"
    style={{ backgroundColor: 'rgba(0,0,0,0.04)', color: T.grayDark, minHeight: 44 }}>
    {children}
  </motion.button>
);

const InfoBox: React.FC<{ icon?: string; text: string; accent?: string }> = ({ icon, text, accent = T.gold }) => (
  <div className="flex items-start gap-2.5 p-3.5 rounded-2xl"
    style={{ background: `${accent}10`, border: `1px solid ${accent}25` }}>
    {icon && <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>}
    <p className="text-xs text-gray-600 leading-relaxed">{text}</p>
  </div>
);

const TokenChip: React.FC<{ amount: number }> = ({ amount }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
    style={{ backgroundColor: `${T.gold}22`, color: T.goldDark, border: `1px solid ${T.gold}40` }}>
    <Coins className="w-3 h-3" />+{amount}
  </span>
);

const WalletCard: React.FC<{ wallet: Wallet; onTap?: () => void }> = ({ wallet, onTap }) => (
  <motion.div {...anim.tap} onClick={onTap}
    className="relative overflow-hidden rounded-2xl p-5 cursor-pointer"
    style={{ background: T.gradientGold, boxShadow: '0 8px 32px rgba(244,208,63,0.35)' }}>
    <motion.div className="absolute inset-0"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)' }}
      animate={{ x: ['-100%', '200%'] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }} />
    <div className="relative z-10 flex items-center justify-between">
      <div>
        <p className="text-white/70 text-xs mb-0.5 font-medium tracking-wider uppercase">Tradie Tokens</p>
        <p className="text-white text-4xl font-black">{wallet.balance}</p>
        <p className="text-white/60 text-xs mt-1">{wallet.transactions.length} transactions</p>
      </div>
      <motion.div animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
        <Coins className="w-14 h-14 text-white/85" />
      </motion.div>
    </div>
  </motion.div>
);

// ─── BOTTOM NAV ─────────────────────────────────────────────
const BottomNav: React.FC<{ active: string; onNav: (id: string, screen: number) => void }> = ({ active, onNav }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home', screen: 4 },
    { id: 'crops', icon: Sprout, label: 'Crops', screen: 5 },
    { id: 'trade', icon: TrendingUp, label: 'Trade', screen: 17 },
    { id: 'wallet', icon: Coins, label: 'Wallet', screen: 26 },
    { id: 'profile', icon: Users, label: 'Profile', screen: 2 },
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around px-1 py-2 z-20"
      style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.07)' }}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onNav(tab.id, tab.screen)}
          className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all"
          style={{ minWidth: 52, minHeight: 48, backgroundColor: active === tab.id ? `${T.gold}15` : 'transparent' }}>
          <tab.icon className="w-5 h-5" style={{ color: active === tab.id ? T.goldDark : '#9CA3AF' }} />
          <span style={{ color: active === tab.id ? T.goldDark : '#9CA3AF', fontSize: 10, fontWeight: active === tab.id ? 700 : 400 }}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

// ════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ════════════════════════════════════════════════════════════
interface Props { onClose?: () => void; }

export const TRADIEProducerFlowPrototypeRefined: React.FC<Props> = ({ onClose }) => {
  const [screen, setScreen] = useState(1);
  const [lang, setLang] = useState<keyof typeof LANGUAGES>('EN');
  const [role, setRole] = useState('');
  const [activeNav, setActiveNav] = useState('home');
  const [showTokenAnim, setShowTokenAnim] = useState(false);
  const screenTokensRef = useRef<Set<number>>(new Set());

  const [wallet, setWallet] = useState<Wallet>({ balance: 0, transactions: [] });
  const [form, setForm] = useState<any>({
    commodity: null, acres: '', soil: '', water: '', surveyNo: '',
    activities: [] as any[], inputs: [] as any[], services: [] as any[],
    mediaUploaded: false, qualityScore: 0, quantity: '', harvestDate: '',
    grade: 'A', lot: '', nft: '', samplingDone: false,
    storageDecision: '', sellMethod: '', buyer: '', saleAmount: 0,
    agentName: '', agentCommission: 2, transport: null, paymentDone: false,
    feedback: '',
  });

  const addTokens = useCallback((amount: number, reason: string, src: string) => {
    const tx: Tx = { id: Date.now().toString(), type: amount > 0 ? 'earned' : 'spent', amount: Math.abs(amount), reason, screen: src };
    setWallet(p => ({ ...p, balance: p.balance + amount, transactions: [tx, ...p.transactions] }));
    if (amount > 0) { setShowTokenAnim(true); setTimeout(() => setShowTokenAnim(false), 2000); }
  }, []);

  const go = (n: number, tokens?: { amount: number; reason: string }) => {
    if (tokens) addTokens(tokens.amount, tokens.reason, `Screen ${n}`);
    setScreen(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nav = (id: string, n: number) => { setActiveNav(id); go(n); };

  const upd = (key: string, val: any) => setForm((p: any) => ({ ...p, [key]: val }));

  // One-time token awards per screen visit — runs in parent to avoid inner-component useEffect loops
  useEffect(() => {
    if (screen === 3 && !screenTokensRef.current.has(3)) {
      screenTokensRef.current.add(3);
      addTokens(REWARDS.signup, 'Welcome Bonus', 'Screen 3');
    }
    if (screen === 4 && !screenTokensRef.current.has(4)) {
      screenTokensRef.current.add(4);
      addTokens(REWARDS.dailyLogin, 'Daily Login Bonus', 'Screen 4');
    }
  }, [screen, addTokens]);

  // ── SCREEN 1: LANGUAGE ─────────────────────────────────
  const S1 = () => (
    <div className="min-h-screen p-6" style={{ background: 'linear-gradient(135deg, #FFFDE7, #FFF9C4, #FFF3E0)' }}>
      <motion.div {...anim.slideUp} className="max-w-sm mx-auto">
        <div className="text-center mb-8 pt-8">
          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="w-24 h-24 mx-auto mb-4 rounded-2xl flex items-center justify-center relative"
            style={{ background: T.gradientGold, boxShadow: '0 16px 48px rgba(244,208,63,0.5)' }}>
            <Leaf className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="font-black mb-2" style={{ fontSize: 36, color: '#2C3E50', fontFamily: T.heading }}>TRADIE</h1>
          <p className="text-gray-500 text-sm">Enterprise Commodity Trading Platform</p>
          <p className="text-gray-400 text-xs mt-1">Choose Your Language / भाषा चुनें</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {Object.entries(LANGUAGES).map(([code, { flag, nativeName }], i) => (
            <motion.button key={code} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
              {...anim.tap} onClick={() => { setLang(code as keyof typeof LANGUAGES); setTimeout(() => go(2), 220); }}
              className="p-4 rounded-2xl border-2 bg-white"
              style={{ borderColor: lang === code ? T.gold : '#E5E7EB', boxShadow: lang === code ? `0 4px 16px ${T.gold}40` : T.shadow.sm, minHeight: 80 }}>
              <div className="text-4xl mb-1">{flag}</div>
              <div className="font-bold text-sm text-gray-700">{nativeName}</div>
            </motion.button>
          ))}
        </div>
        <div className="flex items-center justify-between p-4 bg-white rounded-2xl" style={{ boxShadow: T.shadow.sm }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${T.gold}20` }}>
              <Mic className="w-4 h-4" style={{ color: T.goldDark }} />
            </div>
            <span className="text-sm font-semibold text-gray-700">Voice Input (Beta)</span>
          </div>
          <span className="text-xs text-gray-400">Available in all screens</span>
        </div>
      </motion.div>
    </div>
  );

  // ── SCREEN 2: ROLE ─────────────────────────────────────
  const S2 = () => {
    const roles = [
      { id: 'producer', icon: '🌾', label: 'Producer', sub: 'AI Lifecycle', color: T.green },
      { id: 'agent', icon: '📦', label: 'Agent', sub: 'Commission', color: T.goldDark },
      { id: 'buyer', icon: '🛒', label: 'Buyer', sub: 'Purchase', color: T.blueLight },
      { id: 'transporter', icon: '🚛', label: 'Transport', sub: 'Logistics', color: T.purple },
      { id: 'storage', icon: '🏭', label: 'Storage', sub: 'Warehouse', color: '#EC4899' },
      { id: 'financial', icon: '🏦', label: 'Finance', sub: 'Loans & FPO', color: T.red },
      { id: 'lab', icon: '🔬', label: 'Quality Lab', sub: 'Testing', color: '#06B6D4' },
      { id: 'admin', icon: '⚙️', label: 'Admin', sub: 'System', color: '#6B7280' },
    ];
    return (
      <div className="min-h-screen p-6" style={{ background: T.gradientBg }}>
        <motion.div {...anim.fade} className="max-w-sm mx-auto">
          <div className="flex items-center justify-between mb-6 pt-4">
            <motion.button {...anim.tap} onClick={() => go(1)}
              className="w-10 h-10 rounded-xl bg-white flex items-center justify-center"
              style={{ boxShadow: T.shadow.sm, minWidth: 40, minHeight: 40 }}>
              <ChevronRight className="w-5 h-5 text-gray-500 rotate-180" />
            </motion.button>
            <span className="text-sm font-bold" style={{ color: T.blue }}>{LANGUAGES[lang].flag} {LANGUAGES[lang].nativeName}</span>
          </div>
          <div className="text-center mb-6">
            <h1 className="font-black mb-1" style={{ fontSize: 26, color: T.blue, fontFamily: T.heading }}>Select Your Role</h1>
            <p className="text-gray-400 text-xs">Multi-role supported · Change anytime in Settings</p>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {roles.map((r, i) => (
              <motion.button key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                {...anim.tap} onClick={() => { setRole(r.id); setTimeout(() => go(3), 220); }}
                className="p-4 rounded-2xl bg-white border-2 flex flex-col items-center text-center"
                style={{ borderColor: role === r.id ? r.color : 'transparent', boxShadow: T.shadow.sm, minHeight: 110 }}>
                <span className="text-4xl mb-2">{r.icon}</span>
                <div className="font-bold text-sm text-gray-800">{r.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{r.sub}</div>
              </motion.button>
            ))}
          </div>
          <InfoBox icon="🌾" text="Select Producer to begin the complete AI-powered crop trading journey." />
        </motion.div>
      </div>
    );
  };

  // ── SCREEN 3: SIGNUP REWARD ────────────────────────────
  const S3 = () => {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: T.gradientGold }}>
        <motion.div className="text-center max-w-sm w-full">
          <motion.div {...anim.burst} className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #FFD700, #F39C12)', boxShadow: '0 20px 60px rgba(244,208,63,0.6)' }}>
            <Coins className="w-16 h-16 text-white" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h1 className="text-white font-black mb-1" style={{ fontSize: 30, fontFamily: T.heading }}>Welcome to TRADIE!</h1>
            <p className="text-white text-2xl font-bold mb-1">+{REWARDS.signup} Tradie Tokens 🎉</p>
            <p className="text-white/70 text-sm mb-6">Signup Bonus · Earn at every step</p>
            <WalletCard wallet={wallet} />
            <div className="grid grid-cols-3 gap-3 mt-4 mb-6">
              {[{ l: 'Activity Log', t: `+${REWARDS.activity}` }, { l: 'Quality Pass', t: `+${REWARDS.quality}` }, { l: 'Trade Done', t: `+${REWARDS.trade}` }].map(x => (
                <div key={x.l} className="bg-white/20 rounded-2xl p-3 text-center">
                  <div className="text-white font-bold">{x.t}</div>
                  <div className="text-white/70 text-xs">{x.l}</div>
                </div>
              ))}
            </div>
            <Gold onClick={() => go(4)}>
              Open Dashboard <ArrowRight className="w-5 h-5" />
            </Gold>
          </motion.div>
        </motion.div>
      </div>
    );
  };

  // ── SCREEN 4: DASHBOARD ────────────────────────────────
  const S4 = () => {
    const stats = [
      { l: 'Active Lots', v: '3', icon: Package, color: T.gold },
      { l: 'Orders', v: '1', icon: ShoppingCart, color: T.green },
      { l: 'Revenue', v: '₹2.4L', icon: DollarSign, color: T.blue },
    ];
    const qa = [
      { l: 'New Crop', icon: Sprout, s: 5, color: T.green },
      { l: 'Activities', icon: Activity, s: 7, color: T.goldDark },
      { l: 'Buy Inputs', icon: Layers, s: 8, color: T.blue },
      { l: 'Services', icon: Settings, s: 9, color: T.purple },
    ];
    return (
      <Wrap>
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-4 py-3" style={{ boxShadow: T.shadow.sm }}>
          <div className="flex items-center justify-between max-w-sm mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: T.gradientGold }}>
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-black text-sm" style={{ color: T.blue, fontFamily: T.heading }}>TRADIE</h1>
                <p className="text-xs text-gray-400">🌾 {role || 'Producer'} Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-xl bg-gray-50 w-9 h-9 flex items-center justify-center">
                <Bell className="w-4 h-4 text-gray-400" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ background: T.gradientBlue }}>RK</div>
            </div>
          </div>
        </div>
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <motion.div {...anim.slideUp} className="p-4 rounded-2xl text-white" style={{ background: T.gradientBlue }}>
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-yellow-300 font-semibold uppercase tracking-wider mb-0.5">Grok AI Insight</p>
                <p className="text-sm font-bold">Wheat prices ↑8% in Punjab this week</p>
                <p className="text-xs text-blue-200 mt-0.5">Best listing window: now through next 5 days →</p>
              </div>
            </div>
          </motion.div>
          <WalletCard wallet={wallet} onTap={() => go(26)} />
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s, i) => (
              <motion.div key={s.l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-3 text-center" style={{ boxShadow: T.shadow.sm }}>
                <s.icon className="w-5 h-5 mx-auto mb-1" style={{ color: s.color }} />
                <div className="font-black text-base" style={{ color: T.blue }}>{s.v}</div>
                <div className="text-xs text-gray-400">{s.l}</div>
              </motion.div>
            ))}
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Quick Actions</h2>
            <div className="grid grid-cols-4 gap-2">
              {qa.map((a, i) => (
                <motion.button key={a.l} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
                  {...anim.tap} onClick={() => { setActiveNav('crops'); go(a.s); }}
                  className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl"
                  style={{ boxShadow: T.shadow.sm, minHeight: 72 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${a.color}18` }}>
                    <a.icon className="w-5 h-5" style={{ color: a.color }} />
                  </div>
                  <span style={{ fontSize: 10, color: '#6B7280' }}>{a.l}</span>
                </motion.button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Recent Activity</h2>
            {[
              { icon: '🌾', text: 'Wheat Lot #L4521 listed', time: '2h ago', tokens: 5 },
              { icon: '✅', text: 'Quality check passed — Grade A', time: '1d ago', tokens: 10 },
              { icon: '💰', text: 'Payment ₹45,000 received', time: '2d ago', tokens: 20 },
            ].map((a, i) => (
              <div key={i} className="bg-white rounded-xl p-3 flex items-center gap-3 mb-2" style={{ boxShadow: T.shadow.sm }}>
                <span className="text-xl">{a.icon}</span>
                <div className="flex-1 min-w-0"><p className="text-xs font-medium text-gray-700 truncate">{a.text}</p><p className="text-xs text-gray-400">{a.time}</p></div>
                <TokenChip amount={a.tokens} />
              </div>
            ))}
          </div>
          <Gold onClick={() => { setActiveNav('crops'); go(5); }}>
            <Sprout className="w-5 h-5" /> Start New Crop Season <ArrowRight className="w-5 h-5" />
          </Gold>
        </div>
        <BottomNav active={activeNav} onNav={nav} />
      </Wrap>
    );
  };

  // ── SCREEN 5: CROP SELECTION ───────────────────────────
  const S5 = () => {
    const [q, setQ] = useState('');
    const [cat, setCat] = useState('Cereals');
    const cats = [...new Set(COMMODITY_LIST.map(c => c.category))];
    const items = q ? COMMODITY_LIST.filter(c => c.searchText.includes(q.toLowerCase())).slice(0, 15)
      : COMMODITY_LIST.filter(c => c.category === cat);
    return (
      <Wrap>
        <Header title="Select Your Crop" screen={5} onBack={() => go(4)} subtitle="AI-powered price prediction" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="✨" text={`Grok AI: ${cat || 'Cereals'} prices trending up. Wheat & Rice recommended for this season.`} />
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search 200+ commodities..."
              className="w-full pl-9 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm focus:outline-none"
              style={{ minHeight: 48 }} />
          </div>
          {!q && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {cats.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap font-medium flex-shrink-0"
                  style={{ backgroundColor: cat === c ? T.gold : '#F3F4F6', color: cat === c ? T.blue : '#6B7280', minHeight: 32 }}>
                  {c}
                </button>
              ))}
            </div>
          )}
          <div className="space-y-2">
            {items.map((item, i) => (
              <motion.button key={`${item.fullName}-${i}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                {...anim.tap}
                onClick={() => { upd('commodity', item); go(6, { amount: REWARDS.cropSelect, reason: `Crop: ${item.commodity}` }); }}
                className="w-full p-4 rounded-2xl bg-white flex items-center justify-between"
                style={{ boxShadow: form.commodity?.fullName === item.fullName ? `0 4px 16px ${T.gold}40` : T.shadow.sm, border: `2px solid ${form.commodity?.fullName === item.fullName ? T.gold : 'transparent'}`, minHeight: 60 }}>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">{item.commodity}</p>
                  <p className="text-xs text-gray-400">{item.variety} · {item.category}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-xs font-bold" style={{ color: T.green }}>{getAIPrice(item.fullName)}</p>
                  <p className="text-xs text-gray-400">AI Price</p>
                </div>
              </motion.button>
            ))}
          </div>
          {form.commodity && <Gold onClick={() => go(6, { amount: REWARDS.cropSelect, reason: `Crop: ${form.commodity.commodity}` })}>Continue with {form.commodity.commodity} <ArrowRight className="w-5 h-5" /></Gold>}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 6: FARM & LAND DETAILS ─────────────────────
  const S6 = () => {
    const soils = ['Black (Regur)', 'Red Laterite', 'Alluvial', 'Sandy Loam', 'Clay', 'Loam'];
    const waters = ['Borewell', 'Canal', 'Rainwater', 'Drip Irrigation', 'Sprinkler', 'River'];
    return (
      <Wrap>
        <Header title="Farm & Land Details" screen={6} onBack={() => go(5)} subtitle={form.commodity?.commodity || ''} onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="📍" text="Register your land for blockchain provenance tracking and AI yield predictions." accent={T.blue} />
          <div className="bg-white rounded-2xl p-4 space-y-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm" style={{ color: T.blue, fontFamily: T.heading }}>Land Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1">Land Area (Acres)</label>
                <input value={form.acres} onChange={e => upd('acres', e.target.value)} placeholder="e.g. 5.5" type="number"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 44 }} />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1">Survey Number</label>
                <input value={form.surveyNo} onChange={e => upd('surveyNo', e.target.value)} placeholder="123/4A"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 44 }} />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium block mb-2">Soil Type</label>
              <div className="flex flex-wrap gap-2">
                {soils.map(s => (
                  <button key={s} onClick={() => upd('soil', s)}
                    className="px-3 py-1.5 rounded-full text-xs transition-all"
                    style={{ backgroundColor: form.soil === s ? T.gold : '#F3F4F6', color: form.soil === s ? T.blue : '#6B7280', minHeight: 32 }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium block mb-2">Water Source</label>
              <div className="flex flex-wrap gap-2">
                {waters.map(w => (
                  <button key={w} onClick={() => upd('water', w)}
                    className="px-3 py-1.5 rounded-full text-xs transition-all"
                    style={{ backgroundColor: form.water === w ? T.gold : '#F3F4F6', color: form.water === w ? T.blue : '#6B7280', minHeight: 32 }}>
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Gold onClick={() => go(7)} disabled={!form.acres}>Proceed to Activity Log <ArrowRight className="w-5 h-5" /></Gold>
          <Ghost onClick={() => go(5)}>← Back to Crop Selection</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 7: ACTIVITY LOG (FULL MODULE) ───────────────
  const S7 = () => {
    const [selType, setSelType] = useState<string | null>(null);
    const [entry, setEntry] = useState({ date: '', notes: '', cost: '', qty: '', supplier: '' });
    const [added, setAdded] = useState<any[]>(form.activities || []);

    const addActivity = () => {
      if (!selType) return;
      const newActs = [...added, { type: selType, ...entry, id: Date.now() }];
      setAdded(newActs);
      upd('activities', newActs);
      setSelType(null);
      setEntry({ date: '', notes: '', cost: '', qty: '', supplier: '' });
      addTokens(REWARDS.activity, `Activity: ${ACTIVITY_TYPES.find(a => a.id === selType)?.label}`, 'Screen 7');
    };

    return (
      <Wrap>
        <Header title="Activity Log" screen={7} onBack={() => go(6)} subtitle="Record all farm activities" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="📋" text="Log every farm activity for AI insights, provenance tracking, and government subsidy eligibility." />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Select Activity Type</h3>
            <div className="grid grid-cols-3 gap-2">
              {ACTIVITY_TYPES.map(a => (
                <button key={a.id} onClick={() => setSelType(a.id)}
                  className="p-3 rounded-xl border-2 flex flex-col items-center text-center transition-all"
                  style={{ borderColor: selType === a.id ? a.color : '#E5E7EB', backgroundColor: selType === a.id ? `${a.color}10` : '#FAFAFA', minHeight: 72 }}>
                  <span className="text-2xl mb-1">{a.icon}</span>
                  <span className="text-xs font-medium" style={{ color: selType === a.id ? a.color : '#6B7280', fontSize: 10 }}>{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {selType && (
            <motion.div {...anim.slideUp} className="bg-white rounded-2xl p-4 space-y-3" style={{ boxShadow: T.shadow.sm }}>
              <h3 className="font-bold text-sm" style={{ color: T.blue, fontFamily: T.heading }}>
                {ACTIVITY_TYPES.find(a => a.id === selType)?.icon} {ACTIVITY_TYPES.find(a => a.id === selType)?.label} Details
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Date</label>
                  <input type="date" value={entry.date} onChange={e => setEntry(p => ({ ...p, date: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Cost (₹)</label>
                  <input type="number" value={entry.cost} onChange={e => setEntry(p => ({ ...p, cost: e.target.value }))}
                    placeholder="0" className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Quantity</label>
                  <input value={entry.qty} onChange={e => setEntry(p => ({ ...p, qty: e.target.value }))}
                    placeholder="e.g. 50 kg" className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Supplier</label>
                  <input value={entry.supplier} onChange={e => setEntry(p => ({ ...p, supplier: e.target.value }))}
                    placeholder="Supplier name" className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Notes / Observations</label>
                <textarea value={entry.notes} onChange={e => setEntry(p => ({ ...p, notes: e.target.value }))}
                  placeholder="Add notes, AI will analyze for recommendations..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none resize-none"
                  style={{ minHeight: 72 }} />
              </div>
              <div className="flex gap-2">
                <button onClick={() => { }} className="flex-1 py-2.5 rounded-xl border-2 border-dashed text-xs font-medium flex items-center justify-center gap-2"
                  style={{ borderColor: '#D1D5DB', color: '#6B7280', minHeight: 40 }}>
                  <Camera className="w-4 h-4" /> Add Photo/Video
                </button>
                <button onClick={() => { }} className="flex-1 py-2.5 rounded-xl border-2 border-dashed text-xs font-medium flex items-center justify-center gap-2"
                  style={{ borderColor: '#D1D5DB', color: '#6B7280', minHeight: 40 }}>
                  <QrCode className="w-4 h-4" /> Attach QR
                </button>
              </div>
              <motion.button {...anim.tap} onClick={addActivity}
                className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                style={{ background: T.gradientGold, color: T.blue, minHeight: 44 }}>
                <Plus className="w-4 h-4" /> Add Activity <TokenChip amount={REWARDS.activity} />
              </motion.button>
            </motion.div>
          )}

          {added.length > 0 && (
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
              <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Logged Activities ({added.length})</h3>
              {added.map((a, i) => {
                const type = ACTIVITY_TYPES.find(t => t.id === a.type);
                return (
                  <div key={a.id || i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                    <span className="text-xl">{type?.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-700">{type?.label}</p>
                      <p className="text-xs text-gray-400">{a.date || 'No date'} {a.cost ? `· ₹${a.cost}` : ''}</p>
                    </div>
                    <CheckCircle className="w-4 h-4" style={{ color: T.green }} />
                  </div>
                );
              })}
            </div>
          )}

          <Gold onClick={() => go(8)} disabled={added.length === 0}>
            Proceed to Input Purchase <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(8)}>Skip for Now →</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 8: INPUTS PURCHASE ──────────────────────────
  const S8 = () => {
    const [selCat, setSelCat] = useState<string | null>(null);
    const [selItem, setSelItem] = useState('');
    const [inputData, setInputData] = useState({ supplier: '', brand: '', qty: '', price: '', gst: '', invoice: '', batch: '' });
    const [purchases, setPurchases] = useState<any[]>(form.inputs || []);

    const cat = INPUT_CATEGORIES.find(c => c.id === selCat);

    const addInput = () => {
      if (!selCat || !selItem) return;
      const newInputs = [...purchases, { category: selCat, item: selItem, ...inputData, id: Date.now() }];
      setPurchases(newInputs);
      upd('inputs', newInputs);
      setSelCat(null); setSelItem('');
      setInputData({ supplier: '', brand: '', qty: '', price: '', gst: '', invoice: '', batch: '' });
      addTokens(REWARDS.input, `Input: ${selItem}`, 'Screen 8');
    };

    return (
      <Wrap>
        <Header title="Input Purchase" screen={8} onBack={() => go(7)} subtitle="Seeds, fertilizers, pesticides & more" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🧪" text="Record all farm inputs for cost tracking, subsidy claims, and supply chain transparency." accent={T.green} />

          {!selCat ? (
            <div className="grid grid-cols-3 gap-3">
              {INPUT_CATEGORIES.map((c, i) => (
                <motion.button key={c.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
                  {...anim.tap} onClick={() => setSelCat(c.id)}
                  className="p-3 rounded-2xl bg-white flex flex-col items-center text-center"
                  style={{ boxShadow: T.shadow.sm, minHeight: 88 }}>
                  <span className="text-3xl mb-1">{c.icon}</span>
                  <span className="text-xs font-medium text-gray-600" style={{ fontSize: 10 }}>{c.label}</span>
                </motion.button>
              ))}
            </div>
          ) : (
            <motion.div {...anim.slideUp} className="space-y-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelCat(null)}
                  className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <ChevronRight className="w-4 h-4 text-gray-500 rotate-180" />
                </button>
                <h3 className="font-bold text-sm" style={{ color: T.blue }}>{cat?.icon} {cat?.label}</h3>
              </div>
              <div className="bg-white rounded-2xl p-4 space-y-3" style={{ boxShadow: T.shadow.sm }}>
                <div>
                  <label className="text-xs text-gray-500 block mb-2">Select Item</label>
                  <div className="flex flex-wrap gap-2">
                    {cat?.items.map(item => (
                      <button key={item} onClick={() => setSelItem(item)}
                        className="px-3 py-1.5 rounded-full text-xs transition-all"
                        style={{ backgroundColor: selItem === item ? T.green : '#F3F4F6', color: selItem === item ? T.white : '#6B7280', minHeight: 32 }}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                {selItem && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      {[['supplier', 'Supplier Name'], ['brand', 'Brand'], ['qty', 'Quantity'], ['price', 'Price (₹)'], ['gst', 'GST %'], ['batch', 'Batch Number']].map(([k, l]) => (
                        <div key={k}>
                          <label className="text-xs text-gray-500 block mb-1">{l}</label>
                          <input value={(inputData as any)[k]} onChange={e => setInputData(p => ({ ...p, [k]: e.target.value }))}
                            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Invoice Number</label>
                      <div className="flex gap-2">
                        <input value={inputData.invoice} onChange={e => setInputData(p => ({ ...p, invoice: e.target.value }))}
                          className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                        <button className="px-3 py-2 rounded-xl border border-gray-200 text-xs" style={{ minHeight: 40 }}>
                          <Camera className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                    <motion.button {...anim.tap} onClick={addInput}
                      className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                      style={{ background: T.gradientGold, color: T.blue, minHeight: 44 }}>
                      <Plus className="w-4 h-4" /> Add Input <TokenChip amount={REWARDS.input} />
                    </motion.button>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {purchases.length > 0 && (
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
              <h3 className="font-bold text-sm mb-2" style={{ color: T.blue, fontFamily: T.heading }}>Recorded Inputs ({purchases.length})</h3>
              {purchases.map((p, i) => {
                const c = INPUT_CATEGORIES.find(x => x.id === p.category);
                return (
                  <div key={p.id || i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                    <span className="text-lg">{c?.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-700">{p.item}</p>
                      <p className="text-xs text-gray-400">{p.supplier || 'No supplier'} {p.price ? `· ₹${p.price}` : ''}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <Gold onClick={() => go(9)}>Proceed to Services <ArrowRight className="w-5 h-5" /></Gold>
          <Ghost onClick={() => go(9)}>Skip for Now →</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 9: SERVICES BOOKING ─────────────────────────
  const S9 = () => {
    const [selSvc, setSelSvc] = useState<string | null>(null);
    const [svcData, setSvcData] = useState({ date: '', time: '', qty: '', notes: '' });
    const [booked, setBooked] = useState<any[]>(form.services || []);

    const svcCat = SERVICE_CATEGORIES.find(s => s.id === selSvc);

    const bookService = (svc: string) => {
      const newSvcs = [...booked, { category: selSvc, service: svc, ...svcData, id: Date.now() }];
      setBooked(newSvcs);
      upd('services', newSvcs);
      setSelSvc(null);
      setSvcData({ date: '', time: '', qty: '', notes: '' });
      addTokens(REWARDS.service, `Service: ${svc}`, 'Screen 9');
    };

    return (
      <Wrap>
        <Header title="Services Booking" screen={9} onBack={() => go(8)} subtitle="Book farm services & advisory" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🛠️" text="Book TRADIE-verified service providers. GPS-tracked, insured, with digital invoice." accent={T.purple} />

          {!selSvc ? (
            <div className="grid grid-cols-2 gap-3">
              {SERVICE_CATEGORIES.map((s, i) => (
                <motion.button key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  {...anim.tap} onClick={() => setSelSvc(s.id)}
                  className="p-4 rounded-2xl bg-white flex flex-col items-start gap-2"
                  style={{ boxShadow: T.shadow.sm, minHeight: 88 }}>
                  <span className="text-3xl">{s.icon}</span>
                  <div>
                    <p className="text-xs font-bold text-gray-700">{s.label}</p>
                    <p className="text-xs text-gray-400">{s.services.length} services</p>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <motion.div {...anim.slideUp} className="space-y-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelSvc(null)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-gray-500 rotate-180" />
                </button>
                <h3 className="font-bold text-sm" style={{ color: T.blue }}>{svcCat?.icon} {svcCat?.label}</h3>
              </div>
              <div className="bg-white rounded-2xl p-4 space-y-3" style={{ boxShadow: T.shadow.sm }}>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Date</label>
                    <input type="date" value={svcData.date} onChange={e => setSvcData(p => ({ ...p, date: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Time Slot</label>
                    <input type="time" value={svcData.time} onChange={e => setSvcData(p => ({ ...p, time: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Area / Quantity</label>
                  <input value={svcData.qty} onChange={e => setSvcData(p => ({ ...p, qty: e.target.value }))} placeholder="e.g. 5 acres"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-2">Available Services</label>
                  <div className="space-y-2">
                    {svcCat?.services.map(svc => (
                      <motion.button key={svc} {...anim.tap} onClick={() => bookService(svc)}
                        className="w-full p-3 rounded-xl border text-left flex items-center justify-between"
                        style={{ borderColor: '#E5E7EB', minHeight: 44 }}>
                        <span className="text-sm text-gray-700">{svc}</span>
                        <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ backgroundColor: `${T.green}15`, color: T.green }}>Book</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {booked.length > 0 && (
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
              <h3 className="font-bold text-sm mb-2" style={{ color: T.blue, fontFamily: T.heading }}>Booked Services ({booked.length})</h3>
              {booked.map((b, i) => {
                const cat = SERVICE_CATEGORIES.find(x => x.id === b.category);
                return (
                  <div key={b.id || i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                    <span className="text-lg">{cat?.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-700">{b.service}</p>
                      <p className="text-xs text-gray-400">{b.date || 'Date TBD'}</p>
                    </div>
                    <CheckCircle className="w-4 h-4" style={{ color: T.green }} />
                  </div>
                );
              })}
            </div>
          )}

          <Gold onClick={() => go(10)}>Proceed to Media Capture <ArrowRight className="w-5 h-5" /></Gold>
          <Ghost onClick={() => go(10)}>Skip for Now →</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 10: MEDIA & JOURNAL ─────────────────────────
  const S10 = () => {
    const [uploaded, setUploaded] = useState(form.mediaUploaded);
    const [analyzing, setAnalyzing] = useState(false);
    const [done, setDone] = useState(false);
    const run = () => { setAnalyzing(true); setTimeout(() => { setAnalyzing(false); setDone(true); setUploaded(true); upd('mediaUploaded', true); }, 2500); };
    return (
      <Wrap>
        <Header title="Media Capture & Journal" screen={10} onBack={() => go(9)} subtitle="AI-powered crop analysis" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="📸" text="Upload photos/videos for Grok AI to analyze crop health, detect pests, and predict quality." accent={T.blue} />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Capture Media</h3>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[{ icon: Camera, label: 'Photo', color: T.blue }, { icon: Upload, label: 'Video', color: T.green }, { icon: QrCode, label: 'QR Scan', color: T.purple }].map(m => (
                <motion.button key={m.label} {...anim.tap} onClick={run}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-dashed"
                  style={{ borderColor: `${m.color}40`, backgroundColor: `${m.color}08`, minHeight: 80 }}>
                  <m.icon className="w-6 h-6" style={{ color: m.color }} />
                  <span className="text-xs text-gray-500">{m.label}</span>
                </motion.button>
              ))}
            </div>
            {analyzing ? (
              <div className="text-center py-4">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <RefreshCw className="w-8 h-8 mx-auto mb-2" style={{ color: T.goldDark }} />
                </motion.div>
                <p className="text-sm font-bold" style={{ color: T.blue }}>Grok AI Analyzing...</p>
                <p className="text-xs text-gray-400">Crop health · Pest detection · Growth stage</p>
              </div>
            ) : done ? (
              <motion.div {...anim.slideUp} className="space-y-2">
                {[{ l: 'Crop Health', v: '87%', c: T.green }, { l: 'Pest Risk', v: 'Low', c: T.green }, { l: 'Growth Stage', v: 'Tillering', c: T.goldDark }].map(x => (
                  <div key={x.l} className="flex justify-between py-1.5 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500">{x.l}</span>
                    <span className="text-xs font-bold" style={{ color: x.c }}>{x.v}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 mt-1">
                  <CheckCircle className="w-4 h-4" style={{ color: T.green }} />
                  <span className="text-xs font-semibold" style={{ color: T.green }}>AI Analysis Complete</span>
                  <TokenChip amount={REWARDS.media} />
                </div>
              </motion.div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">Tap above to capture or upload</p>
              </div>
            )}
          </div>
          <Gold onClick={() => go(11, { amount: REWARDS.media, reason: 'Media Uploaded' })} disabled={!uploaded}>
            Continue to AI Quality Check <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(11)}>Skip for Now →</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 11: AI QUALITY ASSESSMENT ──────────────────
  const S11 = () => {
    const [scanning, setScanning] = useState(false);
    const [done, setDone] = useState(false);
    const run = () => { setScanning(true); setTimeout(() => { setScanning(false); setDone(true); upd('qualityScore', 87); }, 3000); };
    const params = [
      { l: 'Moisture', v: '12.5%', target: '<14%', ok: true },
      { l: 'Protein', v: '11.8%', target: '>11%', ok: true },
      { l: 'Foreign Matter', v: '0.3%', target: '<1%', ok: true },
      { l: 'Damaged Kernels', v: '1.2%', target: '<2%', ok: true },
      { l: 'Aflatoxin', v: '2 ppb', target: '<4 ppb', ok: true },
    ];
    return (
      <Wrap>
        <Header title="AI Quality Assessment" screen={11} onBack={() => go(10)} subtitle="Grok AI real-time analysis" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🤖" text="Grok AI tests your crop against FSSAI, AGMARK, and international quality standards." accent={T.blue} />
          <div className="bg-white rounded-2xl p-6 text-center" style={{ boxShadow: T.shadow.sm }}>
            {done ? (
              <motion.div {...anim.slideUp}>
                <div className="w-32 h-32 mx-auto rounded-full flex flex-col items-center justify-center mb-3"
                  style={{ background: `${T.green}18`, border: `4px solid ${T.green}` }}>
                  <p className="text-3xl font-black" style={{ color: T.green }}>87</p>
                  <p className="text-xs font-bold" style={{ color: T.green }}>/100</p>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Award className="w-5 h-5" style={{ color: T.goldDark }} />
                  <span className="font-black text-lg" style={{ color: T.blue }}>Grade A — Excellent</span>
                  <TokenChip amount={REWARDS.quality} />
                </div>
              </motion.div>
            ) : scanning ? (
              <div className="py-4">
                <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                  <div className="w-28 h-28 mx-auto rounded-full flex items-center justify-center mb-3"
                    style={{ border: `3px solid ${T.blue}`, background: `${T.blue}08` }}>
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
                      <RefreshCw className="w-10 h-10" style={{ color: T.blue }} />
                    </motion.div>
                  </div>
                </motion.div>
                <p className="text-sm font-bold" style={{ color: T.blue }}>Analyzing with Grok AI...</p>
              </div>
            ) : (
              <div className="py-4">
                <Zap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm text-gray-500 mb-4">Run AI quality scan on your crop</p>
                <Gold onClick={run}>Start AI Quality Scan <Sparkles className="w-5 h-5" /></Gold>
              </div>
            )}
          </div>
          {done && (
            <motion.div {...anim.slideUp} className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
              <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Quality Parameters</h3>
              {params.map(p => (
                <div key={p.l} className="flex items-center py-2 border-b border-gray-50 last:border-0">
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-700">{p.l}</p>
                    <p className="text-xs text-gray-400">Target: {p.target}</p>
                  </div>
                  <span className="text-xs font-bold mr-2" style={{ color: p.ok ? T.green : T.red }}>{p.v}</span>
                  <CheckCircle className="w-4 h-4" style={{ color: T.green }} />
                </div>
              ))}
            </motion.div>
          )}
          {done && <Gold onClick={() => go(12, { amount: REWARDS.quality, reason: 'Quality Check Passed' })}>Proceed to Harvest Listing <ArrowRight className="w-5 h-5" /></Gold>}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 12: HARVEST LISTING ─────────────────────────
  const S12 = () => {
    const grades = ['A (Premium)', 'B (Standard)', 'C (Below Average)'];
    const packs = ['Jute Bags 50kg', 'PP Bags 50kg', 'HDPE Bags 40kg', 'Loose (Bulk)'];
    return (
      <Wrap>
        <Header title="Harvest Listing" screen={12} onBack={() => go(11)} subtitle="Enter harvest details" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🌾" text="On-chain harvest record for transparent provenance and fair market pricing." accent={T.green} />
          <div className="bg-white rounded-2xl p-4 space-y-4" style={{ boxShadow: T.shadow.sm }}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Quantity (Qtl)</label>
                <input value={form.quantity} onChange={e => upd('quantity', e.target.value)} placeholder="e.g. 120" type="number"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 44 }} />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Harvest Date</label>
                <input type="date" value={form.harvestDate} onChange={e => upd('harvestDate', e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 44 }} />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-2">Quality Grade</label>
              {grades.map(g => (
                <button key={g} onClick={() => upd('grade', g)}
                  className="flex items-center gap-3 p-3 rounded-xl border-2 w-full text-left mb-2 transition-all"
                  style={{ borderColor: form.grade === g ? T.gold : '#E5E7EB', backgroundColor: form.grade === g ? `${T.gold}08` : '#FAFAFA', minHeight: 44 }}>
                  <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: form.grade === g ? T.goldDark : '#D1D5DB' }}>
                    {form.grade === g && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: T.goldDark }} />}
                  </div>
                  <span className="text-sm text-gray-700">{g}</span>
                </button>
              ))}
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-2">Packaging</label>
              <div className="grid grid-cols-2 gap-2">
                {packs.map(p => (
                  <button key={p} onClick={() => upd('packaging', p)}
                    className="px-3 py-2.5 rounded-xl text-xs border-2 transition-all"
                    style={{ borderColor: form.packaging === p ? T.gold : '#E5E7EB', backgroundColor: form.packaging === p ? `${T.gold}08` : '#FAFAFA', minHeight: 40 }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            {form.commodity && (
              <div className="p-3 rounded-xl" style={{ backgroundColor: `${T.blue}08` }}>
                <p className="text-xs text-gray-500">AI Market Price — {form.commodity.commodity}</p>
                <p className="text-base font-black mt-0.5" style={{ color: T.green }}>{getAIPrice(form.commodity.fullName)}</p>
              </div>
            )}
          </div>
          <Gold onClick={() => go(13, { amount: REWARDS.harvest, reason: 'Harvest Listed' })} disabled={!form.quantity}>
            Create Lot & Tokenize <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(11)}>← Back to Quality Check</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 13: CREATE LOT & TOKENIZE ──────────────────
  const S13 = () => {
    const [minting, setMinting] = useState(false);
    const [minted, setMinted] = useState(!!form.lot);
    const lotId = form.lot || `L${Date.now().toString().slice(-6)}`;
    const nftHash = form.nft || `0x${Math.random().toString(16).slice(2, 18).toUpperCase()}`;

    const mint = () => {
      setMinting(true);
      setTimeout(() => {
        setMinting(false); setMinted(true);
        upd('lot', lotId); upd('nft', nftHash);
        addTokens(REWARDS.tokenize, 'Lot Tokenized (NFT Minted)', 'Screen 13');
      }, 3000);
    };

    return (
      <Wrap>
        <Header title="Create Lot & Tokenize" screen={13} onBack={() => go(12)} subtitle="NFT-backed crop provenance" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🔗" text="Your crop lot becomes a tamper-proof NFT on the blockchain — enabling transparent trade." accent={T.purple} />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Lot Summary</h3>
            {[
              { l: 'Commodity', v: form.commodity?.commodity || 'Wheat' },
              { l: 'Variety', v: form.commodity?.variety || 'HD2967' },
              { l: 'Quantity', v: `${form.quantity || '120'} Qtl` },
              { l: 'Grade', v: form.grade || 'A (Premium)' },
              { l: 'AI Quality Score', v: `${form.qualityScore || 87}/100` },
              { l: 'Farm Area', v: form.acres ? `${form.acres} Acres` : 'Punjab Farm' },
              { l: 'Activities Logged', v: `${form.activities?.length || 0} entries` },
            ].map(x => (
              <div key={x.l} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-400">{x.l}</span>
                <span className="text-xs font-semibold text-gray-700">{x.v}</span>
              </div>
            ))}
          </div>
          {!minted ? (
            <div className="bg-white rounded-2xl p-6 text-center" style={{ boxShadow: T.shadow.sm }}>
              {minting ? (
                <motion.div>
                  <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }} transition={{ duration: 2, repeat: Infinity }}>
                    <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-3"
                      style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
                      <Lock className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                  <p className="font-bold text-sm" style={{ color: T.blue }}>Minting NFT on Blockchain...</p>
                </motion.div>
              ) : (
                <>
                  <QrCode className="w-16 h-16 mx-auto mb-3 text-purple-400" />
                  <p className="text-sm font-bold mb-1" style={{ color: T.blue }}>Mint NFT Token</p>
                  <p className="text-xs text-gray-400 mb-4">Blockchain-backed, tamper-proof lot record</p>
                  <Gold onClick={mint}><Lock className="w-5 h-5" /> Mint NFT Token <TokenChip amount={REWARDS.tokenize} /></Gold>
                </>
              )}
            </div>
          ) : (
            <motion.div {...anim.slideUp} className="bg-white rounded-2xl p-5 text-center" style={{ boxShadow: T.shadow.sm }}>
              <CheckCircle className="w-12 h-12 mx-auto mb-2" style={{ color: T.green }} />
              <h3 className="font-bold mb-1" style={{ color: T.blue }}>NFT Token Minted! 🎉</h3>
              <div className="space-y-2 text-left mt-3">
                <div className="flex items-center gap-2 p-2 rounded-lg" style={{ backgroundColor: '#8B5CF615' }}>
                  <span className="text-xs text-gray-500">Lot ID</span>
                  <span className="text-xs font-mono font-bold text-purple-600 ml-auto">{lotId}</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg" style={{ backgroundColor: '#8B5CF615' }}>
                  <span className="text-xs text-gray-500">NFT Hash</span>
                  <span className="text-xs font-mono text-purple-500 ml-auto truncate">{nftHash}</span>
                </div>
              </div>
              <div className="mt-3 mx-auto w-20 h-20 bg-gray-900 rounded-xl flex items-center justify-center">
                <QrCode className="w-14 h-14 text-white" />
              </div>
            </motion.div>
          )}
          {minted && <Gold onClick={() => go(14)}>Proceed to Quality Sampling <ArrowRight className="w-5 h-5" /></Gold>}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 14: SAMPLING & QUALITY CHECK ───────────────
  const S14 = () => {
    const [requested, setRequested] = useState(form.samplingDone);
    const labs = [
      { name: 'NABL Certified Lab, Ludhiana', rating: '4.8★', price: '₹850', eta: '2 days' },
      { name: 'Govt. Quality Centre, Chandigarh', rating: '4.5★', price: '₹600', eta: '3 days' },
      { name: 'AgriTest Private, Delhi', rating: '4.7★', price: '₹1,100', eta: '1 day' },
    ];
    const [selLab, setSelLab] = useState(0);
    return (
      <Wrap>
        <Header title="Quality Sampling" screen={14} onBack={() => go(13)} subtitle="Third-party lab certification" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🔬" text="Third-party certificates boost buyer confidence and can raise prices by 5–15%." accent={T.green} />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Select Lab</h3>
            {labs.map((lab, i) => (
              <motion.button key={lab.name} {...anim.tap} onClick={() => setSelLab(i)}
                className="w-full p-3 rounded-xl border-2 text-left mb-2 transition-all"
                style={{ borderColor: selLab === i ? T.gold : '#E5E7EB', backgroundColor: selLab === i ? `${T.gold}08` : '#FAFAFA', minHeight: 64 }}>
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{lab.name}</p>
                    <p className="text-xs text-gray-400">{lab.rating} · {lab.eta} turnaround</p>
                  </div>
                  <span className="text-sm font-bold ml-2" style={{ color: T.blue }}>{lab.price}</span>
                </div>
              </motion.button>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-2" style={{ color: T.blue, fontFamily: T.heading }}>Upload Existing Certificate</h3>
            <button className="w-full p-4 border-2 border-dashed rounded-xl flex items-center gap-3"
              style={{ borderColor: '#D1D5DB', minHeight: 56 }}>
              <Upload className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs font-medium text-gray-600">Upload Certificate (PDF/JPG)</p>
                <p className="text-xs text-gray-400">NABL · AGMARK · FSSAI · BIS accepted</p>
              </div>
            </button>
          </div>
          {!requested ? (
            <Gold onClick={() => { setRequested(true); upd('samplingDone', true); addTokens(REWARDS.sampling, 'Sampling Requested', 'Screen 14'); }}>
              Request Lab Sampling <TokenChip amount={REWARDS.sampling} />
            </Gold>
          ) : (
            <motion.div {...anim.slideUp}>
              <div className="flex items-center gap-2 p-3 rounded-xl mb-3" style={{ backgroundColor: `${T.green}15` }}>
                <CheckCircle className="w-5 h-5" style={{ color: T.green }} />
                <p className="text-sm font-semibold" style={{ color: T.green }}>Sampling request sent! Lab contacts you in 4 hours.</p>
              </div>
              <Gold onClick={() => go(15)}>Choose Storage or Sell <ArrowRight className="w-5 h-5" /></Gold>
            </motion.div>
          )}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 15: STORAGE DECISION ────────────────────────
  const S15 = () => {
    const [dec, setDec] = useState(form.storageDecision || '');
    return (
      <Wrap>
        <Header title="Storage Decision" screen={15} onBack={() => go(14)} subtitle="Store now or proceed to sell?" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <motion.div className="p-4 rounded-2xl text-white" style={{ background: T.gradientBlue }}>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-semibold text-yellow-300 uppercase tracking-wider">Grok AI Recommendation</span>
            </div>
            <p className="text-sm font-bold">📦 Store for 30–45 days</p>
            <p className="text-xs text-blue-200 mt-1">Prices expected to rise 12% post-season. Estimated gain: ₹15,000+</p>
          </motion.div>
          <div className="space-y-3">
            {[{
              id: 'store', icon: '🏭', label: 'Store Now — Sell Later',
              desc: 'Secure govt. or private warehouse storage with full insurance. Sell at the optimal price window.',
              pros: ['Better price potential', 'Insurance covered', 'Grade maintained'],
              color: T.blue, est: '₹2,40,000 est. (30 days)', badge: 'Recommended',
            }, {
              id: 'sell', icon: '💰', label: 'Sell Now',
              desc: 'Proceed to marketplace immediately. Quick cash, zero storage cost, minimal risk.',
              pros: ['Immediate payment', 'No storage cost', 'Zero waiting'],
              color: T.green, est: '₹2,12,500 current market', badge: null,
            }].map(opt => (
              <motion.button key={opt.id} {...anim.tap} onClick={() => { setDec(opt.id); upd('storageDecision', opt.id); }}
                className="w-full p-4 rounded-2xl bg-white border-2 text-left"
                style={{ borderColor: dec === opt.id ? opt.color : 'transparent', boxShadow: T.shadow.sm }}>
                <div className="flex items-start gap-3 mb-2">
                  <span className="text-3xl">{opt.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-sm" style={{ color: opt.color }}>{opt.label}</h3>
                      {opt.badge && <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ backgroundColor: `${T.gold}30`, color: T.goldDark }}>{opt.badge}</span>}
                    </div>
                    <p className="text-xs text-gray-500">{opt.desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-1">
                  {opt.pros.map(p => <span key={p} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${opt.color}12`, color: opt.color }}>✓ {p}</span>)}
                </div>
                <p className="text-xs font-bold" style={{ color: opt.color }}>{opt.est}</p>
              </motion.button>
            ))}
          </div>
          <Gold onClick={() => go(dec === 'store' ? 17 : 16)} disabled={!dec}>
            {dec === 'store' ? 'Book Storage & Track' : 'Choose Selling Method'} <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(14)}>← Back to Sampling</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 16: SELL METHOD SELECTION ──────────────────
  const S16 = () => {
    const [sel, setSel] = useState(form.sellMethod || '');
    return (
      <Wrap>
        <Header title="Choose Selling Method" screen={16} onBack={() => go(15)} subtitle="6 ways to sell your produce" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-3">
          <InfoBox icon="💡" text="Each method suits a different goal. Auction gives best price; Farm Gate gives fastest payment." />
          {SELL_METHODS.map((m, i) => (
            <motion.button key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              {...anim.tap} onClick={() => { setSel(m.id); upd('sellMethod', m.id); }}
              className="w-full p-4 rounded-2xl bg-white border-2 text-left"
              style={{ borderColor: sel === m.id ? T.gold : 'transparent', boxShadow: T.shadow.sm, minHeight: 72 }}>
              <div className="flex items-start gap-3">
                <span className="text-3xl flex-shrink-0">{m.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-bold text-gray-800">{m.label}</p>
                    {m.badge && <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ backgroundColor: m.recommended ? `${T.green}20` : `${T.gold}20`, color: m.recommended ? T.green : T.goldDark }}>{m.badge}</span>}
                  </div>
                  <p className="text-xs text-gray-500">{m.desc}</p>
                </div>
                {sel === m.id && <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: T.gold }} />}
              </div>
            </motion.button>
          ))}
          <Gold onClick={() => go(17)} disabled={!sel}>
            Proceed to {sel === 'agent' ? 'Commission Agent' : sel === 'direct' ? 'Direct Negotiation' : 'Marketplace'} <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(15)}>← Back to Storage Decision</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 17: MARKETPLACE & AUCTION ──────────────────
  const S17 = () => {
    const [activeBid, setActiveBid] = useState<number | null>(null);
    const bids = [
      { buyer: 'Agri Foods Pvt Ltd', rating: '4.8★', offer: '₹2,150/qtl', qty: 80, verified: true, loc: 'Ludhiana' },
      { buyer: 'GreenCrop Traders', rating: '4.5★', offer: '₹2,100/qtl', qty: 120, verified: true, loc: 'Amritsar' },
      { buyer: 'FoodPro Exports', rating: '4.7★', offer: '₹2,180/qtl', qty: 50, verified: false, loc: 'Delhi' },
    ];
    return (
      <Wrap>
        <Header title="Marketplace & Auction" screen={17} onBack={() => go(form.storageDecision === 'store' ? 15 : 16)} subtitle="Live buyer bids for your lot" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <div className="bg-white rounded-2xl p-4 flex items-center gap-4" style={{ boxShadow: T.shadow.sm }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${T.blue}15` }}>
              <Package className="w-6 h-6" style={{ color: T.blue }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{ color: T.blue }}>{form.lot || 'L' + Date.now().toString().slice(-6)}</p>
              <p className="text-xs text-gray-400">{form.commodity?.commodity || 'Wheat'} · {form.quantity || '120'} Qtl · Grade {(form.grade || 'A').charAt(0)}</p>
            </div>
            <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: T.green }} />
            </motion.div>
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold" style={{ color: T.blue, fontFamily: T.heading }}>Live Buyer Bids</h3>
            <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ backgroundColor: `${T.green}20`, color: T.green }}>{bids.length} active</span>
          </div>
          {bids.map((bid, i) => (
            <motion.div key={bid.buyer} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-4 border-2"
              style={{ borderColor: activeBid === i ? T.gold : 'transparent', boxShadow: T.shadow.sm }}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-gray-800">{bid.buyer}</p>
                    {bid.verified && <CheckCircle className="w-3.5 h-3.5" style={{ color: T.blue }} />}
                  </div>
                  <p className="text-xs text-gray-400">{bid.rating} · {bid.loc}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-black" style={{ color: T.green }}>{bid.offer}</p>
                  <p className="text-xs text-gray-400">{bid.qty} Qtl needed</p>
                </div>
              </div>
              <div className="flex gap-2">
                <motion.button {...anim.tap} onClick={() => { setActiveBid(i); upd('buyer', bid.buyer); upd('saleAmount', parseInt(bid.offer.replace(/[₹,/qtl]/g, '')) * parseInt(form.quantity || '120')); }}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold" style={{ background: T.gradientGold, color: T.blue, minHeight: 40 }}>
                  Accept Offer
                </motion.button>
                <motion.button {...anim.tap} onClick={() => go(18)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold border border-gray-200"
                  style={{ color: T.blue, minHeight: 40, backgroundColor: '#F9FAFB' }}>
                  Negotiate
                </motion.button>
                <motion.button {...anim.tap}
                  className="px-3 py-2.5 rounded-xl border border-gray-200"
                  style={{ minHeight: 40, backgroundColor: '#F9FAFB' }}>
                  <MessageCircle className="w-4 h-4 text-gray-400" />
                </motion.button>
              </div>
            </motion.div>
          ))}
          {activeBid !== null && (
            <Gold onClick={() => go(18)}>Confirm Sale with {bids[activeBid].buyer} <ArrowRight className="w-5 h-5" /></Gold>
          )}
          <Ghost onClick={() => go(18)}>Open Negotiation Chat</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 18: NEGOTIATION ─────────────────────────────
  const S18 = () => {
    const [msgs, setMsgs] = useState([
      { from: 'buyer', text: `Hello! I can offer ₹2,100/qtl for your ${form.commodity?.commodity || 'Wheat'} lot. Interested?`, time: '10:01 AM' },
      { from: 'you', text: 'Our quality grade is A with AI score 87/100. I would like ₹2,200/qtl minimum.', time: '10:03 AM' },
      { from: 'buyer', text: 'Noted the quality. I can go up to ₹2,150/qtl. Final offer.', time: '10:05 AM' },
    ]);
    const [msg, setMsg] = useState('');
    const [counter, setCounter] = useState('');

    const send = () => {
      if (!msg.trim()) return;
      setMsgs(p => [...p, { from: 'you', text: msg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setMsg('');
    };

    const accept = () => { upd('buyer', 'GreenCrop Traders'); upd('saleAmount', 2150 * parseInt(form.quantity || '120')); go(19); };

    return (
      <Wrap>
        <Header title="Negotiation" screen={18} onBack={() => go(17)} subtitle="Counter-offer & live chat" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: T.shadow.sm }}>
            <div className="p-3 border-b border-gray-100 flex items-center gap-3" style={{ backgroundColor: `${T.blue}06` }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: T.gradientBlue }}>GC</div>
              <div>
                <p className="text-xs font-bold text-gray-800">GreenCrop Traders</p>
                <p className="text-xs text-gray-400">4.5★ · Amritsar · Verified Buyer</p>
              </div>
              <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${T.green}20`, color: T.green }}>Online</span>
            </div>
            <div className="p-4 space-y-3" style={{ maxHeight: 280, overflowY: 'auto' }}>
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'you' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[78%] p-3 rounded-2xl"
                    style={{ backgroundColor: m.from === 'you' ? T.gold : '#F3F4F6', borderRadius: m.from === 'you' ? '16px 16px 4px 16px' : '16px 16px 16px 4px' }}>
                    <p className="text-xs" style={{ color: m.from === 'you' ? T.blue : T.grayDark }}>{m.text}</p>
                    <p className="text-xs mt-0.5" style={{ color: m.from === 'you' ? `${T.blue}80` : '#9CA3AF', fontSize: 10 }}>{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-gray-100 flex gap-2">
              <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Type your message..." className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 40 }} />
              <motion.button {...anim.tap} onClick={send}
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: T.gradientGold, minWidth: 40 }}>
                <Send className="w-4 h-4" style={{ color: T.blue }} />
              </motion.button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Counter Offer</h3>
            <div className="flex gap-2 mb-3">
              <div className="flex-1">
                <label className="text-xs text-gray-500 block mb-1">Your Price (₹/qtl)</label>
                <input value={counter} onChange={e => setCounter(e.target.value)} type="number" placeholder="e.g. 2200"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none" style={{ minHeight: 44 }} />
              </div>
              <motion.button {...anim.tap} onClick={() => { setMsgs(p => [...p, { from: 'you', text: `Counter offer: ₹${counter}/qtl for ${form.quantity || '120'} qtl. Total ₹${(parseInt(counter || '0') * parseInt(form.quantity || '120')).toLocaleString('en-IN')}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]); setCounter(''); }}
                disabled={!counter}
                className="px-4 rounded-xl text-xs font-bold self-end mb-0.5"
                style={{ background: counter ? T.gradientGold : '#E5E7EB', color: counter ? T.blue : '#9CA3AF', minHeight: 44 }}>
                Send
              </motion.button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl" style={{ backgroundColor: `${T.green}10` }}>
              <div>
                <p className="text-xs text-gray-500">Current Best Offer</p>
                <p className="text-base font-black" style={{ color: T.green }}>₹2,150/qtl</p>
              </div>
              <motion.button {...anim.tap} onClick={accept}
                className="px-4 py-2 rounded-xl text-xs font-bold"
                style={{ background: T.gradientGreen, color: T.white, minHeight: 40 }}>
                Accept & Close
              </motion.button>
            </div>
          </div>

          <Gold onClick={accept}>Proceed to Sale Confirmation <ArrowRight className="w-5 h-5" /></Gold>
          <Ghost onClick={() => go(17)}>← Back to Marketplace</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 19: SALE CONFIRMATION & OTP ────────────────
  const S19 = () => {
    const [otp, setOtp] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [sent, setSent] = useState(false);
    const [done, setDone] = useState(false);
    const gross = form.saleAmount || 258000;
    const comm = Math.round(gross * 0.02);
    const plat = Math.round(gross * 0.005);
    const net = gross - comm - plat;
    return (
      <Wrap>
        <Header title="Sale Confirmation" screen={19} onBack={() => go(18)} subtitle="OTP-secured transaction" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Order Summary</h3>
            {[
              { l: 'Commodity', v: form.commodity?.commodity || 'Wheat' },
              { l: 'Quantity', v: `${form.quantity || '120'} Qtl` },
              { l: 'Grade', v: form.grade || 'A' },
              { l: 'Buyer', v: form.buyer || 'GreenCrop Traders' },
              { l: 'Sell Method', v: SELL_METHODS.find(m => m.id === form.sellMethod)?.label || 'Open Auction' },
              { l: 'Gross Amount', v: `₹${gross.toLocaleString('en-IN')}`, hi: T.green },
              { l: 'Commission (2%)', v: `-₹${comm.toLocaleString('en-IN')}`, hi: T.red },
              { l: 'Platform Fee (0.5%)', v: `-₹${plat.toLocaleString('en-IN')}`, hi: T.red },
            ].map(x => (
              <div key={x.l} className="flex justify-between py-1.5 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-400">{x.l}</span>
                <span className="text-xs font-semibold" style={{ color: x.hi || T.grayDark }}>{x.v}</span>
              </div>
            ))}
            <div className="mt-3 pt-3 border-t-2 border-gray-100 flex justify-between">
              <span className="text-sm font-bold" style={{ color: T.blue }}>Net Payout</span>
              <span className="text-lg font-black" style={{ color: T.green }}>₹{net.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-2" style={{ color: T.blue, fontFamily: T.heading }}>OTP Verification</h3>
            <p className="text-xs text-gray-400 mb-3">Sent to +91 98765 XXXXX</p>
            {!sent ? (
              <motion.button {...anim.tap} onClick={() => setSent(true)}
                className="w-full py-3 rounded-xl text-sm font-bold border-2 mb-3"
                style={{ borderColor: T.gold, color: T.goldDark, minHeight: 44 }}>Send OTP</motion.button>
            ) : (
              <div className="flex gap-2 mb-3">
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <input key={i} maxLength={1} value={otp[i] || ''}
                    onChange={e => { const v = otp.split(''); v[i] = e.target.value; setOtp(v.join('')); }}
                    className="w-10 h-12 text-center rounded-xl border-2 text-base font-bold focus:outline-none"
                    style={{ borderColor: otp[i] ? T.gold : '#E5E7EB', color: T.blue }} />
                ))}
              </div>
            )}
          </div>
          <button onClick={() => setAgreed(!agreed)}
            className="flex items-start gap-3 p-3 rounded-xl bg-white w-full text-left"
            style={{ boxShadow: T.shadow.sm, minHeight: 56 }}>
            <div className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ borderColor: agreed ? T.gold : '#D1D5DB', backgroundColor: agreed ? T.gold : 'white' }}>
              {agreed && <Check className="w-3 h-3 text-white" />}
            </div>
            <p className="text-xs text-gray-500">I agree to TRADIE Trade Terms & confirm the sale details are correct.</p>
          </button>
          {!done ? (
            <Gold onClick={() => { setDone(true); addTokens(REWARDS.trade, 'Sale Confirmed', 'Screen 19'); setTimeout(() => go(20), 900); }}
              disabled={otp.length < 6 || !agreed || !sent}>
              <Lock className="w-5 h-5" /> Confirm Sale
            </Gold>
          ) : (
            <motion.div {...anim.slideUp} className="flex items-center gap-2 p-4 rounded-xl" style={{ backgroundColor: `${T.green}15` }}>
              <CheckCircle className="w-5 h-5" style={{ color: T.green }} />
              <span className="text-sm font-bold" style={{ color: T.green }}>Sale Confirmed! Setting up commission agent...</span>
            </motion.div>
          )}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 20: COMMISSION AGENT ────────────────────────
  const S20 = () => {
    const isAgent = form.sellMethod === 'agent';
    const [agentSel, setAgentSel] = useState(false);
    const agents = [
      { name: 'Ramesh Kumar Arya', market: 'Ludhiana Mandi', rating: '4.8★', trades: '340+', comm: '2%' },
      { name: 'Suresh Agri Commission', market: 'Amritsar APMC', rating: '4.6★', trades: '220+', comm: '2.5%' },
      { name: 'Punjab Commodities', market: 'Patiala Market', rating: '4.7★', trades: '410+', comm: '1.8%' },
    ];
    const [selAgent, setSelAgent] = useState(0);
    return (
      <Wrap>
        <Header title="Commission Agent" screen={20} onBack={() => go(19)} subtitle={isAgent ? 'Select your agent' : 'Agent assignment'} onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🤝" text={isAgent ? "You selected Commission Agent. Choose a registered TRADIE agent to handle your sale." : "Commission agent will manage documentation, weigh bridge, and payment coordination."} accent={T.goldDark} />
          <div className="space-y-3">
            {agents.map((a, i) => (
              <motion.button key={a.name} {...anim.tap} onClick={() => { setSelAgent(i); upd('agentName', a.name); }}
                className="w-full p-4 rounded-2xl bg-white border-2 text-left"
                style={{ borderColor: selAgent === i ? T.gold : 'transparent', boxShadow: T.shadow.sm, minHeight: 84 }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-800">{a.name}</p>
                      <CheckCircle className="w-3.5 h-3.5" style={{ color: T.blue }} />
                    </div>
                    <p className="text-xs text-gray-400">{a.market} · {a.rating} · {a.trades} trades</p>
                  </div>
                  <span className="text-sm font-black" style={{ color: T.blue }}>{a.comm}</span>
                </div>
                {selAgent === i && (
                  <div className="mt-2 flex gap-2">
                    {['Licensed', 'Insured', 'GPS Tracked'].map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${T.blue}12`, color: T.blue }}>{t}</span>
                    ))}
                  </div>
                )}
              </motion.button>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Commission Breakdown</h3>
            {[
              { l: 'Gross Sale', v: `₹${(form.saleAmount || 258000).toLocaleString('en-IN')}` },
              { l: 'Agent Commission (2%)', v: `-₹${Math.round((form.saleAmount || 258000) * 0.02).toLocaleString('en-IN')}` },
              { l: 'Net to You', v: `₹${Math.round((form.saleAmount || 258000) * 0.98).toLocaleString('en-IN')}`, hi: T.green },
            ].map(x => (
              <div key={x.l} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-500">{x.l}</span>
                <span className="text-xs font-bold" style={{ color: x.hi || T.grayDark }}>{x.v}</span>
              </div>
            ))}
          </div>
          <Gold onClick={() => { setAgentSel(true); go(21); }}>
            Confirm Agent & Arrange Transport <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(21)}>Skip Agent — Self-Transport</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 21: LOGISTICS & TRANSPORT ──────────────────
  const S21 = () => {
    const [sel, setSel] = useState<number | null>(null);
    const [booked, setBooked] = useState(false);
    const opts = [
      { provider: 'RapidAgri Logistics', vehicle: '10T Truck', price: '₹8,500', eta: 'Tomorrow 8 AM', rating: '4.7★' },
      { provider: 'FreshLink Transport', vehicle: '5T Mini Truck', price: '₹5,200', eta: 'Today 6 PM', rating: '4.5★' },
      { provider: 'ColdChain Pro', vehicle: 'Refrigerated 8T', price: '₹14,000', eta: 'Tomorrow 10 AM', rating: '4.8★' },
    ];
    return (
      <Wrap>
        <Header title="Logistics & Transport" screen={21} onBack={() => go(20)} subtitle="Farm to buyer logistics" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🚛" text="TRADIE-verified transporters. GPS-tracked, fully insured, digital e-waybill included." accent={T.green} />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: T.green }} />
                <div className="w-0.5 h-8 bg-gray-200 my-1" />
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: T.blue }} />
              </div>
              <div className="flex flex-col gap-5">
                <div>
                  <p className="text-xs font-bold text-gray-700">Loading Point</p>
                  <p className="text-xs text-gray-400">Your Farm, Village Alipur, Punjab</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-700">Delivery Point</p>
                  <p className="text-xs text-gray-400">{form.buyer || 'GreenCrop Traders'}, Amritsar</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {opts.map((opt, i) => (
              <motion.button key={opt.provider} {...anim.tap} onClick={() => setSel(i)}
                className="w-full p-4 rounded-2xl bg-white border-2 text-left"
                style={{ borderColor: sel === i ? T.gold : 'transparent', boxShadow: T.shadow.sm, minHeight: 80 }}>
                <div className="flex justify-between mb-1">
                  <div>
                    <p className="text-sm font-bold text-gray-800">{opt.provider}</p>
                    <p className="text-xs text-gray-400">{opt.rating} · {opt.vehicle}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black" style={{ color: T.blue }}>{opt.price}</p>
                    <p className="text-xs text-gray-400">{opt.eta}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['📍 GPS', '🛡️ Insured', '📄 e-Waybill'].map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${T.green}12`, color: T.green }}>{t}</span>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
          {!booked ? (
            <Gold onClick={() => { setBooked(true); upd('transport', sel !== null ? opts[sel] : null); setTimeout(() => go(22, { amount: REWARDS.logistics, reason: 'Transport Booked' }), 900); }} disabled={sel === null}>
              <Truck className="w-5 h-5" /> Book Transport
            </Gold>
          ) : (
            <motion.div {...anim.slideUp} className="flex items-center gap-2 p-4 rounded-xl" style={{ backgroundColor: `${T.green}15` }}>
              <CheckCircle className="w-5 h-5" style={{ color: T.green }} />
              <span className="text-sm font-bold" style={{ color: T.green }}>Transport booked! Tracking active...</span>
            </motion.div>
          )}
          <Ghost onClick={() => go(20)}>← Back to Agent</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 22: DELIVERY & GPS TRACKING ────────────────
  const S22 = () => {
    const steps = [
      { label: 'Loaded at Farm', done: true, time: 'Today 7:30 AM' },
      { label: 'In Transit', done: true, time: 'Today 9:00 AM', active: true },
      { label: 'Arrived at Destination', done: false, time: 'Est. 11:30 AM' },
      { label: 'Buyer Inspection', done: false, time: 'Pending' },
      { label: 'Quality Confirmed', done: false, time: 'Pending' },
    ];
    return (
      <Wrap>
        <Header title="Delivery Tracking" screen={22} onBack={() => go(21)} subtitle="Real-time GPS shipment status" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <motion.div className="p-4 rounded-2xl text-white" style={{ background: T.gradientBlue }}>
            <div className="flex items-center gap-3">
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <Truck className="w-8 h-8 text-yellow-400" />
              </motion.div>
              <div>
                <p className="text-xs text-blue-200 font-semibold uppercase tracking-wider">Live Status</p>
                <p className="text-sm font-bold">In Transit — 23 km to destination</p>
                <p className="text-xs text-blue-200">ETA: 11:30 AM today</p>
              </div>
            </div>
          </motion.div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-4" style={{ color: T.blue, fontFamily: T.heading }}>Shipment Timeline</h3>
            {steps.map((step, i) => (
              <div key={step.label} className="flex items-start gap-3 mb-3 last:mb-0">
                <div className="flex flex-col items-center flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: step.done ? T.green : step.active ? T.gold : '#E5E7EB' }}>
                    {step.done ? <Check className="w-3 h-3 text-white" /> :
                      step.active ? <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 rounded-full bg-white" /> :
                        <div className="w-2 h-2 rounded-full bg-gray-300" />}
                  </div>
                  {i < steps.length - 1 && <div className="w-0.5 h-4 mt-1" style={{ backgroundColor: step.done ? T.green : '#E5E7EB' }} />}
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: step.done ? T.green : step.active ? T.goldDark : '#9CA3AF' }}>{step.label}</p>
                  <p className="text-xs text-gray-400">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Gold onClick={() => go(23, { amount: REWARDS.delivery, reason: 'Delivery Tracked' })}>
            Confirm Delivery & Buyer Acceptance <ArrowRight className="w-5 h-5" />
          </Gold>
          <Ghost onClick={() => go(21)}>← Back to Logistics</Ghost>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 23: BUYER ACCEPTANCE ───────────────────────
  const S23 = () => {
    const [scanned, setScanned] = useState(false);
    const [accepted, setAccepted] = useState(false);
    return (
      <Wrap>
        <Header title="Buyer Acceptance" screen={23} onBack={() => go(22)} subtitle="QR-verified delivery confirmation" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="✅" text="Buyer scans your lot QR to confirm receipt. This triggers payment release from TRADIE Escrow." accent={T.green} />
          <div className="bg-white rounded-2xl p-6 text-center" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Lot Delivery QR</h3>
            <div className="mx-auto w-28 h-28 bg-gray-900 rounded-2xl flex items-center justify-center mb-3">
              <QrCode className="w-20 h-20 text-white" />
            </div>
            <p className="text-xs text-gray-400 mb-1">Lot ID: {form.lot || 'L491823'}</p>
            <p className="text-xs text-gray-400">Buyer scans this QR at weighbridge</p>
          </div>
          {!scanned ? (
            <Gold onClick={() => setScanned(true)}>Simulate Buyer QR Scan</Gold>
          ) : !accepted ? (
            <motion.div {...anim.slideUp} className="space-y-4">
              <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
                <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Weighbridge Confirmation</h3>
                {[
                  { l: 'Actual Weight', v: `${form.quantity || '120'} Qtl` },
                  { l: 'Quality Grade', v: form.grade || 'A (Premium)' },
                  { l: 'Moisture', v: '12.5%' },
                  { l: 'Condition', v: 'Acceptable ✅' },
                ].map(x => (
                  <div key={x.l} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-400">{x.l}</span>
                    <span className="text-xs font-semibold text-gray-700">{x.v}</span>
                  </div>
                ))}
              </div>
              <Gold onClick={() => { setAccepted(true); setTimeout(() => go(24), 800); }}>
                <CheckCircle className="w-5 h-5" /> Confirm Acceptance & Release Payment
              </Gold>
            </motion.div>
          ) : (
            <motion.div {...anim.slideUp} className="flex items-center gap-2 p-4 rounded-xl" style={{ backgroundColor: `${T.green}15` }}>
              <CheckCircle className="w-5 h-5" style={{ color: T.green }} />
              <span className="text-sm font-bold" style={{ color: T.green }}>Accepted! Processing payment from Escrow...</span>
            </motion.div>
          )}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 24: SETTLEMENT & PAYMENT ───────────────────
  const S24 = () => {
    const [done, setDone] = useState(form.paymentDone);
    const gross = form.saleAmount || 258000;
    const comm = Math.round(gross * 0.02);
    const plat = Math.round(gross * 0.005);
    const transport = 8500;
    const net = gross - comm - plat - transport;
    return (
      <Wrap>
        <Header title="Settlement & Payment" screen={24} onBack={() => go(23)} subtitle="TRADIE Escrow release" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <InfoBox icon="🏦" text="TRADIE Escrow securely releases payment after buyer acceptance and quality confirmation." accent={T.green} />
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Payment Breakdown</h3>
            {[
              { l: 'Gross Sale', v: `₹${gross.toLocaleString('en-IN')}`, c: T.green },
              { l: 'Commission Agent (2%)', v: `-₹${comm.toLocaleString('en-IN')}`, c: T.red },
              { l: 'Platform Fee (0.5%)', v: `-₹${plat.toLocaleString('en-IN')}`, c: T.red },
              { l: 'Transport Cost', v: `-₹${transport.toLocaleString('en-IN')}`, c: T.red },
            ].map(x => (
              <div key={x.l} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-500">{x.l}</span>
                <span className="text-xs font-bold" style={{ color: x.c }}>{x.v}</span>
              </div>
            ))}
            <div className="mt-4 p-4 rounded-2xl text-center" style={{ background: `${T.green}12`, border: `1px solid ${T.green}30` }}>
              <p className="text-xs text-gray-500 mb-1">Net Payout to Your Bank</p>
              <p className="text-3xl font-black" style={{ color: T.green }}>₹{net.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-400 mt-1">Direct IMPS · 2–4 hours</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Transfer Destination</h3>
            {[
              { l: 'Account Name', v: 'Rajesh Kumar' },
              { l: 'Account Number', v: '•••• •••• 4521' },
              { l: 'IFSC', v: 'SBI0001234' },
              { l: 'Bank', v: 'State Bank of India, Ludhiana' },
            ].map(x => (
              <div key={x.l} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-400">{x.l}</span>
                <span className="text-xs font-semibold text-gray-700">{x.v}</span>
              </div>
            ))}
          </div>
          {!done ? (
            <Gold onClick={() => { setDone(true); upd('paymentDone', true); addTokens(REWARDS.payment, 'Payment Received', 'Screen 24'); setTimeout(() => go(25), 1000); }}>
              <CreditCard className="w-5 h-5" /> Confirm & Receive Payment <TokenChip amount={REWARDS.payment} />
            </Gold>
          ) : (
            <motion.div {...anim.slideUp} className="text-center p-4 rounded-xl" style={{ backgroundColor: `${T.green}15` }}>
              <CheckCircle className="w-8 h-8 mx-auto mb-2" style={{ color: T.green }} />
              <p className="text-sm font-bold" style={{ color: T.green }}>Payment processing! Arrives in 2–4 hours.</p>
            </motion.div>
          )}
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 25: PRODUCER LEDGER ─────────────────────────
  const S25 = () => {
    const entries = [
      { date: '04 Aug', desc: 'Sale Proceeds — Wheat Lot L491823', cr: (form.saleAmount || 258000) - Math.round((form.saleAmount || 258000) * 0.025) - 8500, dr: null },
      { date: '02 Aug', desc: 'AgriTest Lab — Quality Sampling', cr: null, dr: 850 },
      { date: '30 Jul', desc: 'RapidAgri Transport Booking', cr: null, dr: 8500 },
      { date: '28 Jul', desc: 'Fertilizer — DAP 50kg (Supplier: AgroMart)', cr: null, dr: 1400 },
      { date: '25 Jul', desc: 'Pesticide — Chlorpyrifos (Supplier: FarmPlus)', cr: null, dr: 780 },
      { date: '20 Jul', desc: 'Irrigation Service Booking', cr: null, dr: 2200 },
      { date: '15 Jul', desc: 'Seed Purchase — HD2967 (50kg)', cr: null, dr: 1800 },
    ];
    const totalCr = entries.reduce((s, e) => s + (e.cr || 0), 0);
    const totalDr = entries.reduce((s, e) => s + (e.dr || 0), 0);
    return (
      <Wrap>
        <Header title="Producer Ledger" screen={25} onBack={() => go(24)} subtitle="Season financial record" onSaveDraft={() => {}} />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 text-center" style={{ boxShadow: T.shadow.sm }}>
              <TrendingUp className="w-5 h-5 mx-auto mb-1" style={{ color: T.green }} />
              <p className="text-xs text-gray-400">Total Income</p>
              <p className="text-lg font-black" style={{ color: T.green }}>₹{totalCr.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center" style={{ boxShadow: T.shadow.sm }}>
              <TrendingDown className="w-5 h-5 mx-auto mb-1" style={{ color: T.red }} />
              <p className="text-xs text-gray-400">Total Expenses</p>
              <p className="text-lg font-black" style={{ color: T.red }}>₹{totalDr.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm, border: `2px solid ${T.green}30` }}>
            <p className="text-xs text-gray-400 mb-1">Net Profit This Season</p>
            <p className="text-2xl font-black" style={{ color: T.green }}>₹{(totalCr - totalDr).toLocaleString('en-IN')}</p>
            <p className="text-xs text-gray-400 mt-1">Lot: {form.lot || 'L491823'} · {form.quantity || '120'} Qtl {form.commodity?.commodity || 'Wheat'}</p>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: T.shadow.sm }}>
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-sm" style={{ color: T.blue, fontFamily: T.heading }}>Transactions</h3>
              <div className="flex gap-2">
                <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: `${T.green}15`, color: T.green }}>CR</span>
                <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: `${T.red}15`, color: T.red }}>DR</span>
              </div>
            </div>
            {entries.map((e, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-3 border-b border-gray-50 last:border-0">
                <div className="text-xs text-gray-400 flex-shrink-0 mt-0.5 w-12">{e.date}</div>
                <p className="text-xs text-gray-600 flex-1">{e.desc}</p>
                <span className="text-xs font-bold flex-shrink-0" style={{ color: e.cr ? T.green : T.red }}>
                  {e.cr ? `+₹${e.cr.toLocaleString('en-IN')}` : `-₹${e.dr?.toLocaleString('en-IN')}`}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <motion.button {...anim.tap} onClick={() => {}}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-bold"
              style={{ borderColor: T.blue, color: T.blue, minHeight: 48 }}>
              <Download className="w-4 h-4" /> Export PDF
            </motion.button>
            <motion.button {...anim.tap} onClick={() => {}}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-bold"
              style={{ borderColor: T.goldDark, color: T.goldDark, minHeight: 48 }}>
              <Share2 className="w-4 h-4" /> Share Report
            </motion.button>
          </div>
          <Gold onClick={() => go(26)}>View Reports & History <ArrowRight className="w-5 h-5" /></Gold>
        </div>
      </Wrap>
    );
  };

  // ── SCREEN 26: REPORTS, HISTORY & FEEDBACK ────────────
  const S26 = () => {
    const [tab, setTab] = useState<'reports' | 'history' | 'feedback'>('reports');
    const [rating, setRating] = useState(0);
    const [feedbackText, setFeedbackText] = useState('');
    const [submitted, setSubmitted] = useState(false);

    return (
      <Wrap>
        <Header title="Reports & Summary" screen={26} onBack={() => go(25)} subtitle="Season wrap-up" />
        <div className="px-4 py-4 max-w-sm mx-auto space-y-4">
          {/* Wallet Summary */}
          <WalletCard wallet={wallet} onTap={() => {}} />

          {/* Tabs */}
          <div className="flex gap-2 bg-white rounded-2xl p-1.5" style={{ boxShadow: T.shadow.sm }}>
            {(['reports', 'history', 'feedback'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all"
                style={{ backgroundColor: tab === t ? T.gold : 'transparent', color: tab === t ? T.blue : '#9CA3AF', minHeight: 36 }}>
                {t === 'reports' ? '📊 Reports' : t === 'history' ? '📋 History' : '⭐ Feedback'}
              </button>
            ))}
          </div>

          {tab === 'reports' && (
            <motion.div {...anim.fade} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { l: 'Total Revenue', v: `₹${(form.saleAmount || 258000).toLocaleString('en-IN')}`, icon: DollarSign, color: T.green },
                  { l: 'Net Profit', v: `₹${((form.saleAmount || 258000) - 13330).toLocaleString('en-IN')}`, icon: TrendingUp, color: T.blue },
                  { l: 'Quantity Sold', v: `${form.quantity || '120'} Qtl`, icon: Package, color: T.goldDark },
                  { l: 'Token Earned', v: `${wallet.balance} TT`, icon: Coins, color: T.purple },
                ].map(x => (
                  <div key={x.l} className="bg-white rounded-2xl p-3 text-center" style={{ boxShadow: T.shadow.sm }}>
                    <x.icon className="w-5 h-5 mx-auto mb-1" style={{ color: x.color }} />
                    <p className="text-base font-black" style={{ color: T.blue }}>{x.v}</p>
                    <p className="text-xs text-gray-400">{x.l}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
                <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Achievements</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: '🌾', l: 'First Crop', d: 'Listed first crop' },
                    { icon: '🔗', l: 'Chain Pioneer', d: 'Minted first NFT' },
                    { icon: '💰', l: 'Trade Master', d: 'First trade complete' },
                    { icon: '⭐', l: 'Quality Star', d: 'Grade A achieved' },
                  ].map(a => (
                    <div key={a.l} className="p-3 rounded-xl text-center" style={{ backgroundColor: `${T.gold}12` }}>
                      <span className="text-2xl">{a.icon}</span>
                      <p className="text-xs font-bold mt-1 text-gray-700">{a.l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Gold onClick={() => {}}><Download className="w-5 h-5" /> Download Full Report</Gold>
              </div>
            </motion.div>
          )}

          {tab === 'history' && (
            <motion.div {...anim.fade} className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: T.shadow.sm }}>
              <div className="px-4 py-3 border-b border-gray-100">
                <h3 className="font-bold text-sm" style={{ color: T.blue, fontFamily: T.heading }}>Token History ({wallet.transactions.length})</h3>
              </div>
              {wallet.transactions.length === 0 ? (
                <div className="p-8 text-center">
                  <Coins className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-xs text-gray-400">No transactions yet. Start your journey!</p>
                </div>
              ) : (
                wallet.transactions.slice(0, 10).map((tx, i) => (
                  <div key={tx.id} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: tx.type === 'earned' ? `${T.green}20` : `${T.red}20` }}>
                      {tx.type === 'earned' ? <TrendingUp className="w-4 h-4" style={{ color: T.green }} /> : <TrendingDown className="w-4 h-4" style={{ color: T.red }} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-700 truncate">{tx.reason}</p>
                      <p className="text-xs text-gray-400">{tx.screen}</p>
                    </div>
                    <span className="text-xs font-black" style={{ color: tx.type === 'earned' ? T.green : T.red }}>
                      {tx.type === 'earned' ? '+' : '-'}{tx.amount}
                    </span>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {tab === 'feedback' && (
            <motion.div {...anim.fade} className="space-y-4">
              {!submitted ? (
                <>
                  <div className="bg-white rounded-2xl p-4" style={{ boxShadow: T.shadow.sm }}>
                    <h3 className="font-bold text-sm mb-3" style={{ color: T.blue, fontFamily: T.heading }}>Rate This Season</h3>
                    <p className="text-xs text-gray-400 mb-3">How was your experience with TRADIE?</p>
                    <div className="flex gap-2 justify-center mb-4">
                      {[1, 2, 3, 4, 5].map(n => (
                        <motion.button key={n} {...anim.tap} onClick={() => setRating(n)}
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: n <= rating ? T.gold : '#F3F4F6', minWidth: 48 }}>
                          <Star className="w-6 h-6" style={{ color: n <= rating ? T.goldDark : '#D1D5DB', fill: n <= rating ? T.goldDark : 'none' }} />
                        </motion.button>
                      ))}
                    </div>
                    <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)}
                      placeholder="Share your experience, suggestions, or issues..."
                      className="w-full px-3 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none resize-none"
                      style={{ minHeight: 96 }} />
                  </div>
                  <Gold onClick={() => { setSubmitted(true); addTokens(2, 'Season Feedback', 'Screen 26'); }} disabled={rating === 0}>
                    <ThumbsUp className="w-5 h-5" /> Submit Feedback
                  </Gold>
                </>
              ) : (
                <motion.div {...anim.slideUp} className="text-center p-6 bg-white rounded-2xl" style={{ boxShadow: T.shadow.sm }}>
                  <div className="text-4xl mb-3">🙏</div>
                  <h3 className="font-bold text-base mb-1" style={{ color: T.blue }}>Thank You!</h3>
                  <p className="text-xs text-gray-400">Your feedback helps TRADIE improve for every farmer.</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Season Wrap CTAs */}
          <div className="space-y-3">
            <Gold onClick={() => go(5)}>
              <Sprout className="w-5 h-5" /> Start Next Crop Season
            </Gold>
            <Ghost onClick={() => { setActiveNav('home'); go(4); }}>← Return to Dashboard</Ghost>
          </div>
        </div>
        <BottomNav active={activeNav} onNav={nav} />
      </Wrap>
    );
  };

  // ── RENDER ─────────────────────────────────────────────
  const screens: Record<number, React.ReactNode> = {
    1: <S1 />, 2: <S2 />, 3: <S3 />, 4: <S4 />, 5: <S5 />,
    6: <S6 />, 7: <S7 />, 8: <S8 />, 9: <S9 />, 10: <S10 />,
    11: <S11 />, 12: <S12 />, 13: <S13 />, 14: <S14 />, 15: <S15 />,
    16: <S16 />, 17: <S17 />, 18: <S18 />, 19: <S19 />, 20: <S20 />,
    21: <S21 />, 22: <S22 />, 23: <S23 />, 24: <S24 />, 25: <S25 />, 26: <S26 />,
  };

  return (
    <div className="relative max-w-sm mx-auto" style={{ minHeight: '100dvh' }}>
      {/* Token burst overlay */}
      <AnimatePresence>
        {showTokenAnim && (
          <motion.div {...anim.fade} className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <motion.div {...anim.burst} className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: T.gradientGold, boxShadow: '0 8px 32px rgba(244,208,63,0.55)' }}>
              <Coins className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen content */}
      <AnimatePresence mode="wait">
        <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
          {screens[screen] ?? <S4 />}
        </motion.div>
      </AnimatePresence>

      {/* Close button on screen 1 */}
      {onClose && screen === 1 && (
        <motion.button {...anim.tap} onClick={onClose}
          className="fixed top-4 right-4 z-50 w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center">
          <X className="w-5 h-5 text-gray-500" />
        </motion.button>
      )}
    </div>
  );
};

export default TRADIEProducerFlowPrototypeRefined;
