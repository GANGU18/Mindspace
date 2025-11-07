import { config } from 'dotenv';
config();

import '@/ai/flows/ai-initial-coping-strategies.ts';
import '@/ai/flows/ai-suggest-professional-referral.ts';
import '@/ai/flows/ai-summarize-trends.ts';
import '@/ai/flows/summarize-peer-forum-content.ts';
import '@/ai/flows/ai-guided-coping-strategies.ts';
import '@/ai/flows/triage-support-requests.ts';