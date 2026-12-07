"use client";
import React, { useState } from "react";

const days = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);
const fmt = (d) => { const p = String(d).split(/[-./]/); return p[1] + "." + p[2]; };
const CATS = [
  { label: "STEM", q: "" },
  { label: "Нийгэм", q: "нийгэм" },
  { label: "Бизнес", q: "бизнес" },
  { label: "Урлаг", q: "урлаг" },
  { label: "Эрүүл мэнд", q: "био" },
];

/* each piece is cut from the painting; edge pieces sit flush with the page edge, the rest float in place */
const PIECES = [
  { f: "cloud_tl", css: { left: 0, top: 0, width: "13vw" } },
  { f: "waves", css: { left: 0, bottom: 0, width: "46vw", WebkitMaskImage: "linear-gradient(90deg,#000 78%,transparent)", maskImage: "linear-gradient(90deg,#000 78%,transparent)" } },
  { f: "wind", css: { right: 0, bottom: 0, width: "20vw" } },
  { f: "cloud_teal_l", css: { left: 0, top: "36vh", width: "8vw" }, t: "10s", s: "0s", r: "0deg" },
  { f: "cloud_orange_s", css: { left: 0, top: "64vh", width: "9vw" }, t: "12s", s: "-4s", r: "0deg" },
  { f: "cloud_teal", css: { left: "63vw", top: "40vh", width: "9vw" }, t: "10s", s: "-2s", r: "-3deg" },
  { f: "cloud_lav", css: { left: "calc(100vw - var(--tw) - 9vw)", top: "36vh", width: "13vw" }, t: "11s", s: "-6s", r: "2deg" },
  { f: "cloud_orange", css: { left: "74vw", top: "63vh", width: "12vw" }, t: "9s", s: "-3s", r: "-2deg" },
  { f: "cloud_pink", css: { left: "87vw", top: "66vh", width: "11vw" }, t: "13s", s: "-8s", r: "3deg" },
];

export default function HomeSky({ opportunities, setView, openDetail, setCategoryFilter, setOriginFilter, setQueryFilter }) {
  const [q, setQ] = useState("");
  const go = (query) => { setOriginFilter(null); setCategoryFilter(null); setQueryFilter(query || ""); setView("browse"); };
  const soon = (opportunities || [])
    .filter((o) => o.deadline && days(o.deadline) >= 0 && days(o.deadline) <= 30)
    .sort((a, b) => days(a.deadline) - days(b.deadline))
    .slice(0, 2);

  return (
    <div className="sky-home">
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,500;0,600;1,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        body:has(.sky-home){background:#fff !important;overflow:hidden}
        body:has(.sky-home) .np-root{background:#fff !important}
        body:has(.sky-home) .y2k-top,body:has(.sky-home) .np-footer{display:none !important}
        @keyframes sk-fl{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-1.6vh) rotate(calc(var(--r,0deg) + 2.5deg))}}
        @media (prefers-reduced-motion:reduce){.sk-fl{animation:none !important}}
        .sky-home{--ink:#1B2570;--tx:#46506E;--rd:#E2402A;--hr:#DCE2F0;--th:min(62vh,40vw);--tw:calc(var(--th)*.8);position:relative;height:100vh;min-height:560px;overflow:hidden;background:#fff;color:var(--ink);font-family:'IBM Plex Sans',system-ui,sans-serif}
        .sky-home button{font-family:inherit;cursor:pointer;color:inherit;background:none;border:0;padding:0}
        .sk-cl{position:absolute;z-index:0;height:auto;pointer-events:none;user-select:none}
        .sk-fl{animation:sk-fl var(--t,10s) ease-in-out infinite;animation-delay:var(--s,0s)}
        .sk-word{position:absolute;z-index:1;left:calc(13vw + 1.6vw);top:3.4vh;font:600 clamp(1.5rem,2.6vw,2.1rem) 'Spectral',serif;letter-spacing:-.01em}
        .sk-nav{position:absolute;z-index:1;top:5vh;right:calc(var(--tw) + 3vw);display:flex;align-items:center;gap:1.7vw;font-size:clamp(.8rem,1.15vw,.95rem);font-weight:500}
        .sk-nav button{padding:4px 0;border-bottom:1.5px solid transparent !important}
        .sk-nav button:hover,.sk-nav .on{border-bottom-color:var(--rd) !important}
        .sk-nav .add{border:1.5px solid var(--ink) !important;padding:8px 14px}
        .sk-toono{position:absolute;z-index:1;right:0;top:0;height:var(--th);width:var(--tw);object-fit:cover;display:block}
        .sk-main{position:absolute;z-index:1;left:9vw;top:17vh;width:min(52vw,680px)}
        .sk-m{font:500 clamp(.65rem,1.4vh,.75rem) 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--rd)}
        .np-root .sky-home h1{margin:2vh 0 2.4vh;font:600 clamp(2.4rem,min(7.6vh,5.6vw),5rem)/1.03 'Spectral',serif;letter-spacing:-.025em;color:var(--ink)}
        .sk-p{margin:0 0 3vh;font-size:clamp(.92rem,2.2vh,1.12rem);line-height:1.65;color:var(--tx);max-width:30em}
        .sk-search{display:flex;height:clamp(44px,7vh,56px);max-width:540px;border:1.5px solid var(--ink);background:#fff}
        .np-root .sky-home .sk-search input{flex:1;min-width:0;border:0 !important;outline:0;box-shadow:none !important;border-radius:0 !important;background:transparent !important;padding:0 18px;font:400 1rem 'IBM Plex Sans',sans-serif;color:var(--ink)}
        .sk-search button{background:var(--rd);color:#fff;padding:0 28px;font-weight:600;font-size:.95rem}
        .sk-cats{display:flex;flex-wrap:wrap;gap:1vh 1.8vw;margin-top:2.6vh;font-size:clamp(.85rem,1.2vw,.98rem);font-weight:500}
        .sk-cats button{border-bottom:1.5px solid var(--rd) !important;padding-bottom:2px}
        .sk-cats button:hover{color:var(--rd)}
        .sk-soon{position:absolute;z-index:1;left:9vw;top:69vh;width:min(52vw,680px)}
        .sk-row{display:flex;gap:3vw}
        .sk-it{flex:1;min-width:0;display:flex;align-items:center;gap:1.2vw;text-align:left;padding:1vh 0;border-top:1.5px solid var(--ink) !important}
        .sk-d{font:500 clamp(1.1rem,2.6vh,1.5rem) 'IBM Plex Mono',monospace;color:var(--rd)}
        .sk-t{display:block;font:600 clamp(.8rem,1.8vh,.98rem)/1.25 'Spectral',serif}
        .sk-l{display:block;font-size:clamp(.7rem,1.5vh,.8rem);color:var(--tx)}
        @media (max-width:860px){
          body:has(.sky-home){overflow:auto}
          .sky-home{--th:34vh;height:auto;min-height:100vh;padding-bottom:12vh}
          .sk-cl{display:none}
          .sk-word{position:relative;display:block;left:auto;top:auto;margin:4vh 5vw 0}
          .sk-nav{position:relative;right:auto;top:auto;flex-wrap:wrap;margin:2vh 5vw 0;gap:14px}
          .sk-toono{position:relative;margin:3vh 0 0 auto}
          .sk-main,.sk-soon{position:relative;left:auto;top:auto;width:auto;margin:3vh 5vw 0}
          .sk-row{flex-direction:column;gap:0}
        }
      `}</style>

      {PIECES.map((p, i) => (
        <img key={i} className={"sk-cl" + (p.t ? " sk-fl" : "")} src={"/" + p.f + ".png"} alt="" aria-hidden="true"
          style={{ ...p.css, "--t": p.t, "--s": p.s, "--r": p.r }} />
      ))}
      <button className="sk-word" onClick={() => setView("home")}>NextPath</button>
      <nav className="sk-nav" aria-label="Үндсэн цэс">
        <button className="on" onClick={() => setView("home")}>Нүүр</button>
        <button onClick={() => go("")}>Боломжууд</button>
        <button onClick={() => setView("about")}>Бидний тухай</button>
        <button className="add" onClick={() => setView("add")}>Боломж нэмэх</button>
      </nav>
      <img className="sk-toono" src="/toono.jpg" alt="Гэрийн тооно" />

      <div className="sk-main">
        <div className="sk-m">Монгол сурагчдад зориулсан</div>
        <h1>Өөрт тохирох боломжоо ол.</h1>
        <p className="sk-p">Судалгаа, тэтгэлэг, уралдаан, дадлага болон бусад боломжуудыг нэг дороос хайж олоорой.</p>
        <form className="sk-search" onSubmit={(e) => { e.preventDefault(); go(q); }}>
          <input aria-label="Боломж хайх" placeholder="Нэр, байгууллага, чиглэлээр хайх" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit">Хайх</button>
        </form>
        <div className="sk-cats">
          {CATS.map((c) => <button key={c.label} onClick={() => go(c.q)}>{c.label}</button>)}
        </div>
      </div>

      <div className="sk-soon">
        <div className="sk-m" style={{ marginBottom: "0.8vh" }}>Удахгүй хаагдана</div>
        {soon.length === 0 ? <div className="sk-l">Одоогоор хугацаа нь ойртсон боломж алга.</div> : (
          <div className="sk-row">
            {soon.map((o) => (
              <button key={o.id} className="sk-it" onClick={() => openDetail(o)}>
                <span className="sk-d">{fmt(o.deadline)}</span>
                <span><span className="sk-t">{o.name}</span><span className="sk-l">{days(o.deadline)} хоног үлдсэн</span></span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
