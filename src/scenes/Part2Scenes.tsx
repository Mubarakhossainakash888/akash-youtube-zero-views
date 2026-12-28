import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {SceneShell} from '../components/SceneShell';
import {
  AnimatedGraph,
  CrossIcon,
  CursorClick,
  PopIn,
  TagPill,
  ViewerDot,
  WarningTriangle,
} from '../components/Motion';
import {SfxClick, SfxPop} from '../components/Sfx';
import {bn, COLORS} from '../theme';

/* Scene 5 (02:41.95–03:09.45, 825f): Step 4 — Retention in the middle */
export const Scene05Retention: React.FC = () => {
  return (
    <SceneShell badge="ধাপ ৪ • Retention">
      <SfxPop at={130} volume={0.14} />
      <SfxPop at={240} volume={0.14} />
      <SfxPop at={360} volume={0.14} />
      <SfxPop at={620} volume={0.15} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 32}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 56, color: COLORS.white}}>
            প্রতি <span style={{color: COLORS.yellow}}>৩০–৬০ সেকেন্ডে</span> নতুন কিছু দিন
          </div>
        </PopIn>

        <div style={{display: 'flex', gap: 40, width: 1460, alignItems: 'center'}}>
          {/* Retention graph with dips */}
          <div style={{flex: 1.3, backgroundColor: COLORS.bgCard, border: `2px solid ${COLORS.borderBlue}`, borderRadius: 26, padding: 34}}>
            <div style={{...bn, fontSize: 28, color: COLORS.textMuted, marginBottom: 14}}>Audience Retention</div>
            <AnimatedGraph
              width={740}
              height={320}
              color={COLORS.blueBright}
              start={16}
              duration={80}
              points={[
                [0, 0.14],
                [0.18, 0.34],
                [0.32, 0.28],
                [0.52, 0.56],
                [0.68, 0.38],
                [0.86, 0.52],
                [1, 0.44],
              ]}
            />
          </div>

          <div style={{flex: 0.9, display: 'flex', flexDirection: 'column', gap: 20}}>
            {[
              {t: 'নতুন তথ্য / সংখ্যা', at: 128},
              {t: 'আসল উদাহরণ / ডেমো', at: 238},
              {t: 'Before / After তুলনা', at: 358},
              {t: 'পরের অংশে আসল কারণ ?', at: 618, highlight: true},
            ].map((item) => (
              <PopIn key={item.t} at={item.at}>
                <div
                  style={{
                    backgroundColor: item.highlight ? COLORS.yellowSoft : COLORS.bgCardAlt,
                    border: `2.5px solid ${item.highlight ? COLORS.yellow : COLORS.blueBright}`,
                    borderRadius: 20,
                    padding: '22px 30px',
                    ...bn,
                    fontSize: 34,
                    color: item.highlight ? COLORS.yellow : COLORS.white,
                  }}
                >
                  {item.t}
                </div>
              </PopIn>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 6 (03:09.45–03:33.30, 716f): Step 5 — Traffic Source Diagnosis */
export const Scene06TrafficSource: React.FC = () => {
  const sources = [
    {name: 'Search', desc: 'বেশি হলে → Topic demand আছে', color: COLORS.green, at: 80},
    {name: 'Suggested', desc: 'Click কম → Thumbnail দুর্বল', color: COLORS.yellow, at: 165},
    {name: 'Browse', desc: 'Views এলে → দুটোই কাজ করছে', color: COLORS.blueBright, at: 265},
    {name: 'Shorts', desc: 'নতুন দর্শক আনছে', color: COLORS.redBright, at: 365},
  ];

  return (
    <SceneShell badge="ধাপ ৫ • Traffic Source">
      <SfxPop at={82} volume={0.14} />
      <SfxPop at={168} volume={0.14} />
      <SfxPop at={268} volume={0.14} />
      <SfxPop at={368} volume={0.14} />
      <SfxPop at={520} volume={0.15} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 38}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 58, color: COLORS.white}}>
            Views <span style={{color: COLORS.yellow}}>কোথা থেকে আসছে?</span>
          </div>
        </PopIn>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, width: 1380}}>
          {sources.map((s) => (
            <PopIn key={s.name} at={s.at}>
              <div
                style={{
                  backgroundColor: COLORS.bgCard,
                  border: `3px solid ${s.color}`,
                  borderRadius: 26,
                  padding: '34px 40px',
                }}
              >
                <div style={{...bn, fontSize: 44, color: s.color}}>{s.name}</div>
                <div style={{...bn, fontSize: 32, color: COLORS.white, marginTop: 10}}>{s.desc}</div>
              </div>
            </PopIn>
          ))}
        </div>

        <PopIn at={515}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, backgroundColor: COLORS.redSoft, border: `3px solid ${COLORS.red}`, borderRadius: 22, padding: '20px 44px'}}>
            <WarningTriangle size={48} />
            <span style={{...bn, fontSize: 40, color: COLORS.white}}>সংখ্যা না দেখে আন্দাজে Title বদলাবেন না!</span>
          </div>
        </PopIn>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 7 (03:33.30–03:52.90, 588f): Step 6 — Pinned Comment, Description & End Screen */
export const Scene07InternalFunnel: React.FC = () => {
  return (
    <SceneShell badge="ধাপ ৬ • পুরোনো → নতুন">
      <SfxClick at={140} volume={0.16} />
      <SfxClick at={245} volume={0.16} />
      <SfxClick at={340} volume={0.16} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 34}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 54, color: COLORS.white}}>
            একটা ভিডিও একা নয় — <span style={{color: COLORS.green}}>পুরো চ্যানেল!</span>
          </div>
        </PopIn>

        <div style={{display: 'flex', alignItems: 'center', gap: 40, width: 1460}}>
          {/* Old popular video */}
          <div style={{position: 'relative', flex: 1, backgroundColor: COLORS.bgCard, border: `3px solid ${COLORS.blueBright}`, borderRadius: 26, padding: 34, display: 'flex', flexDirection: 'column', gap: 18}}>
            <div style={{...bn, fontSize: 32, color: COLORS.blueBright}}>পুরোনো ভিডিও (Views আছে)</div>
            <TagPill text="১. Pinned Comment-এ লিংক" color={COLORS.yellow} />
            <TagPill text="২. Description-এর একদম উপরে" color={COLORS.white} />
            <TagPill text="৩. End Screen-এ পরের ভিডিও" color={COLORS.green} />
            <CursorClick x={280} y={135} clickAt={140} />
            <CursorClick x={280} y={205} clickAt={245} />
            <CursorClick x={280} y={275} clickAt={340} />
          </div>

          <div style={{...bn, fontSize: 78, color: COLORS.green}}>→</div>

          {/* New video */}
          <PopIn at={290} style={{flex: 0.85}}>
            <div style={{backgroundColor: COLORS.greenSoft, border: `3px solid ${COLORS.green}`, borderRadius: 26, padding: 48, textAlign: 'center'}}>
              <div style={{...bn, fontSize: 42, color: COLORS.white}}>নতুন ভিডিও</div>
              <div style={{...bn, fontSize: 32, color: COLORS.green, marginTop: 14}}>দর্শক চলে আসছে!</div>
              <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24}}>
                {[0, 1, 2, 3].map((i) => <ViewerDot key={i} color={COLORS.green} size={36} />)}
              </div>
            </div>
          </PopIn>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 8 (03:52.90–04:08.09, 456f): Step 7 — Shorts Funnel */
export const Scene08ShortsFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const move = interpolate(frame, [90, 180], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <SceneShell badge="ধাপ ৭ • Shorts">
      <SfxPop at={20} volume={0.14} />
      <SfxPop at={165} volume={0.15} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 34}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 56, color: COLORS.white}}>
            Long Video → <span style={{color: COLORS.yellow}}>30s Shorts</span> → আরও দর্শক
          </div>
        </PopIn>

        <div style={{display: 'flex', alignItems: 'center', gap: 60}}>
          {/* 16:9 Long video */}
          <div style={{width: 560, height: 315, borderRadius: 24, backgroundColor: COLORS.bgCard, border: `3px solid ${COLORS.blueBright}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <div style={{...bn, fontSize: 38, color: COLORS.white}}>Long Video (16:9)</div>
            <div style={{...bn, fontSize: 28, color: COLORS.blueBright}}>Watch Time আনবে</div>
          </div>

          {/* Scissors arrow */}
          <div style={{transform: `translateX(${interpolate(move, [0, 1], [-14, 14])}px)`, textAlign: 'center'}}>
            <div style={{fontSize: 56, color: COLORS.yellow}}>✂</div>
            <div style={{...bn, fontSize: 26, color: COLORS.yellow}}>৩০ সেকেন্ড</div>
          </div>

          {/* 9:16 Vertical Shorts frame */}
          <PopIn at={110}>
            <div style={{width: 260, height: 460, borderRadius: 34, backgroundColor: COLORS.bgCardAlt, border: `4px solid ${COLORS.red}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 18}}>
              <div style={{...bn, fontSize: 32, color: COLORS.redBright}}>SHORTS</div>
              <div style={{...bn, fontSize: 44, color: COLORS.white, textAlign: 'center', lineHeight: 1.15}}>
                Views zero?
              </div>
              <div style={{...bn, fontSize: 22, color: COLORS.yellow, textAlign: 'center'}}>
                পুরো সমাধান Long Video-তে
              </div>
            </div>
          </PopIn>
        </div>

        <div style={{display: 'flex', gap: 36}}>
          <TagPill text="Shorts = নতুন দর্শক" color={COLORS.yellow} />
          <TagPill text="Long video = Watch time" color={COLORS.green} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
