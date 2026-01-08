import React from "react";
import "./Header.css";

/**
 * Header - Production-ready header component for FlowForge
 */
export default function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2L4 8V16C4 23.732 9.268 30 16 30C22.732 30 28 23.732 28 16V8L16 2Z"
                fill="url(#gradient)"
              />
              <path
                d="M16 8L10 11V16C10 19.314 12.686 22 16 22C19.314 22 22 19.314 22 16V11L16 8Z"
                fill="white"
                opacity="0.9"
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="brand-text">
            <h1 className="brand-name">FlowForge</h1>
            <p className="brand-tagline">Visual Pipeline Builder</p>
          </div>
        </div>
        <div className="header-actions">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="header-link"
          >
            Documentation
          </a>
        </div>
      </div>
    </header>
  );
}

