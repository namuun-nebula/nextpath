"use client";
import React, { useState, useEffect } from "react";

/* one menu bar + one wallpaper switcher, shared by the homepage and every page */
export const THEMES = [
  { n: "Butter", a: "#F7DC6F", b: "#F3C24B" },
  { n: "Tangerine", a: "#FFA45C", b: "#FF7F32" },
  { n: "Grape", a: "#9A7BE0", b: "#7253C8" },
  { n: "Charcoal", a: "#34373D", b: "#202226" },
  { n: "Putty", a: "#CFCCC2", b: "#B7B4AA" },
];
const TILE = "<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' shape-rendering='crispEdges'><rect x='13' y='10' width='2' height='8' fill='black' fill-opacity='.12'/><rect x='10' y='13' width='8' height='2' fill='black' fill-opacity='.12'/><rect x='0' y='0' width='2' height='2' fill='white' fill-opacity='.4'/></svg>";
const wall = (t) => 'url("data:image/svg+xml;utf8,' + TILE + '") 0 0/28px 28px, linear-gradient(180deg,' + t.a + ',' + t.b + ')';
const apply = (t) => document.documentElement.style.setProperty("--wall", wall(t));

export function useDeskTheme() {
  const [i, setI] = useState(0);
  useEffect(() => {
    let s = 0;
    try { s = parseInt(localStorage.getItem("np-theme2") || "0", 10) || 0; } catch (e) {}
    s = ((s % THEMES.length) + THEMES.length) % THEMES.length;
    setI(s);
    apply(THEMES[s]);
  }, []);
  const next = () => {
    const n = (i + 1) % THEMES.length;
    setI(n);
    apply(THEMES[n]);
    try { localStorage.setItem("np-theme2", String(n)); } catch (e) {}
  };
  return [i, next];
}

export const BAR_CSS = `
body:has(.dkb) .np-nav,body:has(.dkb) .y2k-top,body:has(.dkb) .np-footer,body:has(.dkb) footer{display:none !important}
.dkb{position:sticky;top:0;z-index:60;height:28px;flex:none;display:flex;align-items:center;gap:26px;padding:0 18px;background:#fff;border-bottom:1px solid #000;font:13px Tahoma,Verdana,sans-serif;color:#000;box-sizing:border-box}
.dkb b{font:700 15px 'Pixelify Sans',sans-serif}
.dkb button{background:none;border:0;padding:0 4px;font:inherit;color:#000;cursor:pointer;height:20px}
.dkb button:hover,.dkb button.on{background:#000;color:#fff}
.dkb .sp{margin-left:auto;display:flex;align-items:center;gap:18px}
.dkb .clk{font:700 13px 'Pixelify Sans',sans-serif;min-width:34px;text-align:right}
.dkb .th i{display:inline-block;width:11px;height:11px;border:1px solid #000;margin-right:6px;vertical-align:-1px}
.dkb .th:hover i{border-color:#fff}
@media (max-width:1100px){.dkb{overflow-x:auto;white-space:nowrap;gap:16px}.dkb .site{display:none}}
`;

export function DeskBar({ active, setView }) {
  const [i, next] = useDeskTheme();
  const [now, setNow] = useState("");
  useEffect(() => {
    const t = () => setNow(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    t();
    const id = setInterval(t, 20000);
    return () => clearInterval(id);
  }, []);
  const nav = [["home", "Нүүр"], ["browse", "Боломжууд"], ["about", "Бидний тухай"], ["add", "Боломж нэмэх"]];
  return (
    <div className="dkb">
      <b>nextpath</b>
      {nav.map(([v, l]) => <button key={v} className={v === active ? "on" : ""} onClick={() => setView(v)}>{l}</button>)}
      <span className="sp">
        <button className="th" onClick={next} title="Дэлгэцийн өнгө солих"><i style={{ background: THEMES[i].a }} />Өнгө</button>
        <span className="site">nextpathmn.com</span>
        <span className="clk">{now}</span>
      </span>
    </div>
  );
}
