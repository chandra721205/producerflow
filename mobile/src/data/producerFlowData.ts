/**
 * Static reference data for the ProducerFlow screens (S1-S10 and beyond),
 * ported verbatim from TRADIEProducerFlowPrototypeRefined.tsx. Kept in one
 * shared module (rather than duplicated per-screen) since several screens
 * (S1/S2/S33 for LANGUAGES; S2 for ROLES; S5 for COMMODITIES/aiPrice; S6 for
 * SOIL_TYPES/WATER_SOURCES; S8 for ACTIVITY_TYPES; S9 for INPUT_CATEGORIES)
 * reference the same source arrays.
 */
import type { CommodityItem } from '../state/FlowContext';

// ─── LANGUAGES (source lines 46-54) ────────────────────────────
export interface LanguageOption {
  name: string;
  flag: string;
  nativeName: string;
}

export const LANGUAGES: Record<string, LanguageOption> = {
  EN: { name: 'English', flag: '\u{1F1EC}\u{1F1E7}', nativeName: 'English' },
  HI: { name: 'Hindi', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'हिंदी' },
  TE: { name: 'Telugu', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'తెలుగు' },
  TM: { name: 'Tamil', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'தமிழ்' },
  KN: { name: 'Kannada', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'ಕನ್ನಡ' },
  BN: { name: 'Bengali', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'বাংলা' },
  MR: { name: 'Marathi', flag: '\u{1F1EE}\u{1F1F3}', nativeName: 'मराठी' },
};

// ─── ROLES (source S2, lines ~350-359) ─────────────────────────
export interface RoleOption {
  id: string;
  icon: string;
  label: string;
  sub: string;
  color: string;
}

export const ROLES: RoleOption[] = [
  { id: 'producer', icon: '\u{1F33E}', label: 'Producer', sub: 'AI Lifecycle', color: '#27AE60' },
  { id: 'agent', icon: '\u{1F4E6}', label: 'Agent', sub: 'Commission', color: '#F39C12' },
  { id: 'buyer', icon: '\u{1F6D2}', label: 'Buyer', sub: 'Purchase', color: '#0066B3' },
  { id: 'transporter', icon: '\u{1F69B}', label: 'Transport', sub: 'Logistics', color: '#8B5CF6' },
  { id: 'storage', icon: '\u{1F3ED}', label: 'Storage', sub: 'Warehouse', color: '#EC4899' },
  { id: 'financial', icon: '\u{1F3E6}', label: 'Finance', sub: 'Loans & FPO', color: '#E74C3C' },
  { id: 'lab', icon: '\u{1F52C}', label: 'Quality Lab', sub: 'Testing', color: '#06B6D4' },
  { id: 'admin', icon: '⚙️', label: 'Admin', sub: 'System', color: '#6B7280' },
];

// ─── COMMODITIES + aiPrice (source lines 57-80) ────────────────
const RAW_COMMODITIES: { category: string; commodity: string; variety: string }[] = [
  { category: 'Cereals', commodity: 'Wheat', variety: 'HD2967' },
  { category: 'Cereals', commodity: 'Rice', variety: 'Basmati 1121' },
  { category: 'Cereals', commodity: 'Maize', variety: 'HQPM1' },
  { category: 'Pulses', commodity: 'Arhar', variety: 'Pusa 992' },
  { category: 'Pulses', commodity: 'Moong', variety: 'SML 668' },
  { category: 'Pulses', commodity: 'Chana', variety: 'JG 11' },
  { category: 'Oilseeds', commodity: 'Mustard', variety: 'Pusa Bold' },
  { category: 'Oilseeds', commodity: 'Groundnut', variety: 'JL 24' },
  { category: 'Oilseeds', commodity: 'Soybean', variety: 'JS 335' },
  { category: 'Spices', commodity: 'Turmeric', variety: 'Erode Local' },
  { category: 'Spices', commodity: 'Chilli', variety: 'Teja' },
  { category: 'Fruits', commodity: 'Mango', variety: 'Alphonso' },
  { category: 'Fruits', commodity: 'Banana', variety: 'Grand Naine' },
  { category: 'Vegetables', commodity: 'Potato', variety: 'Kufri Jyoti' },
  { category: 'Vegetables', commodity: 'Onion', variety: 'Bhima Kiran' },
  { category: 'Vegetables', commodity: 'Tomato', variety: 'Arka Rakshak' },
  { category: 'Mushrooms', commodity: 'Oyster', variety: 'Grey Oyster' },
];

export const COMMODITIES: CommodityItem[] = RAW_COMMODITIES.map(c => ({
  ...c,
  fullName: `${c.commodity} - ${c.variety}`,
  key: `${c.category}-${c.commodity}-${c.variety}`.toLowerCase().replace(/\s/g, ''),
}));

export const COMMODITY_CATEGORIES: string[] = [...new Set(COMMODITIES.map(c => c.category))];

/** Deterministic hash-based mock price. Direct port of source's `aiPrice()` (lines 77-80). */
export function aiPrice(name: string): string {
  const h = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const value = (h % 6800) + 1200;
  return `₹${value.toLocaleString('en-IN')}/qtl`;
}

// ─── SOIL / WATER (source S6, lines 567-568) ───────────────────
export const SOIL_TYPES: string[] = ['Black (Regur)', 'Red Laterite', 'Alluvial', 'Sandy Loam', 'Clay', 'Loam'];
export const WATER_SOURCES: string[] = ['Borewell', 'Canal', 'Rainwater', 'Drip Irrigation', 'Sprinkler', 'River'];

// ─── ACTIVITY TYPES (source S8, lines 83-99) ───────────────────
export interface ActivityType {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export const ACTIVITY_TYPES: ActivityType[] = [
  { id: 'sowing', label: 'Sowing', icon: '\u{1F331}', color: '#27AE60' },
  { id: 'transplanting', label: 'Transplanting', icon: '\u{1F33F}', color: '#16A085' },
  { id: 'irrigation', label: 'Irrigation', icon: '\u{1F4A7}', color: '#0066B3' },
  { id: 'fertilizer', label: 'Fertilizer', icon: '\u{1F9EA}', color: '#8E44AD' },
  { id: 'organic', label: 'Organic Input', icon: '\u{1F343}', color: '#27AE60' },
  { id: 'pesticide', label: 'Pesticide', icon: '\u{1F41B}', color: '#E74C3C' },
  { id: 'micronutrient', label: 'Micronutrients', icon: '⚗️', color: '#F39C12' },
  { id: 'growth', label: 'Growth Reg.', icon: '\u{1F4C8}', color: '#2980B9' },
  { id: 'harvest', label: 'Harvest', icon: '\u{1F33E}', color: '#F39C12' },
  { id: 'sorting', label: 'Sorting', icon: '\u{1F4E6}', color: '#7F8C8D' },
  { id: 'packing', label: 'Packing', icon: '\u{1F4EB}', color: '#95A5A6' },
  { id: 'storage', label: 'Storage', icon: '\u{1F3ED}', color: '#003E6D' },
  { id: 'transport', label: 'Transport', icon: '\u{1F69B}', color: '#E67E22' },
  { id: 'quality', label: 'Quality Check', icon: '✅', color: '#27AE60' },
  { id: 'custom', label: 'Custom', icon: '➕', color: '#BDC3C7' },
];

// ─── INPUT CATEGORIES (source S9, lines 102-113) ───────────────
export interface InputCategory {
  id: string;
  label: string;
  icon: string;
  items: string[];
}

export const INPUT_CATEGORIES: InputCategory[] = [
  { id: 'seeds', label: 'Seeds', icon: '\u{1F331}', items: ['Hybrid Seeds', 'Open-Pollinated', 'Certified Seeds'] },
  { id: 'seedlings', label: 'Seedlings', icon: '\u{1F33F}', items: ['Vegetable Seedlings', 'Fruit Saplings'] },
  { id: 'fertilizers', label: 'Fertilizers', icon: '\u{1F9EA}', items: ['Urea', 'DAP', 'MOP', 'NPK Complex'] },
  { id: 'organic', label: 'Organic', icon: '\u{1F343}', items: ['Vermicompost', 'FYM', 'Neem Cake'] },
  { id: 'bio', label: 'Bio Inputs', icon: '\u{1F9A0}', items: ['Rhizobium', 'PSB', 'Azospirillum'] },
  { id: 'pesticides', label: 'Pesticides', icon: '\u{1F41B}', items: ['Insecticide', 'Fungicide', 'Herbicide'] },
  { id: 'micronutrients', label: 'Micronutrients', icon: '⚗️', items: ['Zinc Sulphate', 'Boron', 'Iron'] },
  { id: 'irrigation', label: 'Irrigation', icon: '\u{1F4A7}', items: ['Drip Kit', 'Sprinkler', 'Pipes'] },
  { id: 'packaging', label: 'Packaging', icon: '\u{1F4E6}', items: ['PP Bags', 'Jute Bags', 'HDPE Bags'] },
  { id: 'lab', label: 'Lab Testing', icon: '\u{1F52C}', items: ['Soil Test', 'Water Test', 'Residue Test'] },
];
