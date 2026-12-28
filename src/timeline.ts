export interface SceneDef {
  id: string;
  start: number;
  end: number;
  duration: number;
  badge?: string;
}

const s = (sec: number) => Math.round(sec * 30);

const RAW: Array<{id: string; startSec: number; endSec: number; badge?: string}> = [
  {id: '01-hook', startSec: 0, endSec: 31.15},
  {id: '02-impressions', startSec: 31.15, endSec: 79.2, badge: 'ধাপ ১ • Impressions'},
  {id: '03-ctr-thumbnail', startSec: 79.2, endSec: 122.58, badge: 'ধাপ ২ • CTR ও Thumbnail'},
  {id: '04-first-10s', startSec: 122.58, endSec: 161.95, badge: 'ধাপ ৩ • প্রথম ১০ সেকেন্ড'},
  {id: '05-retention', startSec: 161.95, endSec: 189.45, badge: 'ধাপ ৪ • Retention'},
  {id: '06-traffic-source', startSec: 189.45, endSec: 213.3, badge: 'ধাপ ৫ • Traffic Source'},
  {id: '07-internal-funnel', startSec: 213.3, endSec: 232.9, badge: 'ধাপ ৬ • পুরোনো → নতুন'},
  {id: '08-shorts-funnel', startSec: 232.9, endSec: 248.1, badge: 'ধাপ ৭ • Shorts'},
  {id: '09-when-to-change', startSec: 248.1, endSec: 291.4, badge: 'ধাপ ৮ • কখন বদলাবেন'},
  {id: '10-system', startSec: 291.4, endSec: 327.9, badge: 'আসল সিস্টেম'},
  {id: '11-checklist', startSec: 327.9, endSec: 378.64, badge: 'ফাইনাল চেকলিস্ট'},
  {id: '12-ending', startSec: 378.64, endSec: 393.1},
];

export const SCENES: Record<string, SceneDef> = Object.fromEntries(
  RAW.map((r) => {
    const start = s(r.startSec);
    const end = s(r.endSec);
    return [r.id, {id: r.id, start, end, duration: end - start, badge: r.badge}];
  })
);
