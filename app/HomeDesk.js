"use client";
import React, { useState, useEffect } from "react";
import { DeskBar, BAR_CSS } from "./DeskBar";

const PAL = { K: "#000", W: "#fff", G: "#B5B5B5", O: "#FF5A1F", B: "#2B2D32", L: "#A9CBEA", Y: "#F2C94C" };
const ICONS = {"flask": ["................", "......KKKK......", "......KWWK......", "......KWWK......", "......KWWK......", ".....KWWWWK.....", ".....KWWWWK.....", "....KWWWWWWK....", "....KWOOOOWK....", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KGOOOOOOGK...", "....KGGGGGGK....", ".....KKKKKK.....", "................"], "globe": ["................", ".....KKKKKK.....", "...KKLLLLLLKK...", "..KLLLLBLLLLLK..", ".KLLLBBBLLLLLLK.", ".KLLBBBBLLLBBLK.", "KLLLBBBBBLBBBLLK", "KLLBBBBBLLBBLLLK", "KLLLBBBBLLLLLLLK", "KLLLLBBLLLLBBLLK", ".KLLLLLLLLBBBLK.", ".KLLLBBLLLLBBLK.", "..KLLLBBLLLLLK..", "...KKLLLLLLKK...", ".....KKKKKK.....", "................"], "case": ["................", ".....KKKKKK.....", ".....K....K.....", ".....K....K.....", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOKKOOOOK..", "..KKKKKWWKKKKK..", "..KOOOOKKOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KGGGGGGGGGGK..", "..KKKKKKKKKKKK..", "................", "................"], "palette": ["................", "....KKKKKKKK....", "..KKWWWWWWWWKK..", ".KWWWWWWWWWWWWK.", "KWWOOWWWWWBBWWWK", "KWWOOWWWWWBBWWWK", "KWWWWWLLWWWWWWWK", "KWWWWWLLWWWWWWWK", ".KWWWWWWWWWKKWK.", ".KWWWWWWWWKWWWK.", "..KKWWWWWWKWWK..", "....KKKKKKKKK...", "................", "................", "................", "................"], "heart": ["................", "..KKKK....KKKK..", ".KOOOOKKKKOOOOK.", "KOWWOOOOOOOOOOOK", "KOWOOOOOOOOOOOOK", "KOOOOOOOOOOOOOOK", ".KOOOOOOOOOOOOK.", "..KOOOOOOOOOOK..", "...KOOOOOOOOK...", "....KOOOOOOK....", ".....KOOOOK.....", "......KOOK......", ".......KK.......", "................", "................", "................"], "doc": ["................", "...KKKKKKKK.....", "...KWWWWWWKK....", "...KWWWWWWKWK...", "...KWWWWWWKKKK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KKKKKKKKKKK..", "................", "................", "................"], "plus": ["................", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOWWWWWWOOK..", "..KOOWWWWWWOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOOOOOOOK..", "..KKKKKKKKKKKK..", "................", "................", "................", "................", "................"]};
const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const fmt = (d) => { const p = String(d).split(/[-./]/); return p[1] + "." + p[2]; };
const CATS = [
  { icon: "flask", label: "STEM", q: "topic:stem" },
  { icon: "globe", label: "Нийгэм", q: "topic:social" },
  { icon: "case", label: "Бизнес", q: "topic:business" },
  { icon: "palette", label: "Урлаг", q: "topic:arts" },
  { icon: "heart", label: "Эрүүл мэнд", q: "topic:health" },
];

/* pixel-art sprite: 16x16 map -> one <path> per colour */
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
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
      {Object.entries(paths).map(([c, p]) => <path key={c} fill={PAL[c]} d={p.join("")} />)}
    </svg>
  );
}

function Win({ x, y, w, z, cls, title, children }) {
  return (
    <div className={"dk-win " + (cls || "")} style={{ left: x, top: y, width: w, zIndex: z }}>
      <div className="dk-tb"><span className="dk-cb" /><span className="dk-tt">{title}</span></div>
      {children}
    </div>
  );
}

export default function HomeDesk({ opportunities, setView, openDetail, setCategoryFilter, setOriginFilter, setQueryFilter }) {
  const [q, setQ] = useState("");
  const [sc, setSc] = useState(1);
  useEffect(() => {
    const f = () => setSc(Math.min(window.innerWidth / 1360, (window.innerHeight - 28) / 792, 1.35));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const go = (query) => { setOriginFilter(null); setCategoryFilter(null); setQueryFilter(query || ""); setView("browse"); };
  const all = opportunities || [];
  const key = (o) => { const d = o.deadline ? days(o.deadline) : 9999; return d >= 0 ? d : 100000 - d; };
  const rows = [...all].sort((a, b) => key(a) - key(b)).slice(0, 8);
  const open = all.filter((o) => !o.deadline || days(o.deadline) >= 0).length;
  const soon = all.filter((o) => o.deadline && days(o.deadline) >= 0 && days(o.deadline) <= 30).sort((a, b) => days(a.deadline) - days(b.deadline)).slice(0, 2);
  const live = all.filter((o) => !o.deadline || days(o.deadline) >= 0);
  const feat = live.find((o) => o.featured) || live.find((o) => o.isNew) || live[0];

  return (
    <div className="dk">
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;700&display=swap');
        ${BAR_CSS}
        body:has(.dk){overflow:hidden;background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B)) !important}
        body:has(.dk) .np-root{background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B)) !important}
        body:has(.dk) .y2k-top,body:has(.dk) .np-footer{display:none !important}
        .dk{position:relative;height:100vh;min-height:520px;overflow:hidden;font-family:Tahoma,Verdana,sans-serif;color:#000;background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B))}
        .dk button{font-family:inherit;cursor:pointer;color:#000}
        .dk-bar{position:absolute;left:0;right:0;top:0;height:28px;z-index:50;display:flex;align-items:center;gap:26px;padding:0 18px;background:#fff;border-bottom:1px solid #000;font-size:13px}
        .dk-bar b{font:700 15px 'Pixelify Sans',sans-serif}
        .dk-bar button{background:none;border:0;padding:0;font-size:13px}
        .dk-bar button:hover{background:#000;color:#fff}
        .dk-stage{position:absolute;left:50%;top:28px;width:1360px;height:792px;transform-origin:top center}
        .dk-ic{position:absolute;display:flex;flex-direction:column;gap:20px}
        .dk-i{width:96px;text-align:center;font-size:12.5px;line-height:1.3;background:none;border:0;padding:0}
        .dk-i span{display:inline-block;margin-top:4px;background:#fff;padding:1px 5px;border:1px solid #000}
        .dk-i:hover span{background:#000;color:#fff}
        .dk-win{position:absolute;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888,5px 5px 0 rgba(0,0,0,.4)}
        .dk-tb{position:relative;height:22px;margin:3px;background:repeating-linear-gradient(0deg,#fff 0 1px,#A8A8A8 1px 2px);border:1px solid #000;display:flex;align-items:center;justify-content:center}
        .dk-cb{position:absolute;left:6px;top:3px;width:12px;height:12px;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888}
        .dk-tt{padding:0 14px;background:#DDD;font:700 14px 'Pixelify Sans',sans-serif}
        .dk-body{margin:0 3px 3px;padding:38px 48px 40px;background:#fff;border:1px solid #000;box-shadow:inset 1px 1px 0 #888}
        .dk-eb{font:700 13px 'Pixelify Sans',sans-serif;letter-spacing:.12em;color:#FF5A1F;text-transform:uppercase}
        .dk-h{margin:14px 0 18px;font:700 58px/1.06 Verdana,sans-serif;letter-spacing:-.03em}
        .dk-p{margin:0 0 30px;font-size:16px;line-height:1.6;max-width:32em}
        .dk-f{display:flex;gap:14px;align-items:center}
        .np-root .dk .dk-in{flex:1;height:38px;box-sizing:border-box;padding:0 12px;border:1px solid #000 !important;border-radius:0 !important;background:#fff !important;box-shadow:inset 2px 2px 0 #888 !important;font:15px Tahoma,Verdana,sans-serif;outline:0}
        .dk-btn{height:30px;padding:0 22px;border:1px solid #000;border-radius:5px;background:#DDD;box-shadow:0 0 0 2px #fff,0 0 0 3px #000,inset 1px 1px 0 #fff,inset -1px -1px 0 #888;font-weight:700;font-size:13px}
        .dk-btn.big{height:38px;padding:0 32px;font-size:15px}
        .dk-btn:active{box-shadow:0 0 0 2px #fff,0 0 0 3px #000,inset 1px 1px 0 #888,inset -1px -1px 0 #fff}
        .dk-st{display:flex;justify-content:space-between;margin:0 3px 3px;padding:3px 10px;border:1px solid #888;background:#DDD;font-size:12px}
        .dk-list{display:flex;margin:0 3px;border:1px solid #000;background:#fff}
        .dk-lh,.dk-row{display:grid;grid-template-columns:1fr 150px 90px;align-items:center;padding:3px 10px;font-size:12.5px}
        .dk-lh{background:#DDD;border-bottom:1px solid #000;font-weight:700;font-size:12px}
        .dk-row{width:100%;border:0;background:#fff;text-align:left;cursor:pointer}
        .dk-row:nth-child(even){background:#F1F1F1}
        .dk-row.off{color:#8A8A8A}
        .dk-row:hover{background:#2B2D32;color:#fff}
        .dk-row i{flex:none;width:9px;height:12px;border:1px solid currentColor;background:#fff;display:block}
        .dk-row .n{display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden}
        .dk-sb{width:16px;background:#DDD;border-left:1px solid #000;display:flex;flex-direction:column;justify-content:space-between;font-size:8px;text-align:center;line-height:16px}
        .dk-al{display:flex;gap:14px;padding:16px 18px 6px}
        .dk-ex{flex:none;width:34px;height:34px;border:2px solid #000;background:#FF5A1F;display:flex;align-items:center;justify-content:center;font:900 21px Verdana,sans-serif}
        .dk-al div{font-size:13px;line-height:1.55}
        .dk-al button.l{display:block;width:100%;text-align:left;background:none;border:0;padding:0;font-size:13px;line-height:1.55}
        .dk-al button.l:hover{background:#000;color:#fff}
        .dk-ft{display:flex;gap:14px;padding:16px 18px 4px}
        .dk-ft b{font-size:14px;line-height:1.35}
        .dk-ft .dk-sm{font-size:12px;color:#444;margin-top:2px}
        .dk-ft p{margin:8px 0 0;font-size:12.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
        .dk-dl{margin-top:8px;font:700 12px 'Pixelify Sans',sans-serif;color:#FF5A1F}
        .dk-star{color:#000;font-size:19px}
        .dk-sticky{position:absolute;z-index:1;width:156px;padding:16px 12px 14px;background:#FFFBD0;border:1px solid #000;box-shadow:4px 4px 0 rgba(0,0,0,.35);font-size:12.5px;line-height:1.5;transform:rotate(-2deg)}
        .dk-sticky b{display:block;margin-bottom:4px;font:700 13px 'Pixelify Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#FF5A1F}
        .dk-pin{position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;background:#FF5A1F;border:1px solid #000}
        .dk-cb{background:#FF8A3D}
        .dk-mk{background:linear-gradient(transparent 58%,#FFE14D 58%)}
        @media (max-width:1100px){
          body:has(.dk){overflow:auto !important}
          .dk{height:auto;min-height:100vh;overflow:visible}
          .dk-bar{position:sticky;top:0;overflow-x:auto;white-space:nowrap;gap:16px}
          .dk-bar span{display:none}
          .dk-stage{position:relative !important;left:auto !important;top:auto !important;width:auto !important;height:auto !important;transform:none !important;display:flex;flex-direction:column;gap:18px;padding:16px 14px 48px}
          .dk-win{position:relative !important;left:auto !important;top:auto !important;width:auto !important;z-index:auto !important}
          .dk-ic{position:static !important;flex-direction:row !important;flex-wrap:wrap;justify-content:center;gap:10px 4px !important}
          .dk-i svg{width:40px;height:40px}.dk-i{width:84px}
          .dk-w-main{order:1}.dk-w-alert{order:2}.dk-w-feat{order:3}.dk-ic-r{order:4}.dk-w-list{order:5}.dk-ic-l{order:6}.dk-sticky{position:relative !important;left:auto !important;top:auto !important;width:auto !important;order:7;transform:none}
          .dk-body{padding:22px 18px}.dk-h{font-size:clamp(28px,8.5vw,46px)}.dk-f{flex-wrap:wrap}
          .dk-lh,.dk-row{grid-template-columns:1fr 74px}
          .dk-lh span:nth-child(2),.dk-row span:nth-child(2){display:none}
        }
      `}</style>

      <DeskBar active="home" setView={setView} />

      <div className="dk-stage" style={{ transform: "translateX(-50%) scale(" + sc + ")" }}>
        <div className="dk-ic dk-ic-l" style={{ left: 8, top: 20 }}>
          <button className="dk-i" onClick={() => setView("about")}><Pixel name="doc" /><br /><span>Бидний тухай</span></button>
          <button className="dk-i" onClick={() => setView("add")}><Pixel name="plus" /><br /><span>Боломж нэмэх</span></button>
        </div>
        <div className="dk-ic dk-ic-r" style={{ right: 30, top: 20 }}>
          {CATS.map((c) => <button key={c.label} className="dk-i" onClick={() => go(c.q)}><Pixel name={c.icon} /><br /><span>{c.label}</span></button>)}
        </div>

        <div className="dk-sticky" style={{ left: 30, top: 548 }}>
          <i className="dk-pin" />
          <b>Зөвлөмж</b>
          <div>Дээд талын «Өнгө» товчийг дараад дэлгэцийн өнгөө сонгоорой.</div>
        </div>

        <Win x={210} y={412} w={700} z={1} cls="dk-w-list" title="Боломжууд">
          <div className="dk-list">
            <div style={{ flex: 1 }}>
              <div className="dk-lh"><span>Нэр ▾</span><span>Төрөл</span><span>Хугацаа</span></div>
              {rows.map((o) => {
                const off = o.deadline && days(o.deadline) < 0;
                return (
                  <button key={o.id} className={"dk-row" + (off ? " off" : "")} onClick={() => openDetail(o)}>
                    <span className="n"><i />{o.name}</span><span>{o.type}</span><span>{!o.deadline ? "—" : off ? "дууссан" : fmt(o.deadline)}</span>
                  </button>
                );
              })}
            </div>
            <div className="dk-sb"><span>▲</span><span>▼</span></div>
          </div>
          <div className="dk-st" style={{ margin: 3 }}><span>{all.length} нэгж · {open} нээлттэй</span></div>
        </Win>

        <Win x={110} y={56} w={820} z={2} cls="dk-w-main" title="Боломж хайх">
          <div className="dk-body">
            <div className="dk-eb">Монгол сурагчдад зориулсан</div>
            <div className="dk-h">Өөрт тохирох <span className="dk-mk">боломжоо</span> ол.</div>
            <p className="dk-p">Судалгаа, тэтгэлэг, уралдаан, дадлага болон бусад боломжуудыг нэг дороос хайж олоорой.</p>
            <form className="dk-f" onSubmit={(e) => { e.preventDefault(); go(q); }}>
              <input className="dk-in" aria-label="Боломж хайх" placeholder="Нэр, байгууллага, чиглэлээр хайх" value={q} onChange={(e) => setQ(e.target.value)} />
              <button type="submit" className="dk-btn big">Хайх</button>
            </form>
          </div>
          <div className="dk-st"><span>Хуудас 1 / 1</span><span>{soon.length} удахгүй хаагдана</span></div>
        </Win>

        <Win x={950} y={100} w={262} z={3} cls="dk-w-alert" title="Анхааруулга">
          <div className="dk-al">
            <div className="dk-ex" style={{ lineHeight: 1 }}>!</div>
            <div>
              <b style={{ fontSize: 14 }}>Удахгүй хаагдана</b>
              {soon.length === 0 && <div>Одоогоор алга.</div>}
              {soon.map((o) => (
                <button key={o.id} className="l" onClick={() => openDetail(o)}>{fmt(o.deadline)} · {o.name} · {days(o.deadline)} хоног</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px 18px 16px" }}>
            <button className="dk-btn" onClick={() => go("")}>Бүгдийг харах</button>
          </div>
        </Win>

        {feat && (
          <Win x={950} y={388} w={262} z={3} cls="dk-w-feat" title="Онцлох боломж">
            <div className="dk-ft">
              <div className="dk-ex dk-star">★</div>
              <div>
                <b>{feat.name}</b>
                <div className="dk-sm">{feat.org}</div>
                <div className="dk-sm">{[feat.type, feat.grade && feat.grade + " анги", feat.format].filter(Boolean).join(" · ")}</div>
                {feat.description && <p>{feat.description}</p>}
                {feat.deadline && days(feat.deadline) >= 0 && <div className="dk-dl">{days(feat.deadline)} хоног үлдсэн</div>}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "6px 18px 16px" }}>
              <button className="dk-btn" onClick={() => openDetail(feat)}>Дэлгэрэнгүй</button>
            </div>
          </Win>
        )}
      </div>
    </div>
  );
}
