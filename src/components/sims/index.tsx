import { lazy } from 'react';

export const SIMS: Record<string, React.LazyExoticComponent<() => JSX.Element>> = {
  t2d: lazy(() => import('./T2DSim')),
  htn: lazy(() => import('./HTNSim')),
  lipids: lazy(() => import('./LipidSim')),
  hf: lazy(() => import('./HFSim')),
  ckd: lazy(() => import('./CKDSim')),
  copd: lazy(() => import('./COPDSim')),
  asthma: lazy(() => import('./AsthmaSim')),
  hypothyroid: lazy(() => import('./HypoSim')),
  hyperthyroid: lazy(() => import('./HyperSim')),
  osteo: lazy(() => import('./OsteoSim')),
};
