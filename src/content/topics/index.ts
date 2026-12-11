import type { Topic } from '../types';
import { diabetes } from './diabetes';
import { hypertension } from './hypertension';
import { lipids } from './lipids';
import { heartFailure } from './heartfailure';
import { copd } from './copd';
import { asthma } from './asthma';
import { ckd } from './ckd';
import { hypothyroid, hyperthyroid } from './thyroid';
import { osteoporosis } from './osteoporosis';

export const TOPICS: Topic[] = [
  diabetes,
  hypertension,
  lipids,
  heartFailure,
  ckd,
  copd,
  asthma,
  hypothyroid,
  hyperthyroid,
  osteoporosis,
];

export const TOPIC: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const GROUPS = ['Cardiometabolic', 'Kidney', 'Lungs', 'Endocrine & Bone'] as const;
