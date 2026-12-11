"use client";
import React, { useState, useEffect } from "react";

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

/* module-level memory, so the bar looks identical the instant you switch tabs */
let _theme = 0, _now = "", _init = false;

export function useDeskTheme() {
  const [i, setI] = useState(_theme);
  useEffect(() => {
    if (_init) return;
    _init = true;
    let s = 0;
    try { s = parseInt(localStorage.getItem("np-theme2") || "0", 10) || 0; } catch (e) {}
    s = ((s % THEMES.length) + THEMES.length) % THEMES.length;
    _theme = s; setI(s); apply(THEMES[s]);
  }, []);
  const next = () => {
    const n = (i + 1) % THEMES.length;
    _theme = n; setI(n); apply(THEMES[n]);
    try { localStorage.setItem("np-theme2", String(n)); } catch (e) {}
  };
  return [i, next];
}

const PAL = { K: "#000", W: "#fff", G: "#B5B5B5", O: "#FF5A1F", B: "#3A6EA5", L: "#A9CBEA", Y: "#F2C94C" };
const ICONS = {"flask": ["................", "......KKKK......", "......KWWK......", "......KWWK......", "......KWWK......", ".....KWWWWK.....", ".....KWWWWK.....", "....KWWWWWWK....", "....KWOOOOWK....", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KWOOOOOOWK...", "...KGOOOOOOGK...", "....KGGGGGGK....", ".....KKKKKK.....", "................"], "globe": ["................", ".....KKKKKK.....", "...KKLLLLLLKK...", "..KLLLLBLLLLLK..", ".KLLLBBBLLLLLLK.", ".KLLBBBBLLLBBLK.", "KLLLBBBBBLBBBLLK", "KLLBBBBBLLBBLLLK", "KLLLBBBBLLLLLLLK", "KLLLLBBLLLLBBLLK", ".KLLLLLLLLBBBLK.", ".KLLLBBLLLLBBLK.", "..KLLLBBLLLLLK..", "...KKLLLLLLKK...", ".....KKKKKK.....", "................"], "case": ["................", ".....KKKKKK.....", ".....K....K.....", ".....K....K.....", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOKKOOOOK..", "..KKKKKWWKKKKK..", "..KOOOOKKOOOOK..", "..KOOOOOOOOOOK..", "..KOOOOOOOOOOK..", "..KGGGGGGGGGGK..", "..KKKKKKKKKKKK..", "................", "................"], "palette": ["................", "....KKKKKKKK....", "..KKWWWWWWWWKK..", ".KWWWWWWWWWWWWK.", "KWWOOWWWWWBBWWWK", "KWWOOWWWWWBBWWWK", "KWWWWWLLWWWWWWWK", "KWWWWWLLWWWWWWWK", ".KWWWWWWWWWKKWK.", ".KWWWWWWWWKWWWK.", "..KKWWWWWWKWWK..", "....KKKKKKKKK...", "................", "................", "................", "................"], "heart": ["................", "..KKKK....KKKK..", ".KOOOOKKKKOOOOK.", "KOWWOOOOOOOOOOOK", "KOWOOOOOOOOOOOOK", "KOOOOOOOOOOOOOOK", ".KOOOOOOOOOOOOK.", "..KOOOOOOOOOOK..", "...KOOOOOOOOK...", "....KOOOOOOK....", ".....KOOOOK.....", "......KOOK......", ".......KK.......", "................", "................", "................"], "doc": ["................", "...KKKKKKKK.....", "...KWWWWWWKK....", "...KWWWWWWKWK...", "...KWWWWWWKKKK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KWKKKKKKKWK..", "...KWWWWWWWWWK..", "...KKKKKKKKKKK..", "................", "................", "................"], "plus": ["................", "..KKKKKKKKKKKK..", "..KOOOOOOOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOWWWWWWOOK..", "..KOOWWWWWWOOK..", "..KOOOOWWOOOOK..", "..KOOOOWWOOOOK..", "..KOOOOOOOOOOK..", "..KKKKKKKKKKKK..", "................", "................", "................", "................", "................"]};
export function Pixel({ name, size = 48 }) {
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

const SIDE = [
  { icon: "flask", label: "STEM", q: "topic:stem" },
  { icon: "globe", label: "Нийгэм", q: "topic:social" },
  { icon: "case", label: "Бизнес", q: "topic:business" },
  { icon: "palette", label: "Урлаг", q: "topic:arts" },
  { icon: "heart", label: "Эрүүл мэнд", q: "topic:health" },
];
export function LeftIcons({ active, setView }) {
  const items = [["doc", "Нүүр", "home"], ["globe", "Боломжууд", "browse"], ["doc", "Бидний тухай", "about"], ["plus", "Боломж нэмэх", "add"]];
  return <>{items.map(([ic, l, v]) => <button key={v} className={"dkr-i" + (v === active ? " on" : "")} onClick={() => setView(v)}><Pixel name={ic} /><br /><span>{l}</span></button>)}</>;
}
export function RightIcons({ onCat }) {
  return <>{SIDE.map((c) => <button key={c.label} className="dkr-i" onClick={() => onCat(c.q)}><Pixel name={c.icon} /><br /><span>{c.label}</span></button>)}</>;
}

export const BAR_CSS = `
body:has(.dkb) .np-nav,body:has(.dkb) .y2k-top,body:has(.dkb) .np-footer,body:has(.dkb) footer{display:none !important}
@keyframes dkin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.dkb{position:sticky;top:0;z-index:60;height:28px;flex:none;display:flex;align-items:center;gap:26px;padding:0 18px;background:#fff;border-bottom:1px solid #000;font:13px Tahoma,Verdana,sans-serif;color:#000;box-sizing:border-box}
.dkb b{font:700 15px 'Pixelify Sans',sans-serif}
.dkb button{background:none;border:0;padding:0 4px;font:inherit;color:#000;cursor:pointer;height:20px}
.dkb button:hover,.dkb button.on{background:#000;color:#fff}
.dkb .sp{margin-left:auto;display:flex;align-items:center;gap:18px}
.dkb .clk{font:700 13px 'Pixelify Sans',sans-serif;min-width:34px;text-align:right}
.dkb .th i{display:inline-block;width:11px;height:11px;border:1px solid #000;margin-right:6px;vertical-align:-1px}
.dkb .th:hover i{border-color:#fff}
.dkr-i{width:100px;text-align:center;font:12.5px/1.3 Tahoma,Verdana,sans-serif;background:none;border:0;padding:0;cursor:pointer;color:#000}
.dkr-i span{display:inline-block;margin-top:4px;background:#fff;padding:1px 5px;border:1px solid #000}
.dkr-i:hover span,.dkr-i.on span{background:#000;color:#fff}
@media (max-width:1100px){.dkb{overflow-x:auto;white-space:nowrap;gap:16px}.dkb .site{display:none}.dkr-i svg{width:40px;height:40px}.dkr-i{width:82px}}
`;

export function DeskBar({ active, setView }) {
  const [i, next] = useDeskTheme();
  const [now, setNow] = useState(_now);
  useEffect(() => {
    const t = () => { _now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }); setNow(_now); };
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
