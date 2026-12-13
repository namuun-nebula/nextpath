"use client";
import React, { useState, useEffect } from "react";
import { DeskBar, BAR_CSS, LeftIcons, RightIcons } from "./DeskBar";

const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const fmt = (d) => { const p = String(d).split(/[-./]/); return p[1] + "." + p[2]; };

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
    const f = () => {
      const w = Math.min(window.innerWidth, 1600) - 316;
      setSc(Math.max(0.5, Math.min(w / 1102, (window.innerHeight - 28) / 792, 1.3)));
    };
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
        .dk{position:relative;height:100vh;min-height:520px;overflow:hidden;font-family:Tahoma,Verdana,sans-serif;color:#000;background:var(--wall,linear-gradient(180deg,#F7DC6F,#F3C24B))}
        .dk button{font-family:inherit;cursor:pointer;color:#000}
        .dk-rail{position:absolute;left:50%;top:28px;bottom:0;width:min(100%,1600px);transform:translateX(-50%);pointer-events:none;z-index:1}
        .dk-col{position:absolute;top:52px;width:112px;display:flex;flex-direction:column;gap:22px;align-items:center;pointer-events:auto}
        .dk-rl{left:20px}.dk-rr{right:20px}
        .dk-sticky{position:absolute;left:24px;bottom:26px;width:128px;padding:14px 12px 12px;background:#FFFBD0;border:1px solid #000;box-shadow:4px 4px 0 rgba(0,0,0,.3);font-size:12.5px;line-height:1.5;pointer-events:auto}
        .dk-sticky b{display:block;margin-bottom:3px;font-size:13px}
        .dk-pin{position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;background:#FF5A1F;border:1px solid #000}
        .dk-stage{position:absolute;left:50%;top:28px;width:1102px;height:792px;transform-origin:top center;z-index:2;animation:dkin .22s ease-out}
        .dk-win{position:absolute;border:1px solid #000;background:#DDD;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888,5px 5px 0 rgba(0,0,0,.4)}
        .dk-tb{position:relative;height:22px;margin:3px;background:repeating-linear-gradient(0deg,#fff 0 1px,#A8A8A8 1px 2px);border:1px solid #000;display:flex;align-items:center;justify-content:center}
        .dk-cb{position:absolute;left:6px;top:3px;width:12px;height:12px;border:1px solid #000;background:#FF8A3D;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #888}
        .dk-tt{padding:0 14px;background:#DDD;font:700 14px 'Pixelify Sans',sans-serif}
        .dk-body{margin:0 3px 3px;padding:38px 48px 40px;background:#fff;border:1px solid #000;box-shadow:inset 1px 1px 0 #888}
        .dk-eb{font:700 13px 'Pixelify Sans',sans-serif;letter-spacing:.12em;color:#FF5A1F;text-transform:uppercase}
        .dk-h{margin:14px 0 18px;font:700 58px/1.06 Verdana,sans-serif;letter-spacing:-.03em;text-wrap:balance}
        .dk-mk{background:linear-gradient(transparent 58%,#FFE14D 58%)}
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
        .dk-row{width:100%;border:0;background:#fff;text-align:left}
        .dk-row:nth-child(even){background:#F1F1F1}
        .dk-row.off{color:#8A8A8A}
        .dk-row:hover{background:#2B2D32;color:#fff}
        .dk-row i{flex:none;width:9px;height:12px;border:1px solid currentColor;background:#fff;display:block}
        .dk-row .n{display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .dk-sb{width:16px;background:#DDD;border-left:1px solid #000;display:flex;flex-direction:column;justify-content:space-between;font-size:8px;text-align:center;line-height:16px}
        .dk-al{display:flex;gap:14px;padding:16px 16px 4px}
        .dk-ex{flex:none;width:34px;height:34px;border:2px solid #000;background:#FF5A1F;display:flex;align-items:center;justify-content:center;font:900 21px Verdana,sans-serif;line-height:1}
        .dk-star{color:#000;font-size:19px}
        .dk-al>div:last-child{min-width:0;flex:1}
        .dk-sr{display:grid;grid-template-columns:44px 1fr;gap:10px;width:100%;text-align:left;background:none;border:0;border-top:1px dashed #999;padding:8px 2px}
        .dk-sr.first{border-top:0;padding-top:6px}
        .dk-sr .d{font:700 14px 'Pixelify Sans',sans-serif;color:#FF5A1F;padding-top:1px}
        .dk-sr .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;font-weight:700;line-height:1.35}
        .dk-sr .r{display:block;font-size:11.5px;color:#555;margin-top:2px}
        .dk-sr:hover{background:#000;color:#fff}.dk-sr:hover .r{color:#ccc}
        .dk-ft{display:flex;gap:14px;padding:16px 16px 6px}
        .dk-ft>div:last-child{min-width:0;flex:1}
        .dk-ft .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13.5px;line-height:1.35}
        .dk-org{margin-top:3px;font-size:12px;color:#444;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .dk-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
        .dk-tags span{border:1px solid #000;background:#fff;padding:0 6px;font-size:11px;line-height:17px}
        .dk-ft p{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:#222;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
        .dk-ff{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 16px 14px}
        .dk-dl{font:700 12px 'Pixelify Sans',sans-serif;color:#FF5A1F}
        @media (max-width:1100px){
          body:has(.dk){overflow:auto !important}
          .dk{display:flex;flex-direction:column;height:auto;min-height:100vh;overflow:visible}
          .dkb{order:0}
          .dk-stage{order:1;position:relative !important;left:auto !important;top:auto !important;width:auto !important;height:auto !important;transform:none !important;display:flex;flex-direction:column;gap:18px;padding:16px 14px 8px}
          .dk-win{position:relative !important;left:auto !important;top:auto !important;width:auto !important;z-index:auto !important}
          .dk-w-main{order:1}.dk-w-alert{order:2}.dk-w-feat{order:3}.dk-w-list{order:4}
          .dk-rail{order:2;position:static;width:auto;transform:none;display:flex;flex-direction:column;gap:18px;padding:8px 14px 44px}
          .dk-rl{display:none}
          .dk-col{position:static;width:auto;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:10px 4px}
          .dk-sticky{position:static;width:auto}
          .dk-body{padding:22px 18px}.dk-h{font-size:clamp(28px,8.5vw,46px)}.dk-f{flex-wrap:wrap}
          .dk-lh,.dk-row{grid-template-columns:1fr 74px}
          .dk-lh span:nth-child(2),.dk-row span:nth-child(2){display:none}
        }
      `}</style>

      <DeskBar active="home" setView={setView} />

      <div className="dk-rail">
        <div className="dk-col dk-rl"><LeftIcons active="home" setView={setView} /></div>
        <div className="dk-col dk-rr"><RightIcons onCat={go} /></div>
        <div className="dk-sticky"><i className="dk-pin" /><b>Зөвлөмж</b>«Өнгө» товчоор дэлгэцийн өнгийг солиорой.</div>
      </div>

      <div className="dk-stage" style={{ transform: "translateX(-50%) scale(" + sc + ")" }}>
        <Win x={100} y={470} w={700} z={1} cls="dk-w-list" title="Боломжууд">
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

        <Win x={0} y={28} w={820} z={2} cls="dk-w-main" title="Боломж хайх">
          <div className="dk-body">
            <div className="dk-eb">Монгол сурагчдад зориулав</div>
            <div className="dk-h">Дараагийн <span className="dk-mk">боломж</span> чинь энд.</div>
            <p className="dk-p">Монгол сурагчдад нээлттэй тэтгэлэг, судалгааны хөтөлбөр, уралдаан, дадлага болон бусад боломжийг нэг дороос. Шинэ боломжоо олж, дараагийн алхмаа эндээс эхлүүл.</p>
            <form className="dk-f" onSubmit={(e) => { e.preventDefault(); go(q); }}>
              <input className="dk-in" aria-label="Боломж хайх" placeholder="Нэр, байгууллага, чиглэлээр хайх" value={q} onChange={(e) => setQ(e.target.value)} />
              <button type="submit" className="dk-btn big">Хайх</button>
            </form>
          </div>
          <div className="dk-st"><span>Хуудас 1 / 1</span><span>{soon.length} удахгүй хаагдана</span></div>
        </Win>

        <Win x={840} y={72} w={262} z={3} cls="dk-w-alert" title="Анхааруулга">
          <div className="dk-al">
            <div className="dk-ex">!</div>
            <div>
              <b style={{ fontSize: 14 }}>Удахгүй хаагдана</b>
              {soon.length === 0 && <div style={{ fontSize: 12.5, marginTop: 6 }}>Одоогоор алга.</div>}
              {soon.map((o, i) => (
                <button key={o.id} className={"dk-sr" + (i === 0 ? " first" : "")} onClick={() => openDetail(o)}>
                  <span className="d">{fmt(o.deadline)}</span>
                  <span><span className="t">{o.name}</span><span className="r">{days(o.deadline)} хоног үлдсэн</span></span>
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "8px 16px 14px" }}>
            <button className="dk-btn" onClick={() => go("")}>Бүгдийг харах</button>
          </div>
        </Win>

        {feat && (
          <Win x={840} y={372} w={262} z={3} cls="dk-w-feat" title="Онцлох боломж">
            <div className="dk-ft">
              <div className="dk-ex dk-star">★</div>
              <div>
                <b className="t">{feat.name}</b>
                {feat.org && <div className="dk-org" title={feat.org}>{feat.org}</div>}
                <div className="dk-tags">{[feat.type, feat.grade && feat.grade + " анги", feat.format].filter(Boolean).map((t) => <span key={t}>{t}</span>)}</div>
                {feat.description && <p>{feat.description}</p>}
              </div>
            </div>
            <div className="dk-ff">
              <span className="dk-dl">{feat.deadline && days(feat.deadline) >= 0 ? days(feat.deadline) + " хоног үлдсэн" : ""}</span>
              <button className="dk-btn" onClick={() => openDetail(feat)}>Дэлгэрэнгүй</button>
            </div>
          </Win>
        )}
      </div>
    </div>
  );
}
