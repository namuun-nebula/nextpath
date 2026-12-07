"use client";
import React, { useState } from "react";

export default function Ipod({ items, openDetail, goAll }) {
  const [sel, setSel] = useState(0);
  const list = (items || []).slice(0, 20);
  const n = Math.max(list.length, 1);
  const move = (d) => setSel((s) => (s + d + n) % n);
  const open = () => { if (list[sel]) openDetail(list[sel]); };
  const start = Math.min(Math.max(sel - 2, 0), Math.max(list.length - 5, 0));
  const rows = list.slice(start, start + 5);
  return (
    <div className="ip">
      <img className="ip-img" src="/ipod.png" alt="" />
      <div className="ip-screen">
        <div className="ip-title">NEXTPATH</div>
        {rows.map((o, i) => {
          const idx = start + i;
          return (
            <button key={o.id} className={"ip-row" + (idx === sel ? " on" : "")} onClick={() => (idx === sel ? openDetail(o) : setSel(idx))}>
              <span className="ip-t">{o.name}</span><span className="ip-a">›</span>
            </button>
          );
        })}
      </div>
      <button className="ip-w ip-menu" onClick={goAll} aria-label="Бүх боломж" />
      <button className="ip-w ip-prev" onClick={() => move(-1)} aria-label="Өмнөх" />
      <button className="ip-w ip-next" onClick={() => move(1)} aria-label="Дараах" />
      <button className="ip-w ip-ok" onClick={open} aria-label="Нээх" />
      <button className="ip-w ip-play" onClick={open} aria-label="Нээх" />
    </div>
  );
}
