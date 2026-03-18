import { useState, useEffect, useRef, useCallback } from "react";

const rand = (min, max) => Math.random() * (max - min) + min;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const STARS = Array.from({ length: 160 }, (_, i) => ({
  id: i,
  x: rand(0, 100),
  y: rand(0, 65),
  r: rand(0.5, 2.5),
  delay: rand(0, 4),
  dur: rand(2, 5),
}));

const TULIP_CONFIGS = [
  { color: "#ff6eb4", x: 3,  scale: 0.8,  delay: 0   },
  { color: "#b06aff", x: 10, scale: 1.0,  delay: 0.4 },
  { color: "#ff8fd8", x: 18, scale: 0.88, delay: 0.8 },
  { color: "#7ecfff", x: 25, scale: 1.05, delay: 0.2 },
  { color: "#ff6eb4", x: 33, scale: 0.75, delay: 0.6 },
  { color: "#c084fc", x: 41, scale: 0.95, delay: 1.0 },
  { color: "#ff8fd8", x: 50, scale: 1.1,  delay: 0.3 },
  { color: "#7ecfff", x: 58, scale: 0.9,  delay: 0.7 },
  { color: "#b06aff", x: 66, scale: 1.0,  delay: 0.1 },
  { color: "#ff6eb4", x: 74, scale: 0.85, delay: 0.5 },
  { color: "#c084fc", x: 82, scale: 1.05, delay: 0.9 },
  { color: "#ff8fd8", x: 90, scale: 0.8,  delay: 0.3 },
  { color: "#7ecfff", x: 97, scale: 0.9,  delay: 0.6 },
];

function Tulip({ color, x, scale, delay, glowIntensity }) {
  const s = scale;
  const stemH = 100 * s;
  const fw = 38 * s;
  const fh = 58 * s;
  const cx = (fw + 24) / 2;
  const glowBlur = 6 + glowIntensity * 12;

  return (
    <div style={{
      position: "absolute", bottom: 0, left: `${x}%`,
      transform: "translateX(-50%)",
      animationDelay: `${delay}s`,
      animation: "tulipFloat 4s ease-in-out infinite",
      willChange: "transform",
    }}>
      <svg width={fw + 24} height={stemH + fh + 8} style={{ overflow: "visible", display: "block" }}>
        <defs>
          <filter id={`g${Math.round(x * 10)}`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation={glowBlur} result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <line x1={cx} y1={stemH + fh} x2={cx} y2={fh + 4}
          stroke="rgba(80,180,80,0.65)" strokeWidth={2.5 * s} strokeLinecap="round"/>
        <ellipse cx={cx + 11 * s} cy={fh + stemH * 0.45}
          rx={12 * s} ry={5 * s} fill="rgba(80,180,80,0.5)"
          transform={`rotate(-30,${cx + 11*s},${fh + stemH*0.45})`}/>
        <g filter={`url(#g${Math.round(x * 10)})`}>
          <ellipse cx={cx - fw*0.28} cy={fh*0.55} rx={fw*0.28} ry={fh*0.58}
            fill={color} opacity={0.88} transform={`rotate(-18,${cx-fw*0.28},${fh*0.55})`}/>
          <ellipse cx={cx + fw*0.28} cy={fh*0.55} rx={fw*0.28} ry={fh*0.58}
            fill={color} opacity={0.88} transform={`rotate(18,${cx+fw*0.28},${fh*0.55})`}/>
          <ellipse cx={cx} cy={fh*0.47} rx={fw*0.22} ry={fh*0.62} fill={color} opacity={0.95}/>
        </g>
      </svg>
    </div>
  );
}

function CoupleSilhouette({ glowLevel, onClick }) {
  const glow = 8 + glowLevel * 30;
  return (
    <div onClick={onClick} style={{
      cursor: "pointer", position: "relative",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      userSelect: "none", WebkitTapHighlightColor: "transparent",
    }}>
      <svg width="200" height="240" viewBox="0 0 200 240" style={{ overflow: "visible" }}>
        <defs>
          <filter id="cg" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation={glow} result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <radialGradient id="aura" cx="50%" cy="85%" r="55%">
            <stop offset="0%" stopColor={`rgba(255,140,220,${0.15+glowLevel*0.25})`}/>
            <stop offset="100%" stopColor="rgba(255,140,220,0)"/>
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="228" rx={75+glowLevel*22} ry="18" fill="url(#aura)"/>
        <g filter="url(#cg)">
          {/* Person 1 - dress */}
          <circle cx="82" cy="52" r="21" fill="rgba(12,8,30,0.96)"/>
          <path d="M64,44 Q60,30 67,20 Q72,12 82,10 Q92,10 96,19 Q100,28 97,40 Q108,37 106,50 Q112,57 102,64 Q99,53 95,50 Q91,62 87,67 Q83,70 79,64 Q75,57 73,67 Q69,72 65,63 Q61,53 64,44Z" fill="rgba(20,12,45,0.98)"/>
          <path d="M55,230 Q47,190 50,168 Q54,148 62,138 Q67,130 72,126 L74,96 Q72,80 76,72 Q80,64 86,64 Q92,64 94,72 Q97,80 96,96 L96,126 Q100,130 104,138 Q110,150 109,168 Q111,190 104,230Z" fill="rgba(12,8,30,0.96)"/>
          <path d="M55,230 Q47,205 50,185 Q70,196 109,185 Q112,205 104,230Z" fill="rgba(8,5,22,0.98)"/>
          {/* Person 2 - taller */}
          <circle cx="124" cy="46" r="23" fill="rgba(12,8,30,0.96)"/>
          <path d="M103,40 Q103,22 113,14 Q119,8 124,8 Q130,8 136,14 Q144,22 144,38 Q150,30 146,50 Q139,54 133,50 Q130,58 124,60 Q118,58 115,50 Q108,54 103,40Z" fill="rgba(20,12,45,0.98)"/>
          <path d="M94,230 Q93,185 96,162 Q99,144 108,132 Q113,122 118,118 L118,88 Q116,73 120,64 Q124,56 130,56 Q136,56 138,64 Q142,73 140,88 L140,118 Q145,122 150,132 Q157,145 156,163 Q156,185 148,230Z" fill="rgba(12,8,30,0.96)"/>
          {/* Joined hands */}
          <path d="M100,158 Q112,153 120,158 Q117,166 113,167 Q106,169 100,165Z" fill="rgba(255,180,210,0.4)"/>
          {glowLevel > 0.3 && (
            <g opacity={Math.min(1,(glowLevel-0.3)*2.5)}>
              <path d="M112,28 Q112,21 118,21 Q124,21 124,27 Q124,21 130,21 Q136,21 136,28 Q136,35 124,45 Q112,35 112,28Z"
                fill={`rgba(255,100,180,${0.5+glowLevel*0.5})`}/>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

function Ripple({ x, y, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 900); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{
      position: "fixed", left: x, top: y, transform: "translate(-50%,-50%)",
      pointerEvents: "none", zIndex: 100,
      animation: "rippleOut 0.9s ease-out forwards",
      width: 6, height: 6, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,160,220,0.7) 0%, rgba(160,100,255,0.3) 60%, transparent 100%)",
      boxShadow: "0 0 20px 8px rgba(255,140,220,0.4)",
    }}/>
  );
}

function ShootingStar({ x, y, angle, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1200); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{
      position: "fixed", left: `${x}%`, top: `${y}%`,
      width: 90, height: 2, borderRadius: 2,
      background: "linear-gradient(90deg, rgba(255,255,255,0.9), transparent)",
      transform: `rotate(${angle}deg)`,
      pointerEvents: "none", zIndex: 20,
      animation: "shootStar 1.2s ease-out forwards",
      boxShadow: "0 0 6px 2px rgba(255,255,255,0.5)",
    }}/>
  );
}

const ROMANTIC_LINES = [
  "You are my moonlight in the dark.",
  "Every star fell just to find you.",
  "In a garden of millions, I'd still choose you.",
  "You make every night feel like forever.",
  "My heart blooms wherever you are.",
  "With you, every moment is magic.",
];

export default function RomanticGarden() {
  const [coupleGlow, setCoupleGlow] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [messageIdx, setMessageIdx] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);
  const [customMsg, setCustomMsg] = useState("");
  const [section, setSection] = useState(0);
  const rippleId = useRef(0);
  const ssId = useRef(0);
  const glowTimer = useRef(null);

  useEffect(() => {
    const spawn = () => setShootingStars(ss => [
      ...ss, { id: ssId.current++, x: rand(10,70), y: rand(5,30), angle: rand(20,45) }
    ]);
    const interval = setInterval(spawn, rand(3500, 7000));
    return () => clearInterval(interval);
  }, []);

  const handleCoupleClick = useCallback(() => {
    setCoupleGlow(g => Math.min(1, g + 0.35));
    setShowMessage(true);
    setMessageIdx(i => (i + 1) % ROMANTIC_LINES.length);
    clearTimeout(glowTimer.current);
    glowTimer.current = setTimeout(() => setCoupleGlow(g => Math.max(0, g - 0.2)), 3000);
  }, []);

  const handleTap = useCallback((e) => {
    const touch = e.touches?.[0] || e;
    const x = touch.clientX ?? touch.pageX;
    const y = touch.clientY ?? touch.pageY;
    setRipples(r => [...r, { id: rippleId.current++, x, y }]);
  }, []);

  const scrollTo = (s) => {
    setSection(s);
    document.getElementById(`sec-${s}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background: #04020f;
          font-family: 'Cormorant Garamond', Georgia, serif;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }
        ::-webkit-scrollbar { display: none; }

        @keyframes twinkle {
          0%,100% { opacity:0.15; transform:scale(1); }
          50% { opacity:1; transform:scale(1.5); }
        }
        @keyframes tulipFloat {
          0%,100% { transform:translateX(-50%) rotate(-1.5deg) translateY(0); }
          50% { transform:translateX(-50%) rotate(1.5deg) translateY(-7px); }
        }
        @keyframes rippleOut {
          0% { width:6px; height:6px; opacity:1; }
          100% { width:160px; height:160px; opacity:0; }
        }
        @keyframes shootStar {
          0% { opacity:1; transform:translateX(0); }
          100% { opacity:0; transform:translateX(260px); }
        }
        @keyframes fadeInUp {
          from { opacity:0; transform:translateY(24px); }
          to { opacity:1; transform:translateY(0); }
        }
        @keyframes moonGlow {
          0%,100% { box-shadow:0 0 40px 18px rgba(200,180,255,0.2),0 0 90px 40px rgba(160,120,255,0.09); }
          50% { box-shadow:0 0 65px 30px rgba(220,200,255,0.28),0 0 130px 65px rgba(180,140,255,0.13); }
        }
        @keyframes pulseText {
          0%,100% { text-shadow:0 0 12px rgba(255,140,200,0.4),0 0 30px rgba(180,100,255,0.2); }
          50% { text-shadow:0 0 24px rgba(255,140,200,0.75),0 0 60px rgba(200,130,255,0.38); }
        }
        @keyframes heartBeat {
          0%,100% { transform:scale(1); }
          30% { transform:scale(1.2); }
          60% { transform:scale(0.93); }
        }
        @keyframes floatBounce {
          0%,100% { transform:translateX(-50%) translateY(0); }
          50% { transform:translateX(-50%) translateY(-8px); }
        }

        .snap-wrap { height:100dvh; overflow-y:scroll; scroll-snap-type:y mandatory; }
        .snap-sec { scroll-snap-align:start; height:100dvh; }

        /* Responsive tulip scaling */
        @media (min-width:768px) {
          .tulip-wrap { transform:scale(1.3) translateX(-38%); }
        }
        @media (min-width:1024px) {
          .tulip-wrap { transform:scale(1.6) translateX(-31%); }
        }

        .nav-dot {
          width:8px; height:8px; border-radius:50%;
          background:rgba(255,255,255,0.2); cursor:pointer;
          transition:all 0.3s; border:1px solid rgba(255,255,255,0.1);
        }
        .nav-dot.active {
          background:rgba(255,160,220,0.9);
          box-shadow:0 0 10px 3px rgba(255,140,200,0.5);
          width:10px; height:10px;
        }
        .romantic-input {
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,140,200,0.3);
          color:#ffe8f4;
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(1rem,3vw,1.2rem);
          padding:14px 22px;
          border-radius:40px;
          width:100%; outline:none; text-align:center;
          transition:border-color 0.3s,box-shadow 0.3s;
        }
        .romantic-input:focus {
          border-color:rgba(255,140,200,0.7);
          box-shadow:0 0 24px rgba(255,140,200,0.2);
        }
        .romantic-input::placeholder { color:rgba(255,180,220,0.35); }
      `}</style>

      {/* Ripples */}
      {ripples.map(r => (
        <Ripple key={r.id} x={r.x} y={r.y} onDone={() => setRipples(p => p.filter(x=>x.id!==r.id))}/>
      ))}
      {/* Shooting stars */}
      {shootingStars.map(s => (
        <ShootingStar key={s.id} x={s.x} y={s.y} angle={s.angle}
          onDone={() => setShootingStars(p => p.filter(x=>x.id!==s.id))}/>
      ))}

      {/* Nav dots */}
      <div style={{
        position:"fixed", right:20, top:"50%", transform:"translateY(-50%)",
        zIndex:200, display:"flex", flexDirection:"column", gap:12,
      }}>
        {[0,1,2].map(i => (
          <div key={i} className={`nav-dot${section===i?" active":""}`} onClick={() => scrollTo(i)}/>
        ))}
      </div>

      <div className="snap-wrap"
        onTouchStart={handleTap}
        onClick={handleTap}
        onScroll={(e) => {
          const h = e.target.clientHeight;
          setSection(clamp(Math.round(e.target.scrollTop / h), 0, 2));
        }}
      >

        {/* ── SECTION 0: HERO ── */}
        <section id="sec-0" className="snap-sec" style={{
          position:"relative", overflow:"hidden",
          background:"radial-gradient(ellipse at 50% 0%, #1e0d40 0%, #0b0524 45%, #04020f 100%)",
        }}>
          {/* Stars */}
          <svg style={{ position:"absolute",inset:0,width:"100%",height:"65%",pointerEvents:"none",zIndex:2 }} preserveAspectRatio="none">
            {STARS.map(s => (
              <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white"
                style={{ animation:`twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`, opacity:0.2 }}/>
            ))}
          </svg>

          {/* Moon */}
          <div style={{
            position:"absolute", top:"6%", left:"50%", transform:"translateX(-50%)",
            width:"clamp(70px,10vw,110px)", height:"clamp(70px,10vw,110px)",
            borderRadius:"50%",
            background:"radial-gradient(circle at 35% 38%, #fff9f0 0%, #e8d8ff 55%, #c4a8f8 100%)",
            animation:"moonGlow 5s ease-in-out infinite", zIndex:3,
          }}/>

          {/* Nebula */}
          <div style={{
            position:"absolute", inset:0, zIndex:1, pointerEvents:"none",
            background:`
              radial-gradient(ellipse at 20% 40%, rgba(140,80,220,0.08) 0%, transparent 55%),
              radial-gradient(ellipse at 80% 30%, rgba(80,140,220,0.07) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 70%, rgba(220,80,140,0.06) 0%, transparent 45%)
            `,
          }}/>

          {/* Ground fade */}
          <div style={{
            position:"absolute", bottom:0, left:0, right:0, height:"48%", zIndex:4,
            background:"linear-gradient(to top, #06021a 0%, #0a0428 55%, transparent 100%)",
          }}/>

          {/* Tulips */}
          <div style={{
            position:"absolute", bottom:0, left:0, right:0,
            height:"clamp(180px,30vh,280px)", zIndex:5,
          }}>
            {TULIP_CONFIGS.map((t,i) => (
              <Tulip key={i} {...t} glowIntensity={coupleGlow * 0.5 + 0.1}/>
            ))}
          </div>

          {/* Couple — responsive sizing */}
          <div style={{
            position:"absolute",
            bottom:"clamp(10%,15vh,18%)",
            left:"50%", transform:"translateX(-50%)",
            zIndex:10,
            scale:"clamp(0.8,1.5vw + 0.6,1.4)",
          }}>
            <CoupleSilhouette glowLevel={coupleGlow} onClick={handleCoupleClick}/>
          </div>

          {/* Title */}
          <div style={{
            position:"absolute", top:"17%", left:"50%", transform:"translateX(-50%)",
            zIndex:12, textAlign:"center", whiteSpace:"nowrap",
            animation:"fadeInUp 1s 0.5s both",
          }}>
            <h1 style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:"clamp(1.8rem,5vw,3.2rem)",
              color:"rgba(255,230,245,0.93)", fontWeight:400,
              letterSpacing:"0.1em",
              textShadow:"0 0 30px rgba(220,160,255,0.55),0 0 65px rgba(255,120,200,0.22)",
            }}>For You</h1>
            <div style={{
              marginTop:6, color:"rgba(200,160,230,0.58)",
              fontSize:"clamp(0.65rem,1.5vw,0.85rem)",
              letterSpacing:"0.32em", textTransform:"uppercase",
            }}>a garden in moonlight</div>
          </div>

          {/* Message popup */}
          {showMessage && (
            <div style={{
              position:"absolute", top:"22%", left:"50%", transform:"translateX(-50%)",
              zIndex:13, width:"min(82vw, 380px)", textAlign:"center",
              animation:"fadeInUp 0.5s ease both", pointerEvents:"none",
            }}>
              <div style={{
                background:"rgba(18,8,42,0.75)", backdropFilter:"blur(14px)",
                border:"1px solid rgba(255,140,200,0.2)", borderRadius:22,
                padding:"clamp(14px,3vw,22px) clamp(18px,4vw,28px)",
                boxShadow:"0 0 40px rgba(200,100,255,0.15),0 0 80px rgba(255,100,200,0.08)",
              }}>
                <p style={{
                  fontSize:"clamp(1.2rem,3.5vw,1.6rem)",
                  color:"#ffe4f4", fontFamily:"'Playfair Display',serif",
                  fontStyle:"italic", lineHeight:1.45,
                  animation:"pulseText 3s ease-in-out infinite",
                }}>
                  {ROMANTIC_LINES[messageIdx]}
                </p>
              </div>
            </div>
          )}

          {/* Tap hint */}
          {!showMessage && (
            <div style={{
              position:"absolute", bottom:"5%", left:"50%",
              animation:"floatBounce 2s ease-in-out infinite, fadeInUp 1s 2s both",
              zIndex:11, textAlign:"center",
            }}>
              <div style={{
                color:"rgba(255,180,220,0.5)", fontSize:"clamp(0.7rem,2vw,0.82rem)",
                letterSpacing:"0.2em", textTransform:"uppercase",
                fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
              }}>tap the couple</div>
            </div>
          )}

          {/* Scroll arrow */}
          {showMessage && (
            <div onClick={() => scrollTo(1)} style={{
              position:"absolute", bottom:"3%", left:"50%", transform:"translateX(-50%)",
              zIndex:13, cursor:"pointer",
              animation:"floatBounce 2s ease-in-out infinite",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12l7 7 7-7" stroke="rgba(255,160,220,0.65)" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
          )}
        </section>

        {/* ── SECTION 1: MESSAGE ── */}
        <section id="sec-1" className="snap-sec" style={{
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          position:"relative", overflow:"hidden",
          background:"radial-gradient(ellipse at 50% 50%, #130929 0%, #06021a 100%)",
          padding:"clamp(28px,5vw,60px) clamp(24px,6vw,80px)",
        }}>
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:`
              radial-gradient(ellipse at 25% 60%, rgba(180,80,255,0.09) 0%, transparent 55%),
              radial-gradient(ellipse at 75% 35%, rgba(255,80,160,0.08) 0%, transparent 50%)
            `,
          }}/>
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:1}}>
            {STARS.slice(0,70).map(s => (
              <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r*0.8} fill="white"
                style={{ animation:`twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`, opacity:0.12 }}/>
            ))}
          </svg>

          <div style={{ position:"relative", zIndex:10, maxWidth:"min(90vw,520px)", textAlign:"center" }}>
            <div style={{ marginBottom:"clamp(20px,4vh,36px)", animation:"heartBeat 2.5s ease-in-out infinite", display:"inline-block" }}>
              <svg width="clamp(44px,7vw,64px)" height="clamp(40px,6.5vw,58px)" viewBox="0 0 52 48">
                <defs>
                  <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff6eb4"/>
                    <stop offset="100%" stopColor="#c084fc"/>
                  </linearGradient>
                  <filter id="hglow"><feGaussianBlur stdDeviation="3" result="b"/>
                    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                </defs>
                <path d="M26,44 Q2,28 2,16 Q2,4 12,4 Q18,4 22,9 Q24,12 26,14 Q28,12 30,9 Q34,4 40,4 Q50,4 50,16 Q50,28 26,44Z"
                  fill="url(#hg)" filter="url(#hglow)" opacity={0.9}/>
              </svg>
            </div>

            <h2 style={{
              fontFamily:"'Playfair Display',serif", fontStyle:"italic",
              fontSize:"clamp(1.6rem,4.5vw,2.8rem)",
              color:"#ffe4f4", fontWeight:400, lineHeight:1.35,
              marginBottom:"clamp(18px,3vh,28px)",
              animation:"pulseText 4s ease-in-out infinite",
            }}>
              Every moment with you is a poem I never want to finish.
            </h2>

            <p style={{
              fontSize:"clamp(1rem,2.5vw,1.25rem)",
              color:"rgba(220,170,240,0.72)", lineHeight:1.85, fontWeight:300,
              animation:"fadeInUp 1s 0.3s both",
            }}>
              In the quiet of night, under a sky full of stars, I find myself thinking of you — always you.
            </p>

            <div style={{ margin:"clamp(24px,4vh,36px) 0", height:1,
              background:"linear-gradient(90deg,transparent,rgba(255,140,200,0.4),transparent)" }}/>

            <p style={{
              fontFamily:"'Playfair Display',serif", fontStyle:"italic",
              fontSize:"clamp(1.1rem,3vw,1.45rem)",
              color:"rgba(200,150,240,0.8)",
              animation:"fadeInUp 1s 0.6s both",
            }}>
              You are the tulip that blooms in my midnight garden.
            </p>

            <button onClick={() => scrollTo(2)} style={{
              marginTop:"clamp(28px,5vh,48px)",
              padding:"clamp(12px,2vh,16px) clamp(28px,5vw,44px)",
              background:"rgba(255,255,255,0.04)",
              border:"1px solid rgba(255,140,200,0.35)", borderRadius:50,
              cursor:"pointer", fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(0.85rem,2vw,1rem)", letterSpacing:"0.22em",
              textTransform:"uppercase", color:"rgba(255,200,230,0.82)",
              boxShadow:"0 0 20px rgba(255,120,200,0.1)",
              transition:"all 0.3s", WebkitTapHighlightColor:"transparent",
            }}>Write your own ↓</button>
          </div>
        </section>

        {/* ── SECTION 2: CUSTOM ── */}
        <section id="sec-2" className="snap-sec" style={{
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          position:"relative", overflow:"hidden",
          background:"radial-gradient(ellipse at 50% 85%, #140a2a 0%, #04020f 100%)",
          padding:"clamp(28px,5vw,60px) clamp(24px,6vw,80px)",
        }}>
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:"radial-gradient(ellipse at 50% 100%, rgba(140,60,200,0.13) 0%, transparent 60%)",
          }}/>

          {/* Mini tulips at bottom */}
          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:130, pointerEvents:"none", zIndex:1 }}>
            {TULIP_CONFIGS.slice(0,8).map((t,i) => (
              <Tulip key={i} {...t} scale={(t.scale||1)*0.65} glowIntensity={0.12}/>
            ))}
          </div>

          <div style={{ position:"relative", zIndex:10, width:"min(90vw,480px)", textAlign:"center" }}>
            <div style={{
              marginBottom:"clamp(16px,3vh,28px)",
              fontFamily:"'Playfair Display',serif", fontStyle:"italic",
              fontSize:"clamp(0.95rem,2.5vw,1.15rem)",
              color:"rgba(220,170,240,0.65)", letterSpacing:"0.1em",
              animation:"fadeInUp 0.8s ease both",
            }}>Your words, your garden</div>

            <h2 style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:"clamp(1.4rem,4vw,2.2rem)",
              color:"#ffe4f4", fontWeight:400,
              marginBottom:"clamp(20px,4vh,32px)",
              textShadow:"0 0 25px rgba(255,140,200,0.35)",
            }}>Write Something Beautiful</h2>

            {/* Display card */}
            <div style={{
              minHeight:"clamp(80px,12vh,110px)",
              background:"rgba(18,8,42,0.65)", backdropFilter:"blur(14px)",
              border:"1px solid rgba(255,140,200,0.2)", borderRadius:20,
              padding:"clamp(16px,3vw,24px)", marginBottom:18,
              boxShadow:"0 0 40px rgba(180,80,255,0.1)",
            }}>
              {customMsg ? (
                <p style={{
                  fontFamily:"'Playfair Display',serif", fontStyle:"italic",
                  fontSize:"clamp(1.05rem,3vw,1.4rem)", color:"#ffe8f4", lineHeight:1.6,
                  animation:"pulseText 3s ease-in-out infinite",
                }}>"{customMsg}"</p>
              ) : (
                <p style={{
                  fontFamily:"'Cormorant Garamond',serif",
                  color:"rgba(180,130,210,0.38)", fontStyle:"italic",
                  fontSize:"clamp(0.9rem,2.5vw,1.05rem)",
                }}>Your message will appear here…</p>
              )}
            </div>

            <input
              className="romantic-input"
              type="text" maxLength={120}
              placeholder="Type a message for someone special…"
              value={customMsg}
              onChange={e => setCustomMsg(e.target.value)}
            />
            <div style={{ marginTop:10, color:"rgba(180,130,210,0.38)", fontSize:"0.75rem", letterSpacing:"0.15em" }}>
              {customMsg.length} / 120
            </div>

            <div style={{ marginTop:"clamp(24px,4vh,36px)", display:"flex", alignItems:"center", gap:12, color:"rgba(255,140,200,0.28)" }}>
              <div style={{ flex:1, height:1, background:"rgba(255,140,200,0.15)" }}/>
              <span style={{ fontSize:"1.1rem" }}>♡</span>
              <div style={{ flex:1, height:1, background:"rgba(255,140,200,0.15)" }}/>
            </div>

            <p style={{
              marginTop:"clamp(14px,2.5vh,22px)",
              fontStyle:"italic", color:"rgba(180,130,200,0.45)",
              fontSize:"clamp(0.82rem,2vw,0.92rem)", lineHeight:1.75,
            }}>
              Some feelings are too tender for daylight.<br/>
              This garden is yours — and theirs.
            </p>

            <button onClick={() => scrollTo(0)} style={{
              marginTop:"clamp(20px,4vh,32px)",
              padding:"clamp(11px,1.8vh,14px) clamp(24px,4vw,36px)",
              background:"rgba(255,255,255,0.04)",
              border:"1px solid rgba(200,140,255,0.3)", borderRadius:50,
              cursor:"pointer", fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(0.8rem,2vw,0.92rem)", letterSpacing:"0.18em",
              textTransform:"uppercase", color:"rgba(200,160,235,0.72)",
              WebkitTapHighlightColor:"transparent", transition:"all 0.3s",
            }}>↑ Back to the garden</button>
          </div>
        </section>

      </div>
    </>
  );
}
