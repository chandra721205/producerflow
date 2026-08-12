/**
 * Tradie Token reward amounts. Direct port of source's `R` constant
 * (TRADIEProducerFlowPrototypeRefined.tsx, lines 138-142) — used by every
 * screen that calls `addToks()` via FlowContext.
 */
export const REWARDS = {
  signup: 50,
  login: 5,
  crop: 5,
  activity: 3,
  input: 2,
  service: 2,
  media: 3,
  quality: 10,
  harvest: 5,
  tokenize: 10,
  sampling: 10,
  trade: 20,
  logistics: 5,
  delivery: 5,
  payment: 15,
} as const;
