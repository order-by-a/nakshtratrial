import { config } from 'dotenv';
config();

import '@/ai/flows/explain-potential-intrusion.ts';
import '@/ai/flows/automatically-retrain-model.ts';
import '@/ai/flows/summarize-detected-threats.ts';