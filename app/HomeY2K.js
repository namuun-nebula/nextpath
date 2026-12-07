"use client";
// v6-home
import React, { useState, useRef } from "react";
import Ipod from "./Ipod";
import ClosingWindow from "./ClosingWindow";
import { FlaskConical, Globe2, Briefcase, Palette, HeartPulse, Compass } from "lucide-react";

const AREAS = [
  { label: "STEM", query: "", Icon: FlaskConical, c: "#D9467F" },
  { label: "Нийгэм", query: "нийгэм", Icon: Globe2, c: "#E8873A" },
  { label: "Бизнес", query: "бизнес", Icon: Briefcase, c: "#3FA37F" },
  { label: "Урлаг", query: "урлаг", Icon: Palette, c: "#3E86C8" },
  { label: "Эрүүл мэнд", query: "био", Icon: HeartPulse, c: "#8268D0" },
  { label: "Бүгд", query: "", Icon: Compass, c: "#D4453B" },
];
const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const stamp = (d) => { if (!d) return null; const p = String(d).split(/[-./]/); return p.length >= 3 ? { day: Number(p[2]), month: Number(p[1]) } : null; };
const hide = (e) => { e.currentTarget.style.display = "none"; };
const Arrow = ({ color = "#fff", left }) => (
  <svg className="y2k-arw" viewBox="0 0 24 16" style={left ? { transform: "scaleX(-1)" } : undefined}><path d="M0 5h13V0l11 8-11 8v-5H0z" fill={color} /></svg>
);
const Tri = ({ up }) => (
  <svg viewBox="0 0 12 12" width="12" height="12"><path d={up ? "M6 1 11 10H1z" : "M6 11 1 2h10z"} fill="#E2332F" /></svg>
);
const Clip = ({ color, className }) => (
  <svg className={className} viewBox="0 0 32 28" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">
    <path d="M9 24V8a6 6 0 0 1 12 0v14a4 4 0 0 1-8 0V10" />
  </svg>
);

export default function HomeY2K({ opportunities, setView, openDetail, setCategoryFilter, setOriginFilter, setQueryFilter }) {
  const [pi, setPi] = useState(0);
  const [thumb, setThumb] = useState(0);
  const [heroOk, setHeroOk] = useState(true);
  const blogRef = useRef(null);
  const picks = (() => { const f = opportunities.filter((o) => o.featured); return f.length ? f : opportunities.slice(0, 3); })();
  const phoneOpp = picks[pi % picks.length];
  const live = opportunities.filter((o) => !o.deadline || days(o.deadline) >= 0);
  const latest = [...(live.length ? live : opportunities)].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  const soonCount = opportunities.filter((o) => o.deadline && days(o.deadline) >= 0 && days(o.deadline) <= 30).length;
  const goInterest = (q) => { setOriginFilter(null); setCategoryFilter(null); setQueryFilter(q || ""); setView("browse"); };
  const goAll = () => goInterest("");
  const scrollBlog = (d) => blogRef.current && blogRef.current.scrollBy({ top: d * 110, behavior: "smooth" });
  const onFeed = (e) => { const el = e.currentTarget; const max = el.scrollHeight - el.clientHeight; setThumb(max > 0 ? el.scrollTop / max : 0); };
  const prev = () => setPi((pi - 1 + picks.length) % picks.length);
  const next = () => setPi((pi + 1) % picks.length);
  const tile = (a, i) => (
    <button key={a.label} className="y2k-tile" style={{ backgroundColor: a.c }} onClick={() => goInterest(a.query)} title={a.label}>
      <img className="y2k-tile-img" src={"/friends/" + (i + 1) + ".jpg"} alt="" onError={hide} />
      <a.Icon size={42} className="y2k-tile-ic" />
      <span className="y2k-tile-name">{a.label}</span>
    </button>
  );

  return (
    <div className="y2k-home">
      <div className="y2k-main">
        <div className="y2k-left">
          <div className="y2k-brand">NextPath<sup>®</sup></div>
          <div className="y2k-strips">
            <div className="y2k-strip s0">{AREAS.slice(0, 3).map((a, i) => tile(a, i))}</div>
            <div className="y2k-strip s1">{AREAS.slice(3).map((a, i) => tile(a, i + 3))}</div>
          </div>
          <div className="y2k-back" onClick={goAll}>
            <span className="y2k-backtag"><Arrow left /></span>
            <span className="y2k-backtxt">бүх боломж<br />руу очих</span>
          </div>
        </div>

        <div className="y2k-blue">
          <div className="y2k-center">
            <div className="y2k-row">
              <div className="y2k-hero">
                <span className="hm-tape t1" /><span className="hm-tape t2" />
                <div className="y2k-art">
                  <img className="y2k-art-img" src="/hero.jpg" alt="" style={heroOk ? undefined : { display: "none" }} onError={() => setHeroOk(false)} />
                  {!heroOk && <p className="hm-art-line">Өөрт тохирох боломжоо ол.</p>}
                </div>
                <button className="y2k-check" onClick={goAll}>Дараагийн алхмаа эндээс <Arrow color="#E2442A" /></button>
              </div>
              <ClosingWindow items={latest} openDetail={openDetail} goAll={goAll} />
            </div>

            <div className="y2k-blog">
              <div className="y2k-holes"><i /><i /><i /><i /><i /></div>
              <Clip color="#9AA7B5" className="y2k-clip2" />
              <h2>Шинэ боломжууд</h2>
              <div className="y2k-feed" ref={blogRef} onScroll={onFeed}>
                {latest.map((o) => {
                  const s = stamp(o.deadline);
                  const n = o.deadline ? days(o.deadline) : null;
                  return (
                    <div key={o.id} className="hm-item" onClick={() => openDetail(o)}>
                      <div className="hm-item-main">
                        <div className="hm-item-title">{o.name}</div>
                        <div className="hm-item-sub">{o.type}{o.org ? " · " + o.org : ""}</div>
<div className="hm-item-desc">{o.description}</div>
                      </div>
                      {s && <div className="hm-item-when">{s.month + "-р сарын " + s.day}{n !== null && n >= 0 && <small>{n} хоног үлдсэн</small>}</div>}
                    </div>
                  );
                })}
              </div>
              <div className="y2k-arrows">
                <button onClick={() => scrollBlog(-1)} aria-label="дээш"><Tri up /></button>
                <div className="y2k-track"><i style={{ top: thumb * 54 + "px" }} /></div>
                <button onClick={() => scrollBlog(1)} aria-label="доош"><Tri /></button>
              </div>
              <Clip color="#1B9AAA" className="y2k-clip" />
              <button className="y2k-readall" onClick={goAll}>Бүгдийг үзэх <Arrow /></button>
            </div>
          </div>

          <Ipod items={latest} openDetail={openDetail} goAll={goAll} />
<div className="hm-phone" style={{ display: "none" }}>
            <svg className="hm-ph-svg" viewBox="0 0 300 640" aria-hidden="true">
              <defs>
                <linearGradient id="pnShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4FAFE" stopOpacity=".85" /><stop offset=".5" stopColor="#CFE6F5" stopOpacity=".6" /><stop offset="1" stopColor="#9CC7E4" stopOpacity=".7" /></linearGradient>
              </defs>
              <path d="M40 110C40 55 80 20 150 20C220 20 260 55 260 110L260 520C260 590 220 620 150 620C80 620 40 590 40 520Z" fill="url(#pnShell)" stroke="#fff" strokeWidth="4" />
              <path d="M46 112C46 66 84 30 150 30" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="4" strokeLinecap="round" />
              <path d="M44 150L44 500" fill="none" stroke="#7FB0D0" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
              <rect x="66" y="52" width="168" height="92" rx="44" fill="#fff" fillOpacity=".38" stroke="#fff" strokeWidth="2.5" />
              <circle cx="150" cy="66" r="3" fill="#5D86A8" fillOpacity=".7" /><circle cx="150" cy="78" r="3" fill="#5D86A8" fillOpacity=".7" /><circle cx="150" cy="90" r="3" fill="#5D86A8" fillOpacity=".7" /><circle cx="150" cy="102" r="3" fill="#5D86A8" fillOpacity=".7" />
              <rect x="108" y="114" width="84" height="20" rx="7" fill="#fff" fillOpacity=".6" stroke="#fff" strokeWidth="2" />
              <text x="150" y="128.5" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="11" letterSpacing="1.5" fill="#4C78A0">NextPath</text>
              <rect x="56" y="150" width="188" height="140" rx="22" fill="#5A7A8C" fillOpacity=".38" stroke="#fff" strokeWidth="3" />
            </svg>
            <div className="hm-lcd" onClick={() => openDetail(phoneOpp)}>
              <span className="hm-lcd-tick l" /><span className="hm-lcd-tick r" />
              <div className="hm-lcd-top">{(pi % picks.length) + 1}/{picks.length} МИНИЙ СОНГОЛТ</div>
              <div className="hm-lcd-name">{phoneOpp.name}</div>
              <div className="hm-lcd-bot"><span>{phoneOpp.type}</span><span>{phoneOpp.deadline && days(phoneOpp.deadline) >= 0 ? days(phoneOpp.deadline) + " хоног" : ""}</span></div>
            </div>
            <div className="hm-lower">
              <div className="hm-nav">
                <button className="hm-sk l" onClick={prev} aria-label="өмнөх">‹</button>
                <button className="hm-ok" onClick={() => openDetail(phoneOpp)} aria-label="нээх" />
                <button className="hm-sk r" onClick={next} aria-label="дараах">›</button>
              </div>
              <div className="hm-keys">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((d) => <span key={d} className="hm-key">{d}</span>)}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
