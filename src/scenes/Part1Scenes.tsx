import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {SceneShell} from '../components/SceneShell';
import {
  AnimatedGraph,
  CheckIcon,
  CrossIcon,
  CursorClick,
  PopIn,
  TypedLine,
  ViewerDot,
  WarningTriangle,
} from '../components/Motion';
import {SfxClick, SfxPop, SfxTick, SfxWarning} from '../components/Sfx';
import {bn, COLORS} from '../theme';

/* Scene 1 (00:00–00:31.15, 935f): HOOK — Zero views shock */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const handDeg = interpolate(frame, [90, 220], [0, 360], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const showThree = frame >= 285;
  const showPromise = frame >= 595;

  return (
    <SceneShell accent={COLORS.red} silentEnter>
      <SfxWarning at={8} volume={0.16} />
      <SfxTick at={100} volume={0.13} />
      <SfxTick at={150} volume={0.13} />
      <SfxPop at={360} volume={0.15} />
      <SfxPop at={440} volume={0.15} />
      <SfxPop at={500} volume={0.15} />
      <SfxPop at={605} volume={0.15} />

      {/* Background falling graph */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 0.25}}>
        <AnimatedGraph
          width={1760}
          height={640}
          color={COLORS.red}
          start={4}
          duration={52}
          points={[
            [0, 0.22],
            [0.2, 0.26],
            [0.42, 0.45],
            [0.62, 0.62],
            [0.82, 0.85],
            [1, 0.92],
          ]}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 90px',
          gap: 32,
        }}
      >
        {!showThree ? (
          <>
            <PopIn at={0} distance={14} style={{display: 'flex', alignItems: 'center', gap: 28}}>
              <WarningTriangle size={96} />
              <div style={{...bn, fontSize: 132, color: COLORS.redBright, lineHeight: 1.0}}>
                0 <span style={{color: COLORS.white}}>VIEWS?</span>
              </div>
            </PopIn>

            <PopIn at={26}>
              <div style={{...bn, fontSize: 44, color: COLORS.textMuted}}>
                ভিডিও আপলোড করেছেন, কিন্তু কেউ দেখছে না!
              </div>
            </PopIn>

            {/* Clock + Calendar flipping while Views stays 0 */}
            <PopIn at={90} style={{display: 'flex', gap: 40, marginTop: 12}}>
              <div
                style={{
                  backgroundColor: COLORS.bgCard,
                  border: `2px solid ${COLORS.borderBlue}`,
                  borderRadius: 24,
                  padding: '24px 40px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                }}
              >
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="26" fill={COLORS.bgDeep} stroke={COLORS.yellow} strokeWidth="4" />
                  <line x1="32" y1="32" x2="32" y2="16" stroke={COLORS.white} strokeWidth="4" strokeLinecap="round" transform={`rotate(${handDeg} 32 32)`} />
                  <circle cx="32" cy="32" r="4" fill={COLORS.yellow} />
                </svg>
                <div style={{...bn, fontSize: 42, color: COLORS.white}}>১ ঘন্টা গেল</div>
              </div>

              <PopIn at={140}>
                <div
                  style={{
                    backgroundColor: COLORS.bgCard,
                    border: `2px solid ${COLORS.red}`,
                    borderRadius: 24,
                    padding: '24px 40px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                  }}
                >
                  <div style={{width: 58, height: 58, borderRadius: 12, backgroundColor: COLORS.red, display: 'flex', alignItems: 'center', justifyContent: 'center', ...bn, fontSize: 32, color: COLORS.white}}>
                    ১
                  </div>
                  <div style={{...bn, fontSize: 42, color: COLORS.white}}>১ দিন গেল — Views: <span style={{color: COLORS.redBright}}>0</span></div>
                </div>
              </PopIn>
            </PopIn>
          </>
        ) : !showPromise ? (
          <>
            <PopIn at={285}>
              <div style={{...bn, fontSize: 66, color: COLORS.white, textAlign: 'center'}}>
                সমস্যা বেশিরভাগ সময় <span style={{color: COLORS.yellow}}>৩ জায়গায়</span>
              </div>
            </PopIn>
            <div style={{display: 'flex', gap: 36, width: '100%', maxWidth: 1560, justifyContent: 'center', marginTop: 12}}>
              {[
                {num: '১', title: 'খুঁজে পাচ্ছে না', sub: 'Impressions কম', at: 358},
                {num: '২', title: 'Click করছে না', sub: 'Thumbnail দুর্বল', at: 438},
                {num: '৩', title: 'প্রথমেই চলে যাচ্ছে', sub: 'Hook দুর্বল', at: 498},
              ].map((c) => (
                <PopIn key={c.num} at={c.at} style={{flex: 1}}>
                  <div
                    style={{
                      backgroundColor: COLORS.bgCard,
                      border: `3px solid ${COLORS.red}`,
                      borderRadius: 28,
                      padding: '44px 32px',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        backgroundColor: COLORS.red,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...bn,
                        fontSize: 42,
                        color: COLORS.white,
                      }}
                    >
                      {c.num}
                    </div>
                    <div style={{...bn, fontSize: 44, color: COLORS.white}}>{c.title}</div>
                    <div style={{...bn, fontSize: 30, color: COLORS.redBright}}>{c.sub}</div>
                  </div>
                </PopIn>
              ))}
            </div>
          </>
        ) : (
          <>
            <PopIn at={595}>
              <div
                style={{
                  padding: '28px 66px',
                  borderRadius: 999,
                  backgroundColor: COLORS.greenSoft,
                  border: `3px solid ${COLORS.green}`,
                  ...bn,
                  fontSize: 78,
                  color: COLORS.white,
                }}
              >
                সমাধান <span style={{color: COLORS.green}}>ধাপে ধাপে</span>
              </div>
            </PopIn>
            <PopIn at={760}>
              <div style={{...bn, fontSize: 42, color: COLORS.yellow, textAlign: 'center'}}>
                কোনো মিথ্যে গ্যারান্টি না • আসল সংখ্যা দিয়ে সমাধান
              </div>
            </PopIn>
          </>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 2 (00:31.15–01:19.20, 1442f): Step 1 — Impressions */
export const Scene02Impressions: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame < 550 ? 0 : frame < 1010 ? 1 : 2;

  return (
    <SceneShell badge="ধাপ ১ • Impressions">
      <SfxClick at={110} volume={0.17} />
      <SfxWarning at={330} volume={0.15} />
      <SfxPop at={730} volume={0.14} />
      <SfxPop at={1020} volume={0.15} />
      <SfxPop at={1175} volume={0.15} />

      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 34}}>
        {phase === 0 && (
          <>
            <PopIn at={4}>
              <div style={{...bn, fontSize: 58, color: COLORS.white}}>
                আগে দেখুন <span style={{color: COLORS.yellow}}>Impressions</span> আছে কিনা
              </div>
            </PopIn>
            {/* Studio Analytics Panel */}
            <div style={{position: 'relative', display: 'flex', gap: 30, width: 1440, justifyContent: 'center'}}>
              {[
                {label: 'Impressions', val: '0 / খুব কম', bad: true},
                {label: 'CTR', val: '—', bad: false},
                {label: 'Avg. Duration', val: '—', bad: false},
              ].map((card, i) => (
                <div
                  key={card.label}
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.bgCard,
                    border: card.bad ? `4px solid ${COLORS.red}` : `2px solid ${COLORS.borderBlue}`,
                    borderRadius: 24,
                    padding: '38px 34px',
                    position: 'relative',
                  }}
                >
                  <div style={{...bn, fontSize: 32, color: COLORS.textMuted}}>{card.label}</div>
                  <div style={{...bn, fontSize: 58, color: card.bad ? COLORS.redBright : COLORS.white, marginTop: 10}}>{card.val}</div>
                  {i === 0 && <CursorClick x={240} y={100} clickAt={110} />}
                </div>
              ))}
            </div>

            {/* Funnel blocked */}
            <PopIn at={210} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 14}}>
              {[
                {t: 'Thumbnail দেখেছে', blocked: true},
                {t: 'Click করেছে', blocked: false},
                {t: 'ভিডিও দেখেছে', blocked: false},
              ].map((step, i) => (
                <React.Fragment key={step.t}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      backgroundColor: step.blocked ? COLORS.redSoft : COLORS.bgCard,
                      border: `2.5px solid ${step.blocked ? COLORS.red : COLORS.borderBlue}`,
                      borderRadius: 20,
                      padding: '22px 32px',
                    }}
                  >
                    {step.blocked && <CrossIcon at={325} size={36} />}
                    <span style={{...bn, fontSize: 34, color: COLORS.white}}>{step.t}</span>
                  </div>
                  {i < 2 && <span style={{...bn, fontSize: 44, color: COLORS.yellow}}>→</span>}
                </React.Fragment>
              ))}
            </PopIn>
          </>
        )}

        {phase === 1 && (
          <>
            <PopIn at={555}>
              <div style={{...bn, fontSize: 56, color: COLORS.white, textAlign: 'center'}}>
                নিজের পছন্দ না, <span style={{color: COLORS.yellow}}>দর্শকের Search</span> দেখুন
              </div>
            </PopIn>
            {/* Viewer Icons */}
            <PopIn at={610} style={{display: 'flex', gap: 26, alignItems: 'center'}}>
              {Array.from({length: 6}).map((_, i) => (
                <ViewerDot key={i} size={46} color={i % 2 === 0 ? COLORS.blueBright : COLORS.yellow} />
              ))}
            </PopIn>
            {/* Animated Search Bar */}
            <PopIn at={720}>
              <div
                style={{
                  width: 1180,
                  backgroundColor: '#0f172a',
                  border: `3px solid ${COLORS.blueBright}`,
                  borderRadius: 999,
                  padding: '26px 44px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                }}
              >
                <span style={{fontSize: 38, color: COLORS.blueBright}}>⌕</span>
                <span style={{...bn, fontSize: 40, color: COLORS.white}}>
                  <TypedLine text="YouTube ভিডিওতে Views আসছে না কেন" start={740} speed={0.55} />
                </span>
              </div>
            </PopIn>
          </>
        )}

        {phase === 2 && (
          <>
            <PopIn at={1015}>
              <div style={{...bn, fontSize: 56, color: COLORS.white}}>
                দুর্বল বনাম <span style={{color: COLORS.green}}>শক্তিশালী Title</span>
              </div>
            </PopIn>
            <div style={{display: 'flex', flexDirection: 'column', gap: 30, width: 1320}}>
              <PopIn at={1025}>
                <div
                  style={{
                    backgroundColor: COLORS.redSoft,
                    border: `3px solid ${COLORS.red}`,
                    borderRadius: 24,
                    padding: '32px 44px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                  }}
                >
                  <CrossIcon at={1040} size={50} />
                  <div>
                    <div style={{...bn, fontSize: 26, color: COLORS.redBright}}>দুর্বল Title (কেউ Search করবে না)</div>
                    <div style={{...bn, fontSize: 48, color: COLORS.white}}>আমার নতুন ভিডিও</div>
                  </div>
                </div>
              </PopIn>

              <PopIn at={1170}>
                <div
                  style={{
                    backgroundColor: COLORS.greenSoft,
                    border: `3px solid ${COLORS.green}`,
                    borderRadius: 24,
                    padding: '32px 44px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                  }}
                >
                  <CheckIcon at={1185} size={50} />
                  <div>
                    <div style={{...bn, fontSize: 26, color: COLORS.green}}>শক্তিশালী Search Title</div>
                    <div style={{...bn, fontSize: 46, color: COLORS.white}}>YouTube ভিডিওতে Views আসছে না কেন</div>
                  </div>
                </div>
              </PopIn>
            </div>
          </>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 3 (01:19.20–02:02.58, 1301f): Step 2 — CTR & Thumbnail */
export const Scene03CtrThumbnail: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame < 360 ? 0 : frame < 820 ? 1 : 2;
  const thumbScale = interpolate(frame, [590, 680], [1, 0.56], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <SceneShell badge="ধাপ ২ • CTR ও Thumbnail">
      <SfxPop at={16} volume={0.14} />
      <SfxPop at={370} volume={0.14} />
      <SfxPop at={440} volume={0.14} />
      <SfxPop at={830} volume={0.14} />
      <SfxPop at={960} volume={0.14} />

      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 36}}>
        {phase === 0 && (
          <>
            <PopIn at={4}>
              <div style={{...bn, fontSize: 58, color: COLORS.white}}>
                Impressions আছে, কিন্তু <span style={{color: COLORS.redBright}}>CTR কম!</span>
              </div>
            </PopIn>
            <div style={{display: 'flex', gap: 44, width: 1220}}>
              <div style={{flex: 1, backgroundColor: COLORS.greenSoft, border: `3px solid ${COLORS.green}`, borderRadius: 26, padding: 44, textAlign: 'center'}}>
                <div style={{...bn, fontSize: 34, color: COLORS.textMuted}}>Impressions</div>
                <div style={{...bn, fontSize: 64, color: COLORS.green, marginTop: 12}}>আছে ✓</div>
              </div>
              <div style={{flex: 1, backgroundColor: COLORS.redSoft, border: `3px solid ${COLORS.red}`, borderRadius: 26, padding: 44, textAlign: 'center'}}>
                <div style={{...bn, fontSize: 34, color: COLORS.textMuted}}>Click Through Rate</div>
                <div style={{...bn, fontSize: 64, color: COLORS.redBright, marginTop: 12}}>কম ✗</div>
              </div>
            </div>
            <PopIn at={190}>
              <div style={{...bn, fontSize: 42, color: COLORS.yellow}}>
                সমস্যা: Title ও Thumbnail-এ!
              </div>
            </PopIn>
          </>
        )}

        {phase === 1 && (
          <>
            <PopIn at={365}>
              <div style={{...bn, fontSize: 54, color: COLORS.white}}>দুর্বল বনাম শক্তিশালী Thumbnail</div>
            </PopIn>
            <div style={{display: 'flex', gap: 44, alignItems: 'center'}}>
              {/* Weak Thumbnail */}
              <div style={{width: 560, height: 320, borderRadius: 22, backgroundColor: '#334155', border: `4px solid ${COLORS.red}`, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{...bn, fontSize: 22, color: '#cbd5e1'}}>আজকে আমরা দেখবো কিভাবে ইউটিউব ভিডিওর ভিউজ...</span>
                  <CrossIcon at={395} size={42} />
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
                  <div style={{width: 56, height: 56, borderRadius: '50%', backgroundColor: '#64748b'}} />
                  <div style={{...bn, fontSize: 22, color: '#94a3b8'}}>পড়া যাচ্ছে না!</div>
                </div>
              </div>

              {/* Strong Thumbnail (scales down to prove mobile readability) */}
              <div style={{transform: `scale(${thumbScale})`, transformOrigin: 'center'}}>
                <div style={{width: 600, height: 340, borderRadius: 22, backgroundColor: '#091124', border: `5px solid ${COLORS.green}`, padding: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <div style={{...bn, fontSize: 78, color: COLORS.redBright, lineHeight: 1}}>0</div>
                    <div style={{...bn, fontSize: 64, color: COLORS.white, lineHeight: 1.05}}>VIEWS?</div>
                    <div style={{display: 'inline-block', marginTop: 14, padding: '6px 20px', borderRadius: 99, backgroundColor: COLORS.yellow, ...bn, fontSize: 26, color: '#091124'}}>
                      সমাধান
                    </div>
                  </div>
                  <WarningTriangle size={120} />
                </div>
              </div>
            </div>

            {/* 4 Rule Pills */}
            <div style={{display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center'}}>
              {['২–৪ শব্দ', 'একটা বড় মুখ', 'স্পষ্ট রং', 'Title repeat নয়'].map((r, i) => (
                <PopIn key={r} at={410 + i * 38}>
                  <div style={{backgroundColor: COLORS.bgCardAlt, border: `2px solid ${COLORS.yellow}`, borderRadius: 999, padding: '14px 32px', ...bn, fontSize: 32, color: COLORS.white}}>
                    ✓ {r}
                  </div>
                </PopIn>
              ))}
            </div>
          </>
        )}

        {phase === 2 && (
          <>
            <PopIn at={825}>
              <div style={{...bn, fontSize: 54, color: COLORS.white, textAlign: 'center'}}>
                Title আর Thumbnail <span style={{color: COLORS.yellow}}>একই কথা বলবে না</span>
              </div>
            </PopIn>
            <div style={{display: 'flex', gap: 40, width: 1380}}>
              <PopIn at={890} style={{flex: 1}}>
                <div style={{backgroundColor: COLORS.bgCard, border: `3px solid ${COLORS.blueBright}`, borderRadius: 28, padding: '44px 36px', textAlign: 'center'}}>
                  <div style={{...bn, fontSize: 32, color: COLORS.blueBright}}>Title বলবে</div>
                  <div style={{...bn, fontSize: 54, color: COLORS.white, marginTop: 14}}>বিষয়টা কী?</div>
                  <div style={{...bn, fontSize: 28, color: COLORS.textMuted, marginTop: 18}}>YouTube ভিডিওতে Views আসছে না কেন</div>
                </div>
              </PopIn>
              <PopIn at={955} style={{flex: 1}}>
                <div style={{backgroundColor: COLORS.bgCard, border: `3px solid ${COLORS.yellow}`, borderRadius: 28, padding: '44px 36px', textAlign: 'center'}}>
                  <div style={{...bn, fontSize: 32, color: COLORS.yellow}}>Thumbnail তৈরি করবে</div>
                  <div style={{...bn, fontSize: 54, color: COLORS.white, marginTop: 14}}>কৌতূহল!</div>
                  <div style={{...bn, fontSize: 44, color: COLORS.redBright, marginTop: 18}}>0 VIEWS?</div>
                </div>
              </PopIn>
            </div>
          </>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};

/* Scene 4 (02:02.58–02:41.95, 1181f): Step 3 — First 10 Seconds Hook */
export const Scene04First10s: React.FC = () => {
  const frame = useCurrentFrame();
  const isGood = frame >= 835;

  return (
    <SceneShell badge="ধাপ ৩ • প্রথম ১০ সেকেন্ড">
      <SfxWarning at={640} volume={0.14} />
      <SfxPop at={840} volume={0.15} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 100px 0', gap: 36}}>
        <PopIn at={4}>
          <div style={{...bn, fontSize: 58, color: COLORS.white}}>
            <span style={{color: COLORS.yellow}}>Intro পরে,</span> সমস্যা আগে!
          </div>
        </PopIn>

        {/* 10s Timeline bar */}
        <div style={{width: 1360, height: 34, borderRadius: 999, backgroundColor: '#1e293b', overflow: 'hidden', display: 'flex'}}>
          <div style={{width: '28%', backgroundColor: isGood ? COLORS.green : COLORS.red, display: 'flex', alignItems: 'center', justifyContent: 'center', ...bn, fontSize: 20, color: COLORS.white}}>
            প্রথম ১০ সেকেন্ড
          </div>
          <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', ...bn, fontSize: 18, color: COLORS.textDim}}>
            মূল ভিডিও →
          </div>
        </div>

        {/* Before / After Hook Card */}
        {!isGood ? (
          <div style={{display: 'flex', gap: 40, width: 1360, alignItems: 'center'}}>
            <div style={{flex: 1, backgroundColor: COLORS.redSoft, border: `3px solid ${COLORS.red}`, borderRadius: 28, padding: 44}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}>
                <CrossIcon at={60} size={46} />
                <span style={{...bn, fontSize: 38, color: COLORS.redBright}}>খারাপ Hook</span>
              </div>
              <div style={{...bn, fontSize: 36, color: COLORS.white, lineHeight: 1.45}}>
                “হ্যালো বন্ধুরা, আজকে আমরা একটা গুরুত্বপূর্ণ বিষয় নিয়ে আলোচনা করব...”
              </div>
              <div style={{...bn, fontSize: 28, color: COLORS.textMuted, marginTop: 22}}>
                → দর্শক সাথে সাথে বেরিয়ে যায়!
              </div>
            </div>
            <div style={{backgroundColor: COLORS.bgCard, borderRadius: 24, padding: 24, border: `2px solid ${COLORS.borderBlue}`}}>
              <AnimatedGraph width={420} height={240} color={COLORS.red} start={40} points={[[0, 0.15], [0.25, 0.65], [0.55, 0.8], [1, 0.9]]} />
            </div>
          </div>
        ) : (
          <div style={{display: 'flex', gap: 40, width: 1360, alignItems: 'center'}}>
            <div style={{flex: 1, backgroundColor: COLORS.greenSoft, border: `3px solid ${COLORS.green}`, borderRadius: 28, padding: 44}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}>
                <CheckIcon at={842} size={46} />
                <span style={{...bn, fontSize: 38, color: COLORS.green}}>ভালো Hook</span>
              </div>
              <div style={{...bn, fontSize: 42, color: COLORS.white, lineHeight: 1.35}}>
                “ভিডিও আপলোড করেও Views 0? সমস্যা ৩ জায়গায় — এখনই ঠিক করছি!”
              </div>
              <div style={{display: 'flex', gap: 14, marginTop: 24}}>
                {[0, 1, 2, 3, 4].map((i) => <ViewerDot key={i} color={COLORS.green} size={34} />)}
              </div>
            </div>
            <div style={{backgroundColor: COLORS.bgCard, borderRadius: 24, padding: 24, border: `2px solid ${COLORS.green}`}}>
              <AnimatedGraph width={420} height={240} color={COLORS.green} start={840} points={[[0, 0.2], [0.3, 0.26], [0.65, 0.3], [1, 0.34]]} />
            </div>
          </div>
        )}
      </AbsoluteFill>
    </SceneShell>
  );
};
