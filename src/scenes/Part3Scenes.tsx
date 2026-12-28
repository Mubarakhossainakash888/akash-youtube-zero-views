import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SceneShell} from '../components/SceneShell';
import {CheckIcon, CrossIcon, PopIn, TagPill} from '../components/Motion';
import {SfxPop, SfxTick, SfxWarning} from '../components/Sfx';
import {bn, COLORS} from '../theme';

/* Scene 9 (04:08.09–04:51.40, 1299f): Step 8 — When to Change Title/Thumbnail */
export const Scene09WhenToChange: React.FC = () => {
  return (
    <SceneShell badge="ধাপ ৮ • কখন বদলাবেন">
      <SfxPop at={14} volume={0.14} />
      <SfxPop at={255} volume={0.14} />
      <SfxPop at={465} volume={0.14} />
      <SfxWarning at={815} volume={0.16} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 30}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 56, color: COLORS.white}}>
            অন্তত <span style={{color: COLORS.yellow}}>২৪ ঘন্টা</span> অপেক্ষা করুন
          </div>
        </PopIn>

        <div style={{display: 'flex', flexDirection: 'column', gap: 22, width: 1320}}>
          {[
            {left: 'Impressions বাড়ছে + CTR < 3%', right: 'Thumbnail Test করুন', color: COLORS.yellow, at: 250},
            {left: 'Click ভালো + Duration কম', right: 'Hook ঠিক করুন', color: COLORS.blueBright, at: 460},
            {left: 'Impressions খুব কম', right: 'Topic / Title ঠিক করুন', color: COLORS.green, at: 630},
          ].map((row) => (
            <PopIn key={row.left} at={row.at}>
              <div style={{backgroundColor: COLORS.bgCard, border: `2.5px solid ${row.color}`, borderRadius: 22, padding: '24px 38px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{...bn, fontSize: 36, color: COLORS.white}}>{row.left}</span>
                <span style={{...bn, fontSize: 36, color: row.color}}>→ {row.right}</span>
              </div>
            </PopIn>
          ))}
        </div>

        <PopIn at={810}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, backgroundColor: COLORS.redSoft, border: `3px solid ${COLORS.red}`, borderRadius: 24, padding: '24px 44px'}}>
            <CrossIcon at={822} size={48} />
            <span style={{...bn, fontSize: 38, color: COLORS.white}}>ভিডিও Delete করে আবার Upload করবেন না!</span>
          </div>
        </PopIn>

        <PopIn at={1010}>
          <div style={{...bn, fontSize: 34, color: COLORS.yellow}}>
            একবারে শুধু একটা জিনিস বদলান → আবার সংখ্যা দেখুন
          </div>
        </PopIn>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 10 (04:51.40–05:27.90, 1095f): Real Experience & 3-Part System */
export const Scene10System: React.FC = () => {
  const steps = [
    {t: 'Impressions', at: 180},
    {t: 'Click (CTR)', at: 265},
    {t: 'Retention', at: 350},
    {t: 'আরও Impressions', at: 460},
  ];
  return (
    <SceneShell badge="আসল সিস্টেম">
      {steps.map((s) => <SfxTick key={s.t} at={s.at} volume={0.14} />)}
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 90px 0', gap: 40}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 60, color: COLORS.white, textAlign: 'center'}}>
            YouTube চ্যানেল ডাউন করে দেয় না!
          </div>
        </PopIn>

        <div style={{display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', justifyContent: 'center'}}>
          {steps.map((s, i) => (
            <React.Fragment key={s.t}>
              <PopIn at={s.at}>
                <div style={{backgroundColor: COLORS.greenSoft, border: `3px solid ${COLORS.green}`, borderRadius: 24, padding: '26px 36px', ...bn, fontSize: 38, color: COLORS.white}}>
                  {s.t}
                </div>
              </PopIn>
              {i < steps.length - 1 && <span style={{...bn, fontSize: 44, color: COLORS.green}}>→</span>}
            </React.Fragment>
          ))}
        </div>

        <PopIn at={560}>
          <div style={{...bn, fontSize: 66, color: COLORS.yellow}}>
            আসল খেলা: CTR + Retention
          </div>
        </PopIn>

        <div style={{display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center'}}>
          <TagPill text="Search অনুযায়ী Topic" color={COLORS.white} />
          <TagPill text="পরিষ্কার Title" color={COLORS.blueBright} />
          <TagPill text="বড় ও সহজ Thumbnail" color={COLORS.yellow} />
          <TagPill text="প্রথম ১০ সেকেন্ডে Hook" color={COLORS.green} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 11 (05:27.90–06:18.64, 1522f): Final Checklist */
export const Scene11Checklist: React.FC = () => {
  const qs = [
    {q: '১. মানুষ কি এই topic search করে?', at: 170},
    {q: '২. Title পড়ে কি ১ সেকেন্ডে বোঝা যায়?', at: 255},
    {q: '৩. Thumbnail মোবাইলে পড়া যায়?', at: 360},
    {q: '৪. প্রথম ১০ সেকেন্ডে সমস্যা + প্রতিশ্রুতি আছে?', at: 455},
    {q: '৫. পরের ভিডিও ঠিক করা আছে?', at: 590},
  ];
  return (
    <SceneShell badge="ফাইনাল চেকলিস্ট">
      {qs.map((x) => <SfxTick key={x.q} at={x.at} volume={0.13} />)}
      <SfxPop at={1010} volume={0.14} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 110px 0', gap: 22}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 54, color: COLORS.white, marginBottom: 4}}>
            Upload-এর আগে <span style={{color: COLORS.yellow}}>৫টি প্রশ্ন</span>
          </div>
        </PopIn>

        <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 1320}}>
          {qs.map((item) => (
            <PopIn key={item.q} at={item.at}>
              <div style={{backgroundColor: COLORS.bgCard, border: `2px solid ${COLORS.green}88`, borderRadius: 20, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 22}}>
                <CheckIcon at={item.at + 6} size={40} />
                <span style={{...bn, fontSize: 36, color: COLORS.white}}>{item.q}</span>
              </div>
            </PopIn>
          ))}
        </div>

        <PopIn at={1005} style={{display: 'flex', gap: 24, marginTop: 14}}>
          <TagPill text="Impressions কম → Topic/Title" color={COLORS.blueBright} />
          <TagPill text="Click কম → Thumbnail" color={COLORS.yellow} />
          <TagPill text="Duration কম → Hook" color={COLORS.redBright} />
        </PopIn>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 12 (06:18.64–06:33.10, 434f): Ending Question (right side kept clean for end screen) */
export const Scene12Ending: React.FC = () => {
  return (
    <SceneShell>
      <SfxPop at={20} volume={0.14} />
      <SfxPop at={115} volume={0.14} />
      <SfxPop at={235} volume={0.14} />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '0 100px',
          gap: 28,
          maxWidth: 1120,
        }}
      >
        <PopIn at={6}>
          <div style={{...bn, fontSize: 56, color: COLORS.white, lineHeight: 1.25}}>
            আপনার ভিডিওতে <span style={{color: COLORS.yellow}}>কোন সমস্যা বেশি?</span>
          </div>
        </PopIn>

        <div style={{display: 'flex', flexDirection: 'column', gap: 18, width: 780}}>
          {[
            {t: 'Impressions কম', at: 85},
            {t: 'Click কম', at: 120},
            {t: 'দর্শক তাড়াতাড়ি চলে যায়', at: 165},
          ].map((c) => (
            <PopIn key={c.t} at={c.at}>
              <div style={{backgroundColor: COLORS.bgCard, border: `2.5px solid ${COLORS.blueBright}`, borderRadius: 20, padding: '20px 34px', ...bn, fontSize: 38, color: COLORS.white}}>
                💬 {c.t}
              </div>
            </PopIn>
          ))}
        </div>

        <PopIn at={235}>
          <div style={{backgroundColor: COLORS.greenSoft, border: `2.5px solid ${COLORS.green}`, borderRadius: 20, padding: '20px 34px', ...bn, fontSize: 32, color: COLORS.white}}>
            AI কার্টুন ভিডিও টিউটোরিয়াল → <span style={{color: COLORS.yellow}}>Description-এ link</span>
          </div>
        </PopIn>
      </AbsoluteFill>
    </SceneShell>
  );
};
