"use client";
import React from "react";

const left = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);

export default function ClosingWindow({ items, openDetail, goAll }) {
  const soon = (items || [])
    .filter((o) => o.deadline && left(o.deadline) >= 0 && left(o.deadline) <= 30)
    .sort((a, b) => left(a.deadline) - left(b.deadline));
  const rows = soon.slice(0, 3);
  return (
    <div className="cw">
      <span className="y2k-heartwrap"><span className="y2k-heart" /></span>
      <img className="cw-img" src="/window.png" alt="" />
      <div className="cw-title">Удахгүй хаагдана</div>
      <div className="cw-menu">{soon.length} боломж · 30 хоногийн дотор</div>
      <div className="cw-body">
        {rows.length === 0 && <div className="cw-empty">Одоогоор хугацаа нь ойртсон боломж алга.</div>}
        {rows.map((o) => (
          <button key={o.id} className="cw-row" onClick={() => openDetail(o)}>
            <span className="cw-t">{o.name}</span>
            <span className="cw-d">{left(o.deadline)} хоног</span>
          </button>
        ))}
        <button className="cw-all" onClick={goAll}>Бүгдийг харах ▶</button>
      </div>
    </div>
  );
}
