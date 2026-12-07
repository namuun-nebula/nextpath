"use client";
import React, { useState, useRef, useEffect } from "react";
import { FlaskConical, Globe2, Briefcase, Palette, HeartPulse, Compass } from "lucide-react";

const AREAS = [
  { label: "STEM", query: "", Icon: FlaskConical },
  { label: "Нийгэм", query: "нийгэм", Icon: Globe2 },
  { label: "Бизнес", query: "бизнес", Icon: Briefcase },
  { label: "Урлаг", query: "урлаг", Icon: Palette },
  { label: "Эрүүл мэнд", query: "био", Icon: HeartPulse },
  { label: "Бүгд", query: "", Icon: Compass },
];
const TILE_BG = ["#BBD4FA", "#A9C8F8", "#C9DDFB", "#9DBFF6", "#B3CEF9", "#8FB6F3"];
const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const stamp = (d) => { if (!d) return null; const p = String(d).split(/[-./]/); return p.length >= 3 ? { day: Number(p[2]), month: Number(p[1]) } : null; };
const Arrow = ({ color = "#fff", left }) => (
  <svg viewBox="0 0 24 16" width="20" height="13" style={left ? { transform: "scaleX(-1)" } : undefined}><path d="M0 5h13V0l11 8-11 8v-5H0z" fill={color} /></svg>
);
const HeartIcon = ({ size = 22, color = "#F0556E" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}><path d="M12 21C5 16 2 12.5 2 9a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3.5-3 7-10 12z" fill={color} /></svg>
);
const Tri = ({ up }) => (
  <svg viewBox="0 0 12 12" width="12" height="12"><path d={up ? "M6 1 11 10H1z" : "M6 11 1 2h10z"} fill="#F0556E" /></svg>
);

export default function HomeBlue({ opportunities, setView, openDetail, setCategoryFilter, setOriginFilter, setQueryFilter }) {
  const [pi, setPi] = useState(0);
  const [pics, setPics] = useState({});
  const feedRef = useRef(null);

  useEffect(() => {
    ["hero", "friends/1", "friends/2", "friends/3", "friends/4", "friends/5", "friends/6"].forEach((k) => {
      const im = new window.Image();
      im.onload = () => setPics((p) => ({ ...p, [k]: true }));
      im.src = "/" + k + ".jpg";
    });
  }, []);

  const picks = (() => { const f = opportunities.filter((o) => o.featured); return f.length ? f : opportunities.slice(0, 3); })();
  const phoneOpp = picks[pi % picks.length];
  const live = opportunities.filter((o) => !o.deadline || days(o.deadline) >= 0);
  const latest = [...(live.length ? live : opportunities)].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  const soonCount = opportunities.filter((o) => o.deadline && days(o.deadline) >= 0 && days(o.deadline) <= 30).length;
  const go = (q) => { setOriginFilter(null); setCategoryFilter(null); setQueryFilter(q || ""); setView("browse"); };
  const scroll = (d) => feedRef.current && feedRef.current.scrollBy({ top: d * 110, behavior: "smooth" });
  const prev = () => setPi((pi - 1 + picks.length) % picks.length);
  const next = () => setPi((pi + 1) % picks.length);

  return (
    <div className="hb">
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Caveat:wght@600;700&display=swap');
        body:has(.hb){background:#4F86DE !important}
        body:has(.hb) .np-root{background:radial-gradient(circle,rgba(255,255,255,.22) 0 8px,transparent 8.8px) 0 0/30px 30px,#4F86DE !important}
        .hb{font-family:Nunito,system-ui,sans-serif;font-weight:700;color:#14274E;padding-bottom:50px;overflow-x:clip}
        .hb button{font-family:Nunito,system-ui,sans-serif;cursor:pointer;border:0;background:none;color:inherit;padding:0}
        .hb-main{display:grid;grid-template-columns:200px minmax(0,1fr);gap:22px;max-width:1240px;margin:24px auto 0;padding:0 16px}
        .hb-brand{font:700 3.4rem/1 Caveat,cursive;color:#fff;text-shadow:3px 3px 0 #14274E;margin-bottom:18px}
        .hb-strip{background:#fff;padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;box-shadow:3px 4px 0 rgba(20,39,78,.3);transform:rotate(-1.5deg)}
        .hb-tile{position:relative;aspect-ratio:3/4;display:flex;align-items:flex-end;justify-content:center;background-size:cover;background-position:center;overflow:hidden;border:2px solid #14274E}
        .hb-tile svg{position:absolute;top:26%;left:50%;transform:translateX(-50%);color:#14274E;opacity:.55}
        .hb-tile .nm{position:relative;width:100%;background:rgba(255,255,255,.92);font:800 .66rem Nunito,sans-serif;text-align:center;padding:3px 0;color:#14274E}
        .hb-back{margin-top:30px;display:flex;align-items:center;gap:10px;cursor:pointer}
        .hb-backtag{background:#F0556E;width:54px;height:42px;display:flex;align-items:center;justify-content:center;transform:rotate(-2deg);box-shadow:2px 2px 0 rgba(20,39,78,.35);flex:0 0 54px}
        .hb-backtxt{font:700 1.35rem/1.05 Caveat,cursive;color:#fff;text-shadow:1px 1px 0 #14274E}
        .hb-panel{position:relative;isolation:isolate;background:#A9C8F8;padding:28px 26px 52px;display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:26px;align-items:start;box-shadow:4px 6px 0 rgba(20,39,78,.3)}
        .hb-panel::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(circle,rgba(255,255,255,.5) 0 8px,transparent 8.8px) 0 0/30px 30px;-webkit-mask-image:linear-gradient(#000 0,rgba(0,0,0,.35) 50%,transparent 85%);mask-image:linear-gradient(#000 0,rgba(0,0,0,.35) 50%,transparent 85%)}
        .hb-center{display:flex;flex-direction:column;gap:38px;min-width:0}
        .hb-row{display:grid;grid-template-columns:1.55fr 1fr;gap:22px;align-items:start}
        .hb-pola{position:relative;background:#fff;padding:8px 8px 44px;box-shadow:3px 4px 0 rgba(20,39,78,.3);transform:rotate(-1.2deg)}
        .hb-tape{position:absolute;z-index:3;width:84px;height:26px;background:rgba(190,236,222,.85);box-shadow:0 1px 2px rgba(0,0,0,.25)}
        .hb-tape.a{left:-24px;top:8px;transform:rotate(-38deg)}
        .hb-tape.b{right:-24px;top:8px;transform:rotate(36deg)}
        .hb-art{min-height:250px;background-color:#5A92EA;background-size:cover;background-position:center;border:4px solid #14274E;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px}
        .np-root .hb h1{margin:0;font:900 clamp(1.9rem,3.8vw,2.8rem)/1.05 Nunito,system-ui,sans-serif;color:#fff;text-shadow:3px 3px 0 #14274E;text-align:center}
        .hb-artsub{margin:12px 0 0;font:800 .92rem Nunito,sans-serif;color:#fff;text-shadow:1px 1px 0 #14274E;text-align:center}
        .hb-look{position:absolute;right:14px;bottom:8px;display:flex;align-items:center;gap:8px;font:700 1.5rem Caveat,cursive;color:#F0556E}
        .hb-note{position:relative;background:#F2F7FF;padding:40px 18px 18px;box-shadow:3px 4px 0 rgba(20,39,78,.25);transform:rotate(1.5deg);margin:22px 0 0 14px}
        .hb-heart{position:absolute;left:-24px;top:-30px;width:56px;height:50px;transform:rotate(-8deg);filter:drop-shadow(1px 3px 1px rgba(0,0,0,.3))}
        .hb-heart i{display:block;width:56px;height:50px;clip-path:path("M28 48C9 33 0 22 0 12C0 5 5 0 12 0C19 0 25 4 28 9C31 4 37 0 44 0C51 0 56 5 56 12C56 22 47 33 28 48Z");background:radial-gradient(circle,rgba(255,255,255,.9) 0 1.1px,transparent 1.6px) 0 0/5px 5px,radial-gradient(circle,rgba(255,255,255,.6) 0 1px,transparent 1.5px) 2.5px 2.5px/5px 5px,linear-gradient(135deg,#9FC4FA,#3F7FE0)}
        .hb-n-title{font:900 1.05rem Nunito,sans-serif;color:#14274E}
        .hb-n-body{display:flex;align-items:center;gap:12px;margin:8px 0 12px}
        .hb-n-body b{font:900 3rem/1 Nunito,sans-serif;color:#F0556E}
        .hb-n-body span{font:800 .9rem/1.3 Nunito,sans-serif}
        .hb-n-btn{background:#F0556E;color:#fff !important;font:900 .85rem Nunito,sans-serif;padding:7px 16px;box-shadow:2px 2px 0 rgba(20,39,78,.35)}
        .hb-blog{position:relative;background:#fff;padding:12px 76px 46px 54px;box-shadow:3px 4px 0 rgba(20,39,78,.3)}
        .hb-holes{position:absolute;left:8px;top:14px;bottom:30px;display:flex;flex-direction:column;justify-content:space-between}
        .hb-holes i{display:block;width:19px;height:17px;background:#A9C8F8;box-shadow:inset 2px 2px 3px rgba(0,0,0,.35);border-radius:3px}
        .np-root .hb h2{margin:0 0 8px;font:900 1.5rem Nunito,system-ui,sans-serif;color:#2F6FD8;display:flex;align-items:center;gap:8px}
        .hb-feed{height:240px;overflow-y:auto;background:#E7F0FF;border-radius:24px;padding:6px 22px;scrollbar-width:none}
        .hb-feed::-webkit-scrollbar{display:none}
        .hb-item{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px dashed #A9C8F8;cursor:pointer}
        .hb-item:last-child{border-bottom:0}
        .hb-date{flex:0 0 62px;text-align:center;line-height:1}
        .hb-date b{display:block;font:700 2.1rem Caveat,cursive;color:#F0556E}
        .hb-date small{font:800 .68rem Nunito,sans-serif;color:#4b6591}
        .hb-main-txt{flex:1;min-width:0}
        .hb-it{font:800 .98rem Nunito,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .hb-is{font:700 .8rem Nunito,sans-serif;color:#4b6591;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .hb-left{flex:0 0 auto;font:800 .8rem Nunito,sans-serif;color:#2F6FD8}
        .hb-arrows{position:absolute;right:14px;top:46px;display:flex;flex-direction:column;gap:7px}
        .hb-arrows button{width:38px;height:38px;border:1px solid #2F6FD8;background:#fff;display:flex;align-items:center;justify-content:center}
        .hb-clip{position:absolute;left:20px;bottom:-14px;width:44px;height:40px;transform:rotate(-68deg);z-index:3}
        .hb-readall{position:absolute;left:52px;bottom:-20px;background:#F0556E;color:#fff !important;font:900 1.05rem Nunito,sans-serif;padding:10px 20px;box-shadow:2px 3px 0 rgba(20,39,78,.35);display:flex;align-items:center;gap:10px}
        .hb-phone{position:relative;width:290px;aspect-ratio:300/600;justify-self:center;margin-top:34px;transform:rotate(1.5deg);filter:drop-shadow(6px 8px 0 rgba(20,39,78,.3))}
        .hb-ph-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
        .hb-screen{position:absolute;left:16%;top:19.33%;width:68%;height:32%;background:#CFE2FC;border:3px solid #2F6FD8;overflow:hidden;display:flex;flex-direction:column;cursor:pointer}
        .hb-s-top{background:#2F6FD8;color:#fff;font:800 .62rem Nunito,sans-serif;padding:3px 8px;text-align:right;letter-spacing:.06em}
        .hb-s-title{background:#3F7FE0;color:#fff;font:900 1rem Nunito,sans-serif;text-align:center;padding:5px 0 7px}
        .hb-s-pic{position:relative;flex:1;margin:7px;border:2px solid #2F6FD8;background:#A9C8F8}
        .hb-s-type{position:absolute;left:6px;top:6px;background:#14274E;color:#fff;font:800 .58rem Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:2px 7px}
        .hb-s-name{position:absolute;left:0;right:0;bottom:0;background:rgba(20,39,78,.9);color:#fff;font:800 .74rem/1.25 Nunito,sans-serif;padding:6px 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        .hb-pb{position:absolute;top:66.33%;width:10%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#3F7FE0;color:#fff !important;font:900 15px Nunito,sans-serif;display:flex;align-items:center;justify-content:center;padding-bottom:2px}
        .hb-pb.l{left:36%}.hb-pb.r{left:64%}
        .hb-pb.m{left:50%;width:11%;background:#fff;border:2px solid #14274E}
        .hb-hearts{max-width:1240px;margin:28px auto 0;padding:0 16px;display:flex;justify-content:space-between}
        @media(max-width:980px){
          .hb-main{grid-template-columns:1fr}
          .hb-strip{grid-template-columns:repeat(3,1fr);transform:none}
          .hb-panel{grid-template-columns:1fr}
          .hb-row{grid-template-columns:1fr;gap:34px}
          .hb-note{margin-left:0}
          .hb-phone{margin:44px auto 0;transform:none}
        }
        @media(max-width:640px){
          .hb-main{padding:0 10px}
          .hb-panel{padding:18px 12px 44px}
          .hb-blog{padding:12px 16px 44px 42px}
          .hb-arrows{display:none}
          .hb-feed{padding:6px 14px;height:260px}
          .hb-pola,.hb-note{transform:none}
        }
      `}</style>

      <div className="hb-main">
        <div>
          <div className="hb-brand">NextPath</div>
          <div className="hb-strip">
            {AREAS.map((a, i) => {
              const k = "friends/" + (i + 1);
              const photo = pics[k];
              return (
                <button key={a.label} className="hb-tile" title={a.label} onClick={() => go(a.query)}
                  style={{ backgroundColor: TILE_BG[i], backgroundImage: photo ? "url(/" + k + ".jpg)" : undefined }}>
                  {!photo && <a.Icon size={32} />}
                  <span className="nm">{a.label}</span>
                </button>
              );
            })}
          </div>
          <div className="hb-back" onClick={() => go("")}>
            <span className="hb-backtag"><Arrow left /></span>
            <span className="hb-backtxt">бүх боломж<br />руу очих</span>
          </div>
        </div>

        <div className="hb-panel">
          <div className="hb-center">
            <div className="hb-row">
              <div className="hb-pola">
                <span className="hb-tape a" /><span className="hb-tape b" />
                <div className="hb-art" style={pics.hero ? { backgroundImage: "url(/hero.jpg)" } : undefined}>
                  <h1>Өөрт тохирох боломжоо ол.</h1>
                  <p className="hb-artsub">Монгол сурагчдад зориулсан боломжийн сан</p>
                </div>
                <button className="hb-look" onClick={() => go("")}>Харах <Arrow color="#F0556E" /></button>
              </div>
              <div className="hb-note">
                <span className="hb-heart"><i /></span>
                <div className="hb-n-title">Удахгүй хаагдана</div>
                <div className="hb-n-body"><b>{soonCount}</b><span>боломж,<br />30 хоногийн дотор</span></div>
                <button className="hb-n-btn" onClick={() => go("")}>Харах</button>
              </div>
            </div>

            <div className="hb-blog">
              <div className="hb-holes"><i /><i /><i /><i /><i /></div>
              <h2>Шинэ боломжууд <HeartIcon size={20} /></h2>
              <div className="hb-feed" ref={feedRef}>
                {latest.map((o) => {
                  const s = stamp(o.deadline);
                  const n = o.deadline ? days(o.deadline) : null;
                  return (
                    <div key={o.id} className="hb-item" onClick={() => openDetail(o)}>
                      <div className="hb-date">{s ? <><b>{s.day}</b><small>{s.month}-р сар</small></> : <b>★</b>}</div>
                      <div className="hb-main-txt">
                        <div className="hb-it">{o.name}</div>
                        <div className="hb-is">{o.type}{o.org ? " · " + o.org : ""}</div>
                      </div>
                      {n !== null && n >= 0 && <div className="hb-left">{n} хоног</div>}
                    </div>
                  );
                })}
              </div>
              <div className="hb-arrows">
                <button onClick={() => scroll(-1)} aria-label="дээш"><Tri up /></button>
                <button onClick={() => scroll(1)} aria-label="доош"><Tri /></button>
              </div>
              <svg className="hb-clip" viewBox="0 0 32 28" fill="none" stroke="#2F6FD8" strokeWidth="2.4" strokeLinecap="round"><path d="M9 24V8a6 6 0 0 1 12 0v14a4 4 0 0 1-8 0V10" /></svg>
              <button className="hb-readall" onClick={() => go("")}>Бүгдийг үзэх <Arrow /></button>
            </div>
          </div>

          <div className="hb-phone">
            <svg className="hb-ph-svg" viewBox="0 0 300 600" aria-hidden="true">
              <polygon points="208,56 214,16 248,16 248,56" fill="#14274E" />
              <path d="M20 94Q20 58 58 58L242 58Q280 58 280 94L280 470Q280 560 210 576L90 576Q20 560 20 470Z" fill="#3F7FE0" stroke="#1B3A8A" strokeWidth="4" />
              <path d="M32 112L32 450" fill="none" stroke="#A9C8F8" strokeWidth="5" strokeLinecap="round" opacity=".7" />
              <ellipse cx="210" cy="80" rx="30" ry="9" fill="#6FA3EE" stroke="#A9C8F8" strokeWidth="2" />
              <text x="38" y="90" style={{ font: "700 24px Caveat, cursive", fill: "#DDEBFF" }}>Миний утас</text>
              <rect x="36" y="104" width="228" height="216" rx="16" fill="#E7F0FF" stroke="#1B3A8A" strokeWidth="2" />
              <rect x="28" y="344" width="244" height="110" rx="52" fill="#5A92EA" stroke="#A9C8F8" strokeWidth="2" />
              <ellipse cx="150" cy="398" rx="56" ry="30" fill="#E7F0FF" stroke="#1B3A8A" strokeWidth="2" />
              {[488, 514, 540].map((y) => [110, 150, 190].map((x) => <circle key={x + "-" + y} cx={x} cy={y} r="8" fill="#E7F0FF" stroke="#1B3A8A" strokeWidth="1.5" />))}
            </svg>
            <div className="hb-screen" onClick={() => openDetail(phoneOpp)}>
              <div className="hb-s-top">ҮЗЭХ</div>
              <div className="hb-s-title">Миний сонголт!</div>
              <div className="hb-s-pic">
                <span className="hb-s-type">{phoneOpp.type}</span>
                <span className="hb-s-name">{phoneOpp.name}</span>
              </div>
            </div>
            <button className="hb-pb l" onClick={prev} aria-label="өмнөх">‹</button>
            <button className="hb-pb m" onClick={() => openDetail(phoneOpp)} aria-label="нээх" />
            <button className="hb-pb r" onClick={next} aria-label="дараах">›</button>
          </div>
        </div>
      </div>

      <div className="hb-hearts" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => <HeartIcon key={i} size={i % 3 === 0 ? 24 : 16} color={i % 2 ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.85)"} />)}
      </div>
    </div>
  );
}
