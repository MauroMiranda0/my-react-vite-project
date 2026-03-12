import React, { useState } from "react";
import "./BottomBar.css";

const icons = {
  home: (
    <svg viewBox="0 0 24 24" className="icon">
      <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5z"
        fill="none" stroke="white" strokeWidth="2"/>
    </svg>
  ),
  wallet: (color = "#00FFAA") => (
    <svg viewBox="0 0 24 24" className="icon">
      <rect x="3" y="6" width="18" height="12" rx="2"
        fill="none" stroke={color} strokeWidth="2"/>
      <circle cx="17" cy="12" r="1.5"
        fill="none" stroke={color} strokeWidth="2"/>
    </svg>
  ),
  stats: (
    <svg viewBox="0 0 24 24" className="icon">
      <rect x="4" y="12" width="3" height="8" rx="1"
        fill="none" stroke="white" strokeWidth="2"/>
      <rect x="10.5" y="9" width="3" height="11" rx="1"
        fill="none" stroke="white" strokeWidth="2"/>
      <rect x="17" y="6" width="3" height="14" rx="1"
        fill="none" stroke="white" strokeWidth="2"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" className="icon">
      <path d="M12 3l8 4v5c0 5.5-3.5 10-8 10S4 17.5 4 12V7l8-4z"
        fill="none" stroke="white" strokeWidth="2"/>
    </svg>
  )
};

export default function BottomBar() {
  const [active, setActive] = useState("wallet");

  return (
    <div className="bottom-bar-wrapper">
      <nav className="bottom-bar">

        <button className={`bottom-bar-item ${active === "home" ? "active" : ""}`}
                onClick={() => setActive("home")}>
          <div className="icon-wrapper">
            {icons.home}
            <span className="icon-label">Home</span>
          </div>
        </button>

        <button className={`bottom-bar-item ${active === "wallet" ? "active" : ""}`}
                onClick={() => setActive("wallet")}>
          <div className="icon-wrapper">
            {icons.wallet(active === "wallet" ? "#00FFAA" : "#FFFFFF")}
            <span className="icon-label">Wallet</span>
          </div>
        </button>

        <button className={`bottom-bar-item ${active === "stats" ? "active" : ""}`}
                onClick={() => setActive("stats")}>
          <div className="icon-wrapper">
            {icons.stats}
            <span className="icon-label">Stats</span>
          </div>
        </button>

        <button className={`bottom-bar-item ${active === "shield" ? "active" : ""}`}
                onClick={() => setActive("shield")}>
          <div className="icon-wrapper">
            {icons.shield}
            <span className="icon-label">Shield</span>
          </div>
        </button>

      </nav>
    </div>
  );
}
