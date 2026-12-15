"use client";
import React, { useState, useEffect, useMemo, useDeferredValue } from "react";
import { DeskBar, BAR_CSS, LeftIcons, RightIcons } from "./DeskBar";

const CATS = ["Судалгаа", "Уралдаан", "Тэтгэлэг", "Дадлага", "Хичээл/Курс", "Сайн дурын ажил"];
const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const fmt = (d) => { const p = String(d).split(/[-./]/); return p[1] + "." + p[2]; };

const PAL = { K: "#000", W: "#fff", G: "#B5B5B5", O: "#FF5A1F", B: "#3A6EA5", L: "#A9CBEA", Y: "#F2C94C" };
const ICONS = {"flask": ["................", "......KKKK......", "......KWWK......", "......KWWK......", "......KWWK......", ".....KWWWWK.....", ".....KWWWWK.....", "....KWWWWWWK....", "....KWOOOOWK....", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KGOOOOOOGK...", "....KGGGGGGK....", ".....KKKKKK.....", "................"], "globe": ["................", ".....KKKKKK.....", "...KKLLLLLLKK...", "..KLLLLBLLLLLK..", ".KLLLBBBLLLLLLK.", ".KLLBBBBLLLBBLK.", "KLLLBBBBBLBBBLLK", "KLLBBBBBLLBBLLLK", "KLLLBBBBLLLLLLLK", "KLLLLBBLLLLBBLLK", ".KLLLLLLLLBBBLK.", ".KLLLBBLLLLBBLK.", "..KLLLBBLLLLLK..", "...KKLLLLLLKK...", ".....KKKKKK.....", "................"], "case": ["................", ".....KKKKKK.....", ".....K....K.....", ".....K....K.....", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOKKOOOOK..", "..KKKKKWWKKKKK..", "..KOOOOKKOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KGGGGGGGGGGK..", "..KKKKKKKKKKKK..", "................", "................"], "palette": ["................", "....KKKKKKKK....", "..KKWWWWWWWWKK..", ".KWWWWWWWWWWWWK.", "KWWOOWWWWWBBWWWK", "KWWOOWWWWWBBWWWK", "KWWWWWLLWWWWWWWK", "KWWWWWLLWWWWWWWK", ".KWWWWWWWWWKKWK.", ".KWWWWWWWWKWWWK.", "..KKWWWWWWKWWK..", "....KKKKKKKKK...", "................", "................", "................", "................"], "heart": ["................", "..KKKK....KKKK..", ".KOOOOKKKKOOOOK.", "KOWWOOOOOOOOOOOK", "KOWOOOOOOOOOOOOK", "KOOOOOOOOOOOOOOK", ".KOOOOOOOOOOOOK.", "..KOOOOOOOOOOK..", "...KOOOOOOOOK...", "....KOOOOOOK....", ".....KOOOOK.....", "......KOOK......", ".......KK.......", "................", "................", "................"], "doc": ["................", "...KKKKKKKK.....", "...KWWWWWWKK....", "...KWWWWWWKWK...", "...KWWWWWWKKKK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KKKKKKKKKKK..", "................", "................", "................"], "plus": ["................", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOWWWWWWOOK..", "..KOOWWWWWWOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOOOOOOOK..", "..KKKKKKKKKKKK..", "................", "................", "................", "................", "................"]};
function Pixel({ name, size = 48 }) {
  const paths = {};
  ICONS[name].forEach((row, y) => {
    let x = 0;
    while (x < 16) {
      const c = row[x];
      if (c === ".") { x++; continue; }
      let e = x;
      while (e < 16 && row[e] === c) e++;
      (paths[c] = paths[c] || []).push("M" + x + " " + y + "h" + (e - x) + "v1h-" + (e - x) + "z");
      x = e;
    }
  });
  return (<svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">{Object.entries(paths).map(([c, q]) => <path key={c} fill={PAL[c]} d={q.join("")} />)}</svg>);
}
const SIDE_CATS = [{ icon: "flask", label: "STEM", q: "topic:stem" }, { icon: "globe", label: "Нийгэм", q: "topic:social" }, { icon: "case", label: "Бизнес", q: "topic:business" }, { icon: "palette", label: "Урлаг", q: "topic:arts" }, { icon: "heart", label: "Эрүүл мэнд", q: "topic:health" }];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;700&display=swap');
${BAR_CSS}
body:has(.dp){background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B)) !important;overflow:auto}
body:has(.dp) .np-root{background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B)) !important}
body:has(.dp) .y2k-top,body:has(.dp) .np-footer{display:none !important}
.dp{min-height:100vh;font-family:Tahoma,Verdana,sans-serif;color:#000;background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B))}
.dp button{font-family:inherit;cursor:pointer;color:#000}
.dp-bar{position:sticky;top:0;z-index:50;height:28px;display:flex;align-items:center;gap:26px;padding:0 18px;background:#fff;border-bottom:1px solid #000;font-size:13px}
.dp-bar b{font:700 15px 'Pixelify Sans',sans-serif}
.dp-bar button{background:none;border:0;padding:0 4px;font-size:13px}
.dp-bar button:hover,.dp-bar button.on{background:#000;color:#fff}
.dp-wrap{max-width:1080px;margin:34px auto 60px;padding:0 16px}
.dp-win{position:relative;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888,5px 5px 0 rgba(0,0,0,.4)}
.dp-tb{position:relative;height:22px;margin:3px;background:repeating-linear-gradient(0deg,#fff 0 1px,#A8A8A8 1px 2px);border:1px solid #000;display:flex;align-items:center;justify-content:center}
.dp-cb{position:absolute;left:6px;top:3px;width:12px;height:12px;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888}
.dp-tt{padding:0 14px;background:#DDD;font:700 14px 'Pixelify Sans',sans-serif}
.dp-body{margin:0 3px 3px;padding:20px 24px}
.dp-st{display:flex;justify-content:space-between;margin:0 3px 3px;padding:3px 10px;border:1px solid #888;background:#DDD;font-size:12px}
.np-root .dp input[type=text],.np-root .dp input[type=url],.np-root .dp input[type=date],.np-root .dp select,.np-root .dp textarea{border:1px solid #000 !important;border-radius:0 !important;background:#fff !important;box-shadow:inset 2px 2px 0 #888 !important;font:14px Tahoma,Verdana,sans-serif;padding:7px 10px;box-sizing:border-box;outline:0;color:#000}
.dp-btn{height:30px;padding:0 22px;border:1px solid #000;border-radius:5px;background:#DDD;box-shadow:0 0 0 2px #fff,0 0 0 3px #000,inset 1px 1px 0 #fff,inset -1px -1px 0 #888;font-weight:700;font-size:13px}
.dp-btn:active{box-shadow:0 0 0 2px #fff,0 0 0 3px #000,inset 1px 1px 0 #888,inset -1px -1px 0 #fff}
.dp-tab{padding:5px 13px;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888;font-size:12.5px}
.dp-tab.on{background:#fff;box-shadow:inset 1px 1px 0 #888}
.dp-row2{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.dp-lab{font:700 12px 'Pixelify Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#444}
.dp-chk{display:flex;align-items:center;gap:6px;font-size:12.5px}
.dp-list{border:1px solid #000;background:#fff;box-shadow:inset 1px 1px 0 #888}
.dp-lh,.dp-r{display:grid;grid-template-columns:1fr 120px 64px 84px 100px 84px;gap:8px;align-items:center;padding:4px 10px;font-size:12.5px}
.dp-lh{background:#DDD;border-bottom:1px solid #000;font-weight:700;font-size:12px}
.dp-r{width:100%;border:0;background:#fff;text-align:left}
.dp-r:nth-child(even){background:#F1F1F1}
.dp-r small{display:block;color:#666;font-size:11px}
.dp-r.off{color:#8A8A8A}.dp-r.off small{color:#9A9A9A}
.dp-r:hover{background:#2B2D32;color:#fff}.dp-r:hover small{color:#dbe6f3}
.dp-empty{padding:30px;text-align:center;font-size:13px}
.dp-doc{background:#fff;border:1px solid #000;box-shadow:inset 2px 2px 0 #888;padding:26px 32px;font-size:15px;line-height:1.7}
.dp-doc h1{margin:0 0 6px;font:700 26px/1.2 Verdana,sans-serif;letter-spacing:-.02em}
.dp-doc p{margin:16px 0 0}.dp-doc .n{display:inline-block;width:24px;height:24px;margin-right:10px;border:2px solid #000;background:#FF5A1F;text-align:center;font:700 14px/20px 'Pixelify Sans',sans-serif}
.dp-eb{font:700 13px 'Pixelify Sans',sans-serif;letter-spacing:.12em;color:#FF5A1F;text-transform:uppercase;margin-bottom:10px}
.dp-f{margin-bottom:14px}.dp-f label{display:block;font:700 12px 'Pixelify Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;margin-bottom:5px}
.dp-f input,.dp-f select,.dp-f textarea{width:100%}
.dp-ok{display:flex;gap:16px;align-items:flex-start;padding:10px 4px}
.dp-ex{flex:none;width:36px;height:36px;border:2px solid #000;background:#FF5A1F;display:flex;align-items:center;justify-content:center;font:900 22px Verdana,sans-serif}

.dp-wrap{max-width:1600px;display:grid;grid-template-columns:112px minmax(0,1fr) 112px;gap:26px;margin:46px auto 60px;padding:0 20px}
.dp-side-l{grid-column:1;grid-row:1}.dp-main{grid-column:2;grid-row:1}.dp-side-r{grid-column:3;grid-row:1}
.dp-side{display:flex;flex-direction:column;gap:22px;align-items:center;padding-top:6px}
.dp-i{width:100px;text-align:center;font-size:12.5px;line-height:1.3;background:none;border:0;padding:0}
.dp-i span{display:inline-block;margin-top:4px;background:#fff;padding:1px 5px;border:1px solid #000}
.dp-i:hover span,.dp-i.on span{background:#000;color:#fff}
.dp-main{min-width:0;position:relative;isolation:isolate;margin-right:28px}
.dp-main::before,.dp-main::after{content:"";position:absolute;border:1px solid #000;background:repeating-linear-gradient(0deg,#fff 0 1px,#A8A8A8 1px 2px),#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888}
.dp-main::before{inset:-14px -14px 14px 14px;z-index:0}
.dp-main::after{inset:-28px -28px 28px 28px;z-index:-1}
.dp-win{z-index:1}
.dp-win.full{min-height:calc(100vh - 150px);display:flex;flex-direction:column}
.dp-win.full>.dp-body{flex:1}
.dp-doc{font-size:clamp(15px,1.5vw,19px);padding:clamp(20px,4vw,52px)}
.dp-doc h1{font-size:clamp(24px,3.4vw,44px)}
.dp-d2{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:24px;align-items:start}
.dp-d2 h1{margin:6px 0 8px;font:700 clamp(24px,3vw,38px)/1.15 Verdana,sans-serif;letter-spacing:-.02em}
.dp-meta{font-size:14px;color:#333}
.dp-lede{margin:14px 0 18px;font-size:15.5px;line-height:1.65}
.dp-acts{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:22px}
.dp-btn.go{background:#FF8A3D}
.dp-btn.off{opacity:.55}
.dp-facts{border:1px solid #000;background:#fff;box-shadow:inset 2px 2px 0 #888;font-size:13px}
.dp-facts>div{display:flex;justify-content:space-between;gap:12px;padding:6px 10px;border-bottom:1px solid #ddd}
.dp-facts>div:last-child{border-bottom:0}.dp-facts b{text-align:right}
.dp-rel{display:block;width:100%;text-align:left;padding:7px 10px;border:0;border-bottom:1px solid #ddd;background:#fff;font-size:13px}
.dp-rel:last-child{border-bottom:0}.dp-rel:hover{background:#2B2D32;color:#fff}
.dp-note{margin:0 0 14px;padding:12px 14px;background:#fff;border:1px solid #000;box-shadow:inset 2px 2px 0 #888}
.dp-note h3{margin:0 0 6px;font:700 13px 'Pixelify Sans',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#FF5A1F}
.dp-note p{margin:0;font-size:14.5px;line-height:1.6}
.dp-trust{font-size:12px;color:#444;margin-top:6px}
.dp-lk{background:none;border:0;padding:0;font-size:12px;text-decoration:underline}
@media (max-width:1100px){.dp-d2{grid-template-columns:1fr}}
.dp-main{animation:dkin .22s ease-out}
.np-root .dp select{max-width:230px;width:auto;text-overflow:ellipsis}
.dp-r span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dp-r span:first-child{white-space:normal}
.dp-pull{margin:26px 0 0;font:700 clamp(20px,2.4vw,30px)/1.3 Verdana,sans-serif;letter-spacing:-.02em}
.dp-cb{background:#FF8A3D}
.dp-x{display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;font:700 12px/1 Verdana,sans-serif;color:transparent}
.dp-x:hover,.dp-x:focus-visible{color:#000;background:#fff}
@media (max-width:1100px){.dp-x{width:22px;height:18px;top:1px;left:4px;font-size:14px;color:#000}}
@media (max-width:1100px){
  .dp-wrap{display:block;margin:18px auto 48px;padding:0 12px}
  .dp-side-l{display:none}
  .dp-side-r{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px 4px;margin-bottom:20px}
  .dp-i svg{width:40px;height:40px}.dp-i{width:82px}
  .dp-main{margin-right:0}.dp-main::before,.dp-main::after{display:none}
  .dp-win.full{min-height:0}
  .dp-bar{overflow-x:auto;white-space:nowrap;gap:16px}.dp-bar span{display:none}
  .dp-body{padding:16px 14px}
  .dp-lh,.dp-r{grid-template-columns:1fr 74px}
  .dp-lh span:nth-child(n+2):nth-child(-n+5),.dp-r span:nth-child(n+2):nth-child(-n+5){display:none}
}
`;

function Shell({ setView, active, onCat, children }) {
  const nav = [["home", "Нүүр"], ["browse", "Боломжууд"], ["about", "Бидний тухай"], ["add", "Боломж нэмэх"]];
  const left = [["doc", "Нүүр", "home"], ["globe", "Боломжууд", "browse"], ["doc", "Бидний тухай", "about"], ["plus", "Боломж нэмэх", "add"]];
  return (
    <div className="dp">
      <style suppressHydrationWarning>{CSS}</style>
      <DeskBar active={active} setView={setView} />
      <div className="dp-wrap">
        <div className="dp-side dp-side-l"><LeftIcons active={active} setView={setView} /></div>
        <div className="dp-side dp-side-r"><RightIcons onCat={onCat} /></div>
        <div className="dp-main">{children}</div>
      </div>
    </div>
  );
}
function Win({ title, full, onClose, children }) {
  useEffect(() => {
    if (!onClose) return;
    const k = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className={"dp-win" + (full ? " full" : "")}>
      <div className="dp-tb">
        {onClose ? <button className="dp-cb dp-x" onClick={onClose} aria-label="Хаах" title="Хаах (Esc)">×</button> : <span className="dp-cb" />}
        <span className="dp-tt">{title}</span>
      </div>
      {children}
    </div>
  );
}

const TOPICS = [
  { key: "stem", label: "STEM", words: ["инженер", "хими", "математик", "биолог", "эколог", "физик", "компьютер", "шинжлэх ухаан", "технолог", "хиймэл оюун", "stem", "science", "math", "engineer", "coding", "computer"] },
  { key: "social", label: "Нийгэм", words: ["нийгэм", "хууль", "олон улсын харилцаа", "улс төр", "түүх", "хүмүүнлэг", "social", "law", "politic", "history", "humanit", "policy"] },
  { key: "business", label: "Бизнес", words: ["бизнес", "эдийн засаг", "манлайлал", "санхүү", "стартап", "менежмент", "business", "econom", "finance", "startup", "leadership", "entrepreneur"] },
  { key: "arts", label: "Урлаг", words: ["урлаг", "дизайн", "хөгжим", "медиа", "зураг", "кино", "art", "design", "music", "film", "media", "creative"] },
  { key: "health", label: "Эрүүл мэнд", words: ["эрүүл", "анагаах", "сэтгэл", "биолог", "health", "medic", "psycholog", "nurs", "bio"] },
];
const parseCat = (s) => (s && String(s).startsWith("topic:") ? String(s).slice(6) : null);
const dkey = (o) => { const d = o.deadline ? days(o.deadline) : 9999; return d >= 0 ? d : 100000 - d; };

function Sel({ label, value, set, items }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => set(e.target.value)}>
      <option value="">{label}: бүгд</option>
      {items.map((i) => <option key={i} value={i}>{i}</option>)}
    </select>
  );
}

export function BrowseDesk({ opportunities, openDetail, setView, initialCategory, initialOrigin, initialQuery }) {
  const startTopic = parseCat(initialQuery);
  const [query, setQuery] = useState(startTopic ? "" : initialQuery || "");
  const [topic, setTopic] = useState(startTopic);
  const [type, setType] = useState(initialCategory || null);
  const [origin, setOrigin] = useState(initialOrigin || null);
  const [format, setFormat] = useState("");
  const [cost, setCost] = useState("");
  const [level, setLevel] = useState("");
  const [mnOnly, setMnOnly] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const [soonFirst, setSoonFirst] = useState(true);
  const dq = useDeferredValue(query);
  const all = opportunities || [];
  const uniq = (k) => [...new Set(all.map((o) => o[k]).filter(Boolean))];
  const applyCat = (c) => { const t = parseCat(c); if (t) setTopic((cur) => (cur === t ? null : t)); else setQuery(c || ""); };
  const reset = () => { setQuery(""); setTopic(null); setType(null); setOrigin(null); setFormat(""); setCost(""); setLevel(""); setMnOnly(false); setOpenOnly(false); setSoonFirst(true); };

  const list = useMemo(() => {
    const words = topic ? TOPICS.find((t) => t.key === topic).words : null;
    const terms = dq.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const out = all.filter((o) => {
      const text = [o.name, o.org, o.field, o.description, o.type].join(" ").toLowerCase();
      if (type && o.type !== type) return false;
      if (origin && o.origin !== origin) return false;
      if (format && o.format !== format) return false;
      if (cost && o.cost !== cost) return false;
      if (level && o.experienceLevel !== level) return false;
      if (mnOnly && !o.mongoliaEligible) return false;
      if (openOnly && o.deadline && days(o.deadline) < 0) return false;
      if (words && !words.some((w) => text.includes(w))) return false;
      if (terms.length && !terms.every((t) => text.includes(t))) return false;
      return true;
    });
    return soonFirst ? out.sort((a, b) => dkey(a) - dkey(b)) : out;
  }, [all, dq, topic, type, origin, format, cost, level, mnOnly, openOnly, soonFirst]);

  const active = !!(query || topic || type || origin || format || cost || level || mnOnly || openOnly);
  return (
    <Shell setView={setView} active="browse" onCat={applyCat}>
      <Win full title="Боломжууд" onClose={() => setView("home")}>
        <div className="dp-body">
          <div className="dp-row2">
            <input type="text" aria-label="Боломж хайх" placeholder="Нэр, байгууллага, чиглэлээр хайх" value={query} onChange={(e) => setQuery(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
            {active && <button className="dp-btn" onClick={reset}>Цэвэрлэх</button>}
          </div>
          <div className="dp-row2"><span className="dp-lab">Төрөл</span>
            <button className={"dp-tab" + (!type ? " on" : "")} onClick={() => setType(null)}>Бүгд</button>
            {CATS.map((c) => <button key={c} className={"dp-tab" + (type === c ? " on" : "")} onClick={() => setType(type === c ? null : c)}>{c}</button>)}
          </div>
          <div className="dp-row2"><span className="dp-lab">Чиглэл</span>
            <button className={"dp-tab" + (!topic ? " on" : "")} onClick={() => setTopic(null)}>Бүгд</button>
            {TOPICS.map((t) => <button key={t.key} className={"dp-tab" + (topic === t.key ? " on" : "")} onClick={() => setTopic(topic === t.key ? null : t.key)}>{t.label}</button>)}
          </div>
          <div className="dp-row2" style={{ gap: 12 }}>
            <button className={"dp-tab" + (origin === "mongolia" ? " on" : "")} onClick={() => setOrigin(origin === "mongolia" ? null : "mongolia")}>Монголд</button>
            <button className={"dp-tab" + (origin === "international" ? " on" : "")} onClick={() => setOrigin(origin === "international" ? null : "international")}>Олон улсад</button>
            <Sel label="Хэлбэр" value={format} set={setFormat} items={uniq("format")} />
            <Sel label="Үнэ" value={cost} set={setCost} items={uniq("cost")} />
            <Sel label="Түвшин" value={level} set={setLevel} items={uniq("experienceLevel")} />
            <label className="dp-chk"><input type="checkbox" checked={mnOnly} onChange={() => setMnOnly(!mnOnly)} />Монголд нээлттэй</label>
            <label className="dp-chk"><input type="checkbox" checked={openOnly} onChange={() => setOpenOnly(!openOnly)} />Зөвхөн нээлттэй</label>
            <label className="dp-chk"><input type="checkbox" checked={soonFirst} onChange={() => setSoonFirst(!soonFirst)} />Хугацаагаар</label>
          </div>
          <div className="dp-list">
            <div className="dp-lh"><span>Нэр ▾</span><span>Төрөл</span><span>Анги</span><span>Хэлбэр</span><span>Үнэ</span><span>Хугацаа</span></div>
            {list.map((o) => {
              const off = o.deadline && days(o.deadline) < 0;
              return (
                <button key={o.id} className={"dp-r" + (off ? " off" : "")} onClick={() => openDetail(o)}>
                  <span>{o.name}<small>{o.org}</small></span><span title={o.type}>{o.type}</span><span title={o.grade}>{o.grade}</span><span title={o.format}>{o.format}</span><span title={o.cost}>{o.cost}</span>
                  <span>{!o.deadline ? "—" : off ? "дууссан" : fmt(o.deadline)}</span>
                </button>
              );
            })}
            {list.length === 0 && <div className="dp-empty">Тохирох боломж олдсонгүй.<br /><button className="dp-btn" style={{ marginTop: 12 }} onClick={reset}>Шүүлтүүр цэвэрлэх</button></div>}
          </div>
        </div>
        <div className="dp-st"><span>{list.length} нэгж олдлоо</span><span>нийт {all.length}</span></div>
      </Win>
    </Shell>
  );
}

export function AboutDesk({ setView }) {
  return (
    <Shell setView={setView} active="about" onCat={() => setView("browse")}>
      <Win full title="Бидний тухай.txt" onClose={() => setView("home")}>
        <div className="dp-body">
          <div className="dp-doc">
            <div className="dp-eb">Бидний тухай</div>
            <p style={{ marginTop: 0 }}>Бидний эргэн тойронд сурагчдад зориулсан олон боломж бий. Тэтгэлэг, уралдаан, зуны хөтөлбөр, дадлага гээд сурагч бүрийн сонирхол, зорилгод нийцэх зүйлс хаа нэгтээ зарлагдсаар байдаг. Гэвч тэдгээрийг олохын тулд олон эх сурвалж дамжиж, цаг хугацаа зарцуулах хэрэгтэй болдог. Зарим боломжийг бүртгэл нь дууссаны дараа л олж мэдэх нь ч бий.</p>
            <p className="dp-pull">NextPath энэ бүхнийг арай хялбар болгохыг хүссэн юм.</p>
            <p>Бид сурагчдад хэрэгтэй боломжуудыг нэг дор цуглуулж, тус бүрийн талаар юу хийх, хэнд зориулагдсан, хэзээ бүртгэл нь дуусах зэрэг мэдээллийг ойлгомжтой, энгийн байдлаар хүргэнэ. Харин дэлгэрэнгүй мэдээлэл болон өргөдөл гаргах үйл явц таныг тухайн боломжийн албан ёсны эх сурвалж руу хөтөлнө.</p>
            <p>Бидний зорилго бол боломжийг зүгээр нэг жагсаах биш, харин сурагч бүрд өөрийн дараагийн алхмыг олоход нь туслах юм.</p>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 14, marginTop: 18 }}>
            <button className="dp-btn" onClick={() => setView("browse")}>Боломжууд үзэх</button>
            <button className="dp-btn" onClick={() => setView("add")}>Боломж нэмэх</button>
          </div>
        </div>
        <div className="dp-st"><span>Дараагийн алхмаа эндээс.</span><span>nextpathmn.com</span></div>
      </Win>
    </Shell>
  );
}

export function AddDesk({ setView, initialTab }) {
  const [tab, setTab] = useState(initialTab || "add");
  const [done, setDone] = useState(false);
  useEffect(() => { setTab(initialTab || "add"); setDone(false); }, [initialTab]);
  const submit = (e) => { e.preventDefault(); setDone(true); };
  const F = ({ label, children }) => <div className="dp-f"><label>{label}</label>{children}</div>;
  return (
    <Shell setView={setView} active="add" onCat={() => setView("browse")}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <Win title="Боломж нэмэх" onClose={() => setView("home")}>
          <div className="dp-body">
            <div className="dp-row2">
              <button className={"dp-tab" + (tab === "add" ? " on" : "")} onClick={() => { setTab("add"); setDone(false); }}>Боломж нэмэх</button>
              <button className={"dp-tab" + (tab === "report" ? " on" : "")} onClick={() => { setTab("report"); setDone(false); }}>Сайжруулах санал</button>
            </div>
            {done ? (
              <div className="dp-ok">
                <div className="dp-ex">!</div>
                <div style={{ fontSize: 14, lineHeight: 1.6 }}><b>Баярлалаа!</b><br />{tab === "add" ? "Таны илгээсэн боломжийг бид шалгаад, удахгүй сайтад нэмнэ." : "Таны саналыг хүлээн авлаа. NextPath-ыг сайжруулахад тусалсанд баярлалаа."}
                  <div style={{ marginTop: 12 }}><button className="dp-btn" onClick={() => setView("home")}>Нүүр</button></div></div>
              </div>
            ) : tab === "add" ? (
              <form onSubmit={submit}>
                <F label="Боломжийн нэр"><input type="text" required placeholder="Жишээ: Залуу Судлаачдын Хөтөлбөр" /></F>
                <F label="Байгууллага"><input type="text" required placeholder="Жишээ: ШУТИС" /></F>
                <F label="Албан ёсны холбоос"><input type="url" required placeholder="https://..." /></F>
                <F label="Төрөл"><select required defaultValue=""><option value="" disabled>Сонгох...</option>{CATS.map((c) => <option key={c} value={c}>{c}</option>)}</select></F>
                <F label="Хэнд зориулагдсан бэ"><input type="text" placeholder="Жишээ: 9–11 дүгээр ангийн сурагчид" /></F>
                <F label="Бүртгэл дуусах хугацаа"><input type="date" /></F>
                <F label="Нэмэлт мэдээлэл"><textarea rows={3} placeholder="Бусад мэдэх ёстой зүйл..." /></F>
                <button type="submit" className="dp-btn">Илгээх</button>
              </form>
            ) : (
              <form onSubmit={submit}>
                <F label="Асуудлын төрөл"><select required defaultValue=""><option value="" disabled>Сонгох...</option><option>Буруу мэдээлэл</option><option>Хуучирсан мэдээлэл</option><option>Эвдэрсэн холбоос</option><option>Дутуу мэдээлэл</option><option>Сайт сайжруулах санал</option></select></F>
                <F label="Аль боломжтой холбоотой вэ (мэдвэл)"><input type="text" placeholder="Боломжийн нэр" /></F>
                <F label="Дэлгэрэнгүй"><textarea required rows={4} placeholder="Юу буруу байгааг эсвэл юу сайжруулахыг тайлбарлаарай..." /></F>
                <button type="submit" className="dp-btn">Илгээх</button>
              </form>
            )}
          </div>
          <div className="dp-st"><span>{done ? "Илгээгдлээ" : "Бэлэн"}</span><span>nextpathmn.com</span></div>
        </Win>
      </div>
    </Shell>
  );
}

const fullDate = (d) => { const q = String(d).split(/[-./]/); return q[0] + " оны " + Number(q[1]) + "-р сарын " + Number(q[2]); };

export function DetailDesk({ opp, back, setView, openDetail, opportunities }) {
  if (!opp) return null;
  const left = opp.deadline ? days(opp.deadline) : null;
  const ended = left !== null && left < 0;
  const related = (opportunities || []).filter((o) => o.id !== opp.id && o.type === opp.type).slice(0, 4);
  const facts = [["Анги", opp.grade], ["Хэлбэр", opp.format], ["Үнэ", opp.cost], ["Байршил", opp.location], ["Түвшин", opp.experienceLevel],
    ["Бүртгэл дуусах", opp.deadline && fullDate(opp.deadline)], ["Хөтөлбөр эхлэх", opp.programStart && fullDate(opp.programStart)], ["Хөтөлбөр дуусах", opp.programEnd && fullDate(opp.programEnd)]].filter((f) => f[1]);
  const notes = [["Юу хийх вэ?", opp.whatYouDo], ["Хэр өрсөлдөөнтэй вэ?", opp.competitiveness], ["Юу хэрэгтэй вэ?", opp.requirements],
    ["Хэнд илүү тохирох вэ?", opp.bestFor], ["Хэдий хэмжээний цаг зарцуулах вэ?", opp.timeCommitment], ["Юу олж авах вэ?", opp.whatYouGet]].filter((n) => n[1]);
  const goBack = () => (back ? back() : setView("browse"));
  return (
    <Shell setView={setView} active="browse" onCat={() => setView("browse")}>
      <Win full title="Дэлгэрэнгүй" onClose={goBack}>
        <div className="dp-body">
          <div className="dp-d2">
            <div>
              <div className="dp-eb">{opp.type}{left !== null ? (ended ? " · дууссан" : " · " + left + " хоног үлдсэн") : ""}</div>
              <h1>{opp.name}</h1>
              <div className="dp-meta">{opp.org}{opp.mongoliaEligible ? " · " + (opp.origin === "mongolia" ? "Монгол" : "Олон улс, Монголд нээлттэй") : ""}</div>
              {opp.description && <p className="dp-lede">{opp.description}</p>}
              <div className="dp-acts">
                {ended
                  ? <span className="dp-btn off" style={{ display: "inline-flex", alignItems: "center" }}>Бүртгэл дууссан</span>
                  : <a className="dp-btn go" href={opp.officialLink} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", color: "#000" }}>Өргөдөл гаргах ↗</a>}
                <button className="dp-btn" onClick={goBack}>← Буцах</button>
              </div>
              {notes.map(([k, v]) => <div key={k} className="dp-note"><h3>{k}</h3><p>{v}</p></div>)}
              <div className="dp-trust">NextPath-аар шалгагдсан{opp.verifiedDate ? " · Сүүлд шалгасан: " + fullDate(opp.verifiedDate) : ""} · <button className="dp-lk" onClick={() => setView("add")}>Хуучирсан мэдээлэл мэдэгдэх</button></div>
            </div>
            <div>
              <div className="dp-lab" style={{ marginBottom: 6 }}>Мэдээлэл</div>
              <div className="dp-facts">{facts.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
              {related.length > 0 && (
                <>
                  <div className="dp-lab" style={{ margin: "18px 0 6px" }}>Төстэй боломжууд</div>
                  <div className="dp-facts">{related.map((r) => <button key={r.id} className="dp-rel" onClick={() => openDetail && openDetail(r)}>{r.name}</button>)}</div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="dp-st"><span>{opp.type}</span><span>Өргөдлөө албан ёсны эх сурвалж дээр гаргана</span></div>
      </Win>
    </Shell>
  );
}
