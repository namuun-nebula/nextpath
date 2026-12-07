"use client";
import React, { useState, useEffect } from "react";
import { FlaskConical, Globe2, Briefcase, Palette, HeartPulse, Compass, ArrowRight } from "lucide-react";

const AREAS = [
  { label: "STEM", sub: "Шинжлэх ухаан · Технологи", query: "", Icon: FlaskConical },
  { label: "Нийгэм", sub: "Нийгмийн ухаан · Хууль", query: "нийгэм", Icon: Globe2 },
  { label: "Бизнес", sub: "Бизнес · Эдийн засаг", query: "бизнес", Icon: Briefcase },
  { label: "Урлаг", sub: "Дизайн · Хөгжим · Медиа", query: "урлаг", Icon: Palette },
  { label: "Эрүүл мэнд", sub: "Анагаах ухаан · Биологи", query: "био", Icon: HeartPulse },
  { label: "Бүгд", sub: "Бүх боломжийг харах", query: "", Icon: Compass },
];

export default function HomeNew({ opportunities, setView, openDetail, setCategoryFilter, setOriginFilter, setQueryFilter, Card }) {
  const [photo, setPhoto] = useState(false);
  useEffect(() => {
    const im = new window.Image();
    im.onload = () => setPhoto(true);
    im.src = "/hero.jpg";
  }, []);
  const go = (q) => { setOriginFilter(null); setCategoryFilter(null); setQueryFilter(q || ""); setView("browse"); };
  const picks = (() => { const f = opportunities.filter((o) => o.featured || o.isNew); return (f.length ? f : opportunities).slice(0, 4); })();
  const ticker = "NextPath · Монгол сурагчдад зориулав · nextpathmn.com · ";

  return (
    <div className="hn">
      <style suppressHydrationWarning>{`
        body:has(.hn){background:#16305C !important}
        body:has(.hn) .np-root{background:radial-gradient(circle,rgba(127,166,219,.32) 0 8px,transparent 8.8px) 0 0/30px 30px,#16305C !important}
        .hn{color:#fff;font-family:Manrope,system-ui,sans-serif;padding-bottom:90px;overflow-x:clip}
        .hn-wrap{max-width:1100px;margin:0 auto;padding:0 20px}
        .hn-hero{display:grid;grid-template-columns:1.15fr 1fr;gap:44px;align-items:center;padding-top:44px}
        .hn-eyebrow{font:700 .8rem "Courier New",monospace;letter-spacing:.14em;color:#8EC5F0;margin-bottom:14px}
        .hn h1{margin:0 0 16px;font:800 clamp(2.6rem,7vw,5rem)/1 Georgia,"Times New Roman",serif;color:#fff !important;text-shadow:5px 5px 0 #4F8FD8;letter-spacing:-.02em}
        .hn h2{margin:0 0 8px;font:800 clamp(1.7rem,4vw,2.4rem) Georgia,"Times New Roman",serif;color:#fff !important}
        .hn-lead{max-width:28em;margin:0 0 28px;font-size:1.2rem;line-height:1.55;color:#CFE0F5}
        .hn-sub{margin:0 0 26px;color:#CFE0F5}
        .hn-btn{display:inline-flex;align-items:center;gap:10px;background:#8EC5F0;color:#16305C;border:0;font:800 1.05rem "Courier New",monospace;padding:14px 24px;box-shadow:5px 5px 0 #fff;cursor:pointer;transform:rotate(-1deg)}
        .hn-btn:hover{transform:rotate(0) translate(-1px,-1px)}
        .hn-pola{position:relative;background:#fff;padding:12px 12px 46px;box-shadow:7px 7px 0 #8EC5F0;transform:rotate(2deg);justify-self:center;width:min(100%,460px)}
        .hn-photo{aspect-ratio:4/3;border:3px solid #16305C;background-color:#6BAFEA;background-position:center;background-size:cover;display:flex;align-items:center;justify-content:center;color:#fff;font:700 1rem "Courier New",monospace;text-align:center;padding:16px}
        .hn-cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:700 .9rem "Courier New",monospace;color:#16305C}
        .hn-tape{position:absolute;width:86px;height:26px;background:rgba(190,236,222,.85);box-shadow:0 1px 2px rgba(0,0,0,.25)}
        .hn-tape.a{left:-26px;top:10px;transform:rotate(-38deg)}
        .hn-tape.b{right:-26px;top:10px;transform:rotate(36deg)}
        .hn-sec{margin-top:84px}
        .hn-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .hn-cat{text-align:left;background:#fff;color:#16305C;border:3px solid #16305C;padding:20px 20px 18px;box-shadow:6px 6px 0 #8EC5F0;cursor:pointer;display:flex;flex-direction:column;gap:10px;transition:transform .12s}
        .hn-cat:hover{transform:translate(-2px,-2px)}
        .hn-cat b{font:800 1.25rem Georgia,"Times New Roman",serif}
        .hn-cat span{font-size:.9rem;color:#4b5f80}
        .hn-add{text-align:center}
        @media(max-width:900px){.hn-hero{grid-template-columns:1fr}.hn-cats{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:520px){.hn-cats{grid-template-columns:1fr}}
      `}</style>

      <div className="ab4-tape"><div className="ab4-tape-in"><span>{ticker.repeat(8)}</span><span>{ticker.repeat(8)}</span></div></div>

      <div className="hn-wrap">
        <div className="hn-hero">
          <div>
            <div className="hn-eyebrow">МОНГОЛ СУРАГЧДАД ЗОРИУЛАВ</div>
            <h1>Өөрт тохирох боломжоо ол.</h1>
            <p className="hn-lead">Судалгаа, тэтгэлэг, уралдаан, дадлага болон бусад боломжуудыг нэг дороос хайж олоорой.</p>
            <button className="hn-btn" onClick={() => go("")}>Боломжууд үзэх <ArrowRight size={18} /></button>
          </div>
          <div className="hn-pola">
            <span className="hn-tape a" /><span className="hn-tape b" />
            <div className="hn-photo" style={photo ? { backgroundImage: "url(/hero.jpg)" } : undefined}>{photo ? "" : "Зураг энд орно"}</div>
            <div className="hn-cap">Дараагийн алхмаа эндээс</div>
          </div>
        </div>

        <div className="hn-sec">
          <h2>Хаанаас эхлэх вэ?</h2>
          <p className="hn-sub">Сонирхлоо сонгоод эхэл.</p>
          <div className="hn-cats">
            {AREAS.map((a) => (
              <button key={a.label} className="hn-cat" onClick={() => go(a.query)}>
                <a.Icon size={28} />
                <b>{a.label}</b>
                <span>{a.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hn-sec">
          <h2>Онцлох боломжууд</h2>
          <p className="hn-sub">Энэ долоо хоногийн онцлох боломжууд.</p>
          <div className="np-grid">{picks.map((o) => <Card key={o.id} opp={o} onClick={openDetail} />)}</div>
        </div>

        <div className="hn-sec hn-add">
          <h2>Таны мэддэг боломж байна уу?</h2>
          <p className="hn-sub">Бидэнтэй хуваалцаарай.</p>
          <button className="hn-btn" onClick={() => setView("add")}>Боломж нэмэх <ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}
