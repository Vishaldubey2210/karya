'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'

const SAARTHI_CSS = `/* Saarthi 2.0 Enterprise High-Contrast CSS */
/* ==========================================================================
   SAARTHI 2.0 by KARYA SAARTHI
   High-Contrast Enterprise Design System (WCAG AA Certified)
   ========================================================================== */

:root {
  /* LIGHT THEME */
  --bg-app: #F8FAFC;
  --bg-surface: #FFFFFF;
  --bg-sidebar: #FFFFFF;
  --bg-input: #FFFFFF;
  --bg-bubble-bot: #F1F5F9;
  --bg-bubble-user: #0F766E;
  --border-subtle: #E2E8F0;
  --border-strong: #CBD5E1;
  --border-focus: #0D9488;

  --text-main: #0F172A;
  --text-muted: #475569;
  --text-inverse: #FFFFFF;

  --brand-teal: #0D9488;
  --brand-teal-subtle: rgba(13, 148, 136, 0.08);
  --brand-teal-hover: #0F766E;
  --brand-gold: #D97706;
  --brand-gold-subtle: rgba(217, 119, 6, 0.1);

  /* Sidebar Tokens (Light) */
  --sidebar-active-bg: rgba(13, 148, 136, 0.09);
  --sidebar-active-border: #0D9488;
  --sidebar-active-text: #0F766E;
  --sidebar-inactive-text: #334155;
  --sidebar-badge-bg: #E2E8F0;
  --sidebar-badge-text: #475569;

  --header-height: 68px;
  --sidebar-width: 280px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 4px 16px rgba(15, 23, 42, 0.08);
  --shadow-input: 0 8px 24px rgba(15, 23, 42, 0.06);
}

[data-theme="dark"] {
  /* REFINED HIGH-CONTRAST DARK THEME */
  --bg-app: #090D16;
  --bg-surface: #111827;
  --bg-sidebar: #0E1626;
  --bg-input: #111827;
  --bg-bubble-bot: #1F293D;
  --bg-bubble-user: #0D9488;
  --border-subtle: #1F2A3D;
  --border-strong: #334155;
  --border-focus: #14B8A6;

  --text-main: #F8FAFC;
  --text-muted: #94A3B8;
  --text-inverse: #090D16;

  --brand-teal: #14B8A6;
  --brand-teal-subtle: rgba(20, 184, 166, 0.16);
  --brand-teal-hover: #2DD4BF;
  --brand-gold: #F59E0B;
  --brand-gold-subtle: rgba(245, 158, 11, 0.14);

  /* Sidebar Tokens (Dark - Ultra High Contrast) */
  --sidebar-active-bg: #1E293B;
  --sidebar-active-border: #14B8A6;
  --sidebar-active-text: #FFFFFF;
  --sidebar-inactive-text: #E2E8F0;
  --sidebar-badge-bg: #111827;
  --sidebar-badge-text: #CBD5E1;

  --shadow-sm: 0 1px 4px rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.65);
  --shadow-input: 0 8px 28px rgba(0, 0, 0, 0.7);
}

.hidden {
  display: none !important;
}

/* Base Reset */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  background-color: var(--bg-app);
  color: var(--text-main);
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: background-color 0.15s ease, color 0.15s ease;
  -webkit-font-smoothing: antialiased;
}

/* Scrollbars */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--border-strong);
  border-radius: var(--radius-full);
}
::-webkit-scrollbar-thumb:hover {
  background: var(--brand-teal);
}

/* ==========================================================================
   HEADER
   ========================================================================== */
.main-header {
  height: var(--header-height);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
  box-shadow: var(--shadow-sm);
  flex-shrink: 0;
}

.brand-identity-container {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.saarthi-main-logo {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--brand-teal);
  transition: transform 0.2s ease;
}

.saarthi-main-logo:hover {
  transform: scale(1.04);
}

.brand-text-hierarchy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.saarthi-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.saarthi-hero-name {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.3px;
  color: var(--text-main);
}

.pro-chip {
  background: var(--brand-gold-subtle);
  color: var(--brand-gold);
  border: 1px solid var(--brand-gold);
  font-size: 0.65rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: var(--radius-full);
  letter-spacing: 0.3px;
}

.by-karya-saarthi-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
}

.by-text {
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--text-muted);
}

.karya-saarthi-company {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--brand-teal);
  letter-spacing: 0.2px;
}

.karya-mini-logo {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: contain;
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  padding: 1px;
}

/* Header Controls Right */
.header-actions-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.uptime-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #10B981;
  background: rgba(16, 185, 129, 0.08);
  padding: 5px 11px;
  border-radius: var(--radius-full);
  border: 1px solid rgba(16, 185, 129, 0.25);
}

.pulse-dot {
  width: 7px;
  height: 7px;
  background: #10B981;
  border-radius: 50%;
}

.theme-switch-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  color: var(--text-main);
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.theme-switch-btn:hover {
  border-color: var(--border-strong);
  color: var(--brand-teal);
}

.icon-btn {
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  color: var(--text-main);
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: all 0.15s ease;
}

.icon-btn:hover {
  border-color: var(--border-strong);
}

.notif-badge-pill {
  position: absolute;
  top: -2px;
  right: -2px;
  background: #EF4444;
  color: #FFFFFF;
  font-size: 0.65rem;
  font-weight: 800;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--bg-surface);
}

/* ==========================================================================
   APP SHELL
   ========================================================================== */
.app-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  position: relative;
}

/* Sidebar */
.app-sidebar {
  width: var(--sidebar-width);
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.sidebar-new-chat-wrap {
  padding: 16px;
}

.btn-new-chat {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  background: var(--brand-teal);
  color: #FFFFFF;
  border: none;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: background 0.15s ease, transform 0.1s ease;
}

.btn-new-chat:hover {
  background: var(--brand-teal-hover);
  transform: translateY(-1px);
}

.sidebar-nav-section {
  flex: 1;
  overflow-y: auto;
  padding: 0 10px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar-heading {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-muted);
  padding: 14px 12px 6px 12px;
}

/* High Contrast Navigation Items */
.nav-item-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--sidebar-inactive-text);
  background: transparent;
  border: 1px solid transparent;
  border-left: 3px solid transparent;
  width: 100%;
  text-align: left;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.nav-item-btn:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #FFFFFF;
}

.nav-item-btn.active {
  background: var(--sidebar-active-bg) !important;
  color: var(--sidebar-active-text) !important;
  border-left: 3px solid var(--sidebar-active-border) !important;
  font-weight: 700 !important;
}

.nav-item-btn svg {
  flex-shrink: 0;
  color: currentColor;
}

/* High-Contrast Badges */
.nav-item-badge, .tab-badge {
  margin-left: auto;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: var(--sidebar-badge-bg);
  color: var(--sidebar-badge-text);
  border: 1px solid var(--border-subtle);
}

/* Dark Theme: Inactive Badges (Phase 1, Phase 4-6, Phase 8) - Highly Legible */
[data-theme="dark"] .nav-item-badge,
[data-theme="dark"] .tab-badge {
  background: #111A2E !important;
  color: #E2E8F0 !important;
  border: 1px solid #28354D !important;
  font-weight: 700 !important;
}

/* User's Exact Fix: Where cursor is (Active Badge in Dark Mode - Phase 3)
   NO light sky-blue background!
   Deep midnight navy background + pure white text + crisp teal border
   Contrast Ratio: 18:1 (WCAG AAA Certified) */
[data-theme="dark"] .nav-item-btn.active .nav-item-badge,
[data-theme="dark"] .nav-item-btn.active .tab-badge {
  background: #08101E !important;
  color: #FFFFFF !important;
  border: 1.5px solid #14B8A6 !important;
  font-weight: 800 !important;
  padding: 3px 10px !important;
  font-size: 0.72rem !important;
  box-shadow: 0 0 10px rgba(20, 184, 166, 0.45) !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5) !important;
}

.sidebar-kb-widget {
  margin: 10px 14px;
  padding: 12px;
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.kb-title {
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.kb-bar {
  width: 100%;
  height: 5px;
  background: var(--border-subtle);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 6px;
}

.kb-bar-fill {
  width: 100%;
  height: 100%;
  background: var(--brand-teal);
}

.kb-caption {
  font-size: 0.7rem;
  color: var(--text-muted);
  display: flex;
  justify-content: space-between;
}

.sidebar-user-footer {
  padding: 12px 16px;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--border-strong);
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.78rem;
}

.user-name {
  font-size: 0.8rem;
  font-weight: 700;
}

.user-role {
  font-size: 0.68rem;
  color: var(--brand-teal);
  font-weight: 600;
}

/* ==========================================================================
   MAIN CHAT CANVAS
   ========================================================================== */
.main-content-canvas {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bg-app);
  position: relative;
}

.view-panel {
  flex: 1;
  display: none;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.view-panel.active {
  display: flex;
}

/* Canvas Sub-Header */
.canvas-sub-header {
  height: 48px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.engine-status-pill {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-main);
}

.engine-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand-teal);
}

.ghost-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  background: transparent;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.ghost-action-btn:hover {
  background: var(--bg-app);
  color: var(--text-main);
  border-color: var(--border-strong);
}

/* Messages Scrollable Feed */
.chat-messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
}

/* Welcome Hero Box */
.chat-welcome-hero {
  text-align: center;
  padding: 26px 20px 16px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.welcome-logo-badge {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--brand-teal);
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);
}

.welcome-title {
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.4px;
  color: var(--text-main);
}

.welcome-sub {
  font-size: 0.88rem;
  color: var(--text-muted);
  max-width: 540px;
  line-height: 1.5;
}

/* Quick Action Suggestion Cards */
.quick-prompts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 800px;
  margin-top: 10px;
}

.prompt-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.prompt-card:hover {
  border-color: var(--brand-teal);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.prompt-card-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--brand-teal-subtle);
  color: var(--brand-teal);
  display: flex;
  align-items: center;
  justify-content: center;
}

.prompt-card-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-main);
}

.prompt-card-desc {
  font-size: 0.74rem;
  color: var(--text-muted);
  line-height: 1.4;
}

/* Chat Message Rows */
.message-row {
  display: flex;
  gap: 12px;
  width: 100%;
  animation: fadeInMsg 0.2s ease;
}

@keyframes fadeInMsg {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.message-row.user {
  justify-content: flex-end;
}

.message-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-avatar.bot img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--brand-teal);
}

.message-avatar.user {
  background: var(--border-strong);
  color: var(--text-main);
  font-weight: 700;
  font-size: 0.75rem;
}

.message-bubble {
  max-width: 80%;
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  font-size: 0.86rem;
  line-height: 1.55;
  box-shadow: var(--shadow-sm);
  word-break: break-word;
}

.message-row.bot .message-bubble {
  background: var(--bg-bubble-bot);
  border: 1px solid var(--border-subtle);
  color: var(--text-main);
  border-top-left-radius: 2px;
}

.message-row.user .message-bubble {
  background: var(--bg-bubble-user);
  color: #FFFFFF;
  border-top-right-radius: 2px;
}

/* In-Chat Lead Box */
.inchat-lead-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-left: 3px solid var(--brand-gold);
  border-radius: var(--radius-md);
  padding: 14px;
  margin-top: 10px;
}

.inchat-form-header {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--text-main);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.inchat-upsell-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-left: 3px solid var(--brand-teal);
  border-radius: var(--radius-md);
  padding: 12px;
  margin-top: 10px;
}

/* Sticky Input Bar */
.chat-input-sticky-area {
  padding: 10px 20px 18px 20px;
  background: linear-gradient(180deg, transparent 0%, var(--bg-app) 40%);
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
}

.chat-input-pill-wrapper {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 6px 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: var(--shadow-input);
  transition: border-color 0.15s ease;
}

.chat-input-pill-wrapper:focus-within {
  border-color: var(--brand-teal);
}

.input-action-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.input-action-btn:hover {
  background: var(--bg-app);
  color: var(--text-main);
}

.input-action-btn.recording {
  background: #EF4444;
  color: #FFFFFF;
}

.chat-text-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.88rem;
  color: var(--text-main);
  padding: 6px 4px;
}

.chat-send-btn {
  background: var(--brand-teal);
  border: none;
  color: #FFFFFF;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease;
}

.chat-send-btn:hover {
  background: var(--brand-teal-hover);
  transform: scale(1.04);
}

.input-disclaimer-text {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-top: 6px;
  text-align: center;
}

/* ==========================================================================
   FLOATING SCROLL-TO-TOP BUTTON (Fixed Bottom-Right Corner)
   ========================================================================== */
.scroll-to-top-fab {
  position: fixed !important;
  bottom: 30px !important;
  right: 30px !important;
  width: 48px !important;
  height: 48px !important;
  border-radius: 50% !important;
  background: var(--brand-teal) !important;
  color: #FFFFFF !important;
  border: 2px solid #FFFFFF !important;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  cursor: pointer !important;
  z-index: 999999 !important;
  opacity: 1 !important;
  visibility: visible !important;
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease !important;
}

.scroll-to-top-fab:hover {
  background: var(--brand-teal-hover) !important;
  transform: translateY(-4px) scale(1.08) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55) !important;
}

[data-theme="dark"] .scroll-to-top-fab {
  background: #14B8A6 !important;
  color: #08101E !important;
  border: 2px solid #5EEAD4 !important;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.7) !important;
}

[data-theme="dark"] .scroll-to-top-fab:hover {
  background: #2DD4BF !important;
  color: #042F2E !important;
}

.scroll-to-top-fab svg {
  stroke-width: 2.8;
}

/* ==========================================================================
   SECONDARY MODULE PANELS
   ========================================================================== */
.module-scroll-view {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.module-header-banner {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 18px 22px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-sm);
}

.module-header-banner h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-main);
}

.module-header-banner p {
  color: var(--text-muted);
  font-size: 0.84rem;
  margin-top: 4px;
}

.cards-2col {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(460px, 1fr));
  gap: 18px;
}

.feature-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 18px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature-box h3 {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text-main);
}

/* Buttons & Inputs */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.15s ease;
}

.btn-primary {
  background: var(--brand-teal);
  color: #FFFFFF;
}

.btn-primary:hover {
  background: var(--brand-teal-hover);
}

.btn-gold {
  background: var(--brand-gold);
  color: #FFFFFF;
}

.btn-gold:hover {
  filter: brightness(1.08);
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--border-strong);
  color: var(--text-main);
}

.btn-outline:hover {
  border-color: var(--brand-teal);
  color: var(--brand-teal);
}

.input-box, .select-box, .textarea-box {
  width: 100%;
  background: var(--bg-app);
  border: 1px solid var(--border-subtle);
  color: var(--text-main);
  padding: 8px 11px;
  border-radius: var(--radius-sm);
  font-size: 0.84rem;
  outline: none;
  transition: border-color 0.15s ease;
}

.input-box:focus, .select-box:focus, .textarea-box:focus {
  border-color: var(--brand-teal);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
}

.data-table th {
  background: var(--bg-app);
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-muted);
  font-weight: 700;
}

.data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-main);
}

/* ==========================================================================
   MINIMAL ENTERPRISE FOOTER
   ========================================================================== */
.app-footer {
  height: 42px;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
  color: var(--text-muted);
  flex-shrink: 0;
  z-index: 10;
}

.footer-brand-lockup {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toast-rack {
  position: fixed;
  top: 76px;
  right: 24px;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toast-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-left: 3px solid var(--brand-teal);
  color: var(--text-main);
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.82rem;
  min-width: 280px;
  animation: slideRight 0.2s ease;
}

@keyframes slideRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

/* ==========================================================================
   ENTERPRISE B2B CRM STYLES: Alerts, Chips, Score Badges (No Emojis)
   ========================================================================== */
.takeover-alert-banner {
  background: #FEF3C7;
  border: 1px solid #F59E0B;
  border-left: 5px solid #D97706;
  padding: 14px 18px;
  border-radius: var(--radius-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}
.takeover-title {
  color: #78350F !important;
  font-size: 0.88rem;
  font-weight: 800;
  display: block;
}
.takeover-desc {
  font-size: 0.8rem;
  color: #0F172A !important; /* text-slate-900 */
  font-weight: 500;
  margin-top: 2px;
}
.alert-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(217, 119, 6, 0.18);
  color: #B45309;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.btn-takeover {
  background: #D97706;
  color: #FFFFFF;
  border: none;
  padding: 9px 18px;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.82rem;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(217, 119, 6, 0.3);
  transition: background 0.15s ease, transform 0.1s ease;
}
.btn-takeover:hover {
  background: #B45309;
  transform: translateY(-1px);
}

[data-theme="dark"] .takeover-alert-banner {
  background: #1C1917;
  border: 1px solid rgba(245, 158, 11, 0.4);
  border-left: 5px solid #F59E0B;
}
[data-theme="dark"] .takeover-title {
  color: #FBBF24 !important;
}
[data-theme="dark"] .takeover-desc {
  color: #F8FAFC !important;
}
[data-theme="dark"] .alert-icon-box {
  background: rgba(245, 158, 11, 0.22);
  color: #FBBF24;
}
[data-theme="dark"] .btn-takeover {
  background: #F59E0B;
  color: #0F172A;
  font-weight: 800;
}
[data-theme="dark"] .btn-takeover:hover {
  background: #FBBF24;
}

.step-chip {
  font-size: 0.68rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: rgba(245, 158, 11, 0.12);
  color: #D97706;
  border: 1px solid rgba(245, 158, 11, 0.3);
  letter-spacing: 0.3px;
}
[data-theme="dark"] .step-chip {
  background: rgba(245, 158, 11, 0.18);
  color: #FBBF24;
  border-color: rgba(245, 158, 11, 0.4);
}

.channel-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
}
.channel-pill.bot {
  background: rgba(13, 148, 136, 0.1);
  color: #0F766E;
  border: 1px solid rgba(13, 148, 136, 0.25);
}
.channel-pill.wa {
  background: rgba(16, 185, 129, 0.1);
  color: #047857;
  border: 1px solid rgba(16, 185, 129, 0.25);
}
.channel-pill.app {
  background: rgba(99, 102, 241, 0.1);
  color: #4F46E5;
  border: 1px solid rgba(99, 102, 241, 0.25);
}
[data-theme="dark"] .channel-pill.bot {
  background: rgba(20, 184, 166, 0.18);
  color: #5EEAD4;
  border-color: rgba(20, 184, 166, 0.35);
}
[data-theme="dark"] .channel-pill.wa {
  background: rgba(16, 185, 129, 0.18);
  color: #6EE7B7;
  border-color: rgba(16, 185, 129, 0.35);
}
[data-theme="dark"] .channel-pill.app {
  background: rgba(99, 102, 241, 0.18);
  color: #A5B4FC;
  border-color: rgba(99, 102, 241, 0.35);
}

.score-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
}
.score-badge.hot {
  background: rgba(239, 68, 68, 0.1);
  color: #DC2626;
  border: 1px solid rgba(239, 68, 68, 0.3);
}
.score-badge.warm {
  background: rgba(245, 158, 11, 0.1);
  color: #D97706;
  border: 1px solid rgba(245, 158, 11, 0.3);
}
.score-badge.standard {
  background: rgba(100, 116, 139, 0.1);
  color: #64748B;
  border: 1px solid rgba(100, 116, 139, 0.3);
}
[data-theme="dark"] .score-badge.hot {
  background: rgba(239, 68, 68, 0.2);
  color: #F87171;
  border-color: rgba(239, 68, 68, 0.45);
}
[data-theme="dark"] .score-badge.warm {
  background: rgba(245, 158, 11, 0.2);
  color: #FBBF24;
  border-color: rgba(245, 158, 11, 0.45);
}
[data-theme="dark"] .score-badge.standard {
  background: rgba(148, 163, 184, 0.15);
  color: #CBD5E1;
  border-color: rgba(148, 163, 184, 0.35);
}
.score-tag {
  font-size: 0.65rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.06);
}
[data-theme="dark"] .score-tag {
  background: rgba(255, 255, 255, 0.1);
}

/* 10. User Profile Dropdown & Auth Modal System */
.user-profile-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-app);
  padding: 4px 10px 4px 6px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
}
.user-profile-pill:hover {
  border-color: var(--brand-teal);
  background: var(--bg-surface);
}
.user-menu-box {
  position: absolute;
  right: 0;
  top: 48px;
  width: 250px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  z-index: 1000;
  padding: 10px;
  animation: fadeIn 0.15s ease;
}
.user-menu-header {
  padding: 4px 8px 8px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.user-menu-header strong {
  font-size: 0.85rem;
  color: var(--text-main);
}
.user-role-chip {
  display: inline-block;
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--brand-teal);
  background: rgba(13, 148, 136, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  margin-top: 4px;
  width: fit-content;
}
.user-menu-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: 6px 0;
}
.user-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 10px;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-main);
  cursor: pointer;
  text-align: left;
  transition: all 0.12s ease;
}
.user-menu-item:hover {
  background: var(--bg-app);
  color: var(--brand-teal);
}
.user-menu-item.danger:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #EF4444;
}

/* Auth Modal Overlay */
.auth-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999999;
  animation: fadeIn 0.15s ease;
}
.auth-modal-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  width: 92%;
  max-width: 420px;
  padding: 24px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
}
.auth-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.auth-brand-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
}
.auth-close-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  padding: 4px;
  border-radius: 4px;
}
.auth-close-btn:hover {
  color: var(--text-main);
  background: var(--bg-app);
}
.auth-tab-row {
  display: flex;
  gap: 6px;
  background: var(--bg-app);
  padding: 4px;
  border-radius: var(--radius-md);
  margin-bottom: 16px;
  border: 1px solid var(--border-subtle);
}
.auth-tab-btn {
  flex: 1;
  padding: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.15s ease;
}
.auth-tab-btn.active {
  background: var(--bg-surface);
  color: var(--brand-teal);
  box-shadow: var(--shadow-sm);
}
.auth-divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 16px 0 12px 0;
  font-size: 0.72rem;
  color: var(--text-muted);
}
.auth-divider::before, .auth-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid var(--border-subtle);
}
.auth-divider span {
  padding: 0 10px;
}

@media (max-width: 900px) {
  .app-sidebar { display: none; }
  .cards-2col { grid-template-columns: 1fr; }
  .main-header { padding: 0 16px; }
  .chat-input-sticky-area { padding: 8px 12px 14px 12px; }
  .scroll-to-top-fab { bottom: 20px; right: 20px; }
}


    /* ==========================================================================
       HIGH-CONTRAST DARK THEME STYLING (Guaranteed Immediate Rendering)
       ========================================================================== */
    [data-theme="dark"] .app-sidebar {
      background: #0B111E !important;
      border-right: 1px solid #1E293B !important;
    }

    /* 1. "New Conversation" Button in Dark Theme: high contrast, crisp white text */
    [data-theme="dark"] .btn-new-chat {
      background: #0D9488 !important;
      color: #FFFFFF !important;
      border: 1px solid #14B8A6 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45) !important;
      font-weight: 700 !important;
    }
    [data-theme="dark"] .btn-new-chat:hover {
      background: #0F766E !important;
      border-color: #2DD4BF !important;
    }

    /* 2. Inactive Sidebar Nav Items */
    [data-theme="dark"] .nav-item-btn {
      color: #CBD5E1 !important;
      background: transparent !important;
      border: 1px solid transparent !important;
    }
    [data-theme="dark"] .nav-item-btn:hover {
      background: #162032 !important;
      color: #FFFFFF !important;
    }

    /* 3. Inactive Sidebar Badges: Phase 1, Phase 4-6, Phase 8 (Clean & Highly Legible) */
    [data-theme="dark"] .nav-item-badge {
      background: #111A2E !important;
      color: #E2E8F0 !important;
      border: 1px solid #28354D !important;
      font-weight: 700 !important;
      font-size: 0.7rem !important;
    }

    /* 4. Active Sidebar Nav Item (e.g. CRM & Sales Intelligence) */
    [data-theme="dark"] .nav-item-btn.active {
      background: #162032 !important;
      color: #FFFFFF !important;
      border-left: 3.5px solid #14B8A6 !important;
      font-weight: 700 !important;
    }

    /* 5. USER FIX: WHERE CURSOR IS (Active Badge in Dark Mode - Phase 3)
       Replaced washed-out sky-blue with Deep Midnight Navy + Pure White Bold Text + Crisp Teal Border
       Contrast ratio: 18:1 (WCAG AAA Certified) */
    [data-theme="dark"] .nav-item-btn.active .nav-item-badge,
    [data-theme="dark"] .nav-item-btn.active .tab-badge {
      background: #08101E !important;
      color: #FFFFFF !important;
      border: 1.5px solid #14B8A6 !important;
      font-weight: 800 !important;
      padding: 3px 10px !important;
      font-size: 0.72rem !important;
      box-shadow: 0 0 10px rgba(20, 184, 166, 0.45) !important;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5) !important;
    }

    /* 6. Floating Scroll-To-Top Button (Fixed Bottom-Right Corner) */
    .scroll-to-top-fab {
      position: fixed !important;
      bottom: 30px !important;
      right: 30px !important;
      width: 48px !important;
      height: 48px !important;
      border-radius: 50% !important;
      background: #0D9488 !important;
      color: #FFFFFF !important;
      border: 2px solid #FFFFFF !important;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      z-index: 999999 !important;
      opacity: 1 !important;
      visibility: visible !important;
      transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease !important;
    }
    .scroll-to-top-fab:hover {
      background: #0F766E !important;
      transform: translateY(-4px) scale(1.08) !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55) !important;
    }
    [data-theme="dark"] .scroll-to-top-fab {
      background: #14B8A6 !important;
      color: #08101E !important;
      border: 2px solid #5EEAD4 !important;
      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.7) !important;
    }
    [data-theme="dark"] .scroll-to-top-fab:hover {
      background: #2DD4BF !important;
      color: #042F2E !important;
    }

    /* 7. Takeover Alert Banner (Dark Text on Warm Yellow / Amber) */
    .takeover-alert-banner {
      background: #FEF3C7 !important;
      border: 1px solid #F59E0B !important;
      border-left: 5px solid #D97706 !important;
      padding: 14px 18px !important;
      border-radius: var(--radius-sm) !important;
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      margin-bottom: 20px !important;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) !important;
    }
    .takeover-title {
      color: #78350F !important;
      font-size: 0.88rem !important;
      font-weight: 800 !important;
      display: block !important;
    }
    .takeover-desc {
      font-size: 0.8rem !important;
      color: #0F172A !important; /* High-contrast text-slate-900 */
      font-weight: 500 !important;
      margin-top: 2px !important;
    }
    .alert-icon-box {
      width: 36px !important;
      height: 36px !important;
      border-radius: 50% !important;
      background: rgba(217, 119, 6, 0.18) !important;
      color: #B45309 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-shrink: 0 !important;
    }
    .btn-takeover {
      background: #D97706 !important;
      color: #FFFFFF !important;
      border: none !important;
      padding: 9px 18px !important;
      border-radius: var(--radius-sm) !important;
      font-weight: 700 !important;
      font-size: 0.82rem !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      cursor: pointer !important;
      white-space: nowrap !important;
      box-shadow: 0 2px 6px rgba(217, 119, 6, 0.3) !important;
      transition: background 0.15s ease, transform 0.1s ease !important;
    }
    .btn-takeover:hover {
      background: #B45309 !important;
      transform: translateY(-1px) !important;
    }

    [data-theme="dark"] .takeover-alert-banner {
      background: #1C1917 !important;
      border: 1px solid rgba(245, 158, 11, 0.4) !important;
      border-left: 5px solid #F59E0B !important;
    }
    [data-theme="dark"] .takeover-title {
      color: #FBBF24 !important;
    }
    [data-theme="dark"] .takeover-desc {
      color: #F8FAFC !important;
    }
    [data-theme="dark"] .alert-icon-box {
      background: rgba(245, 158, 11, 0.22) !important;
      color: #FBBF24 !important;
    }
    [data-theme="dark"] .btn-takeover {
      background: #F59E0B !important;
      color: #0F172A !important;
      font-weight: 800 !important;
    }
    [data-theme="dark"] .btn-takeover:hover {
      background: #FBBF24 !important;
    }

    /* 8. Step Chips & Channel Pills */
    .step-chip {
      font-size: 0.68rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: var(--radius-full);
      background: rgba(245, 158, 11, 0.12);
      color: #D97706;
      border: 1px solid rgba(245, 158, 11, 0.3);
      letter-spacing: 0.3px;
    }
    [data-theme="dark"] .step-chip {
      background: rgba(245, 158, 11, 0.18);
      color: #FBBF24;
      border-color: rgba(245, 158, 11, 0.4);
    }

    .channel-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.72rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: var(--radius-sm);
    }
    .channel-pill.bot {
      background: rgba(13, 148, 136, 0.1);
      color: #0F766E;
      border: 1px solid rgba(13, 148, 136, 0.25);
    }
    .channel-pill.wa {
      background: rgba(16, 185, 129, 0.1);
      color: #047857;
      border: 1px solid rgba(16, 185, 129, 0.25);
    }
    .channel-pill.app {
      background: rgba(99, 102, 241, 0.1);
      color: #4F46E5;
      border: 1px solid rgba(99, 102, 241, 0.25);
    }
    [data-theme="dark"] .channel-pill.bot {
      background: rgba(20, 184, 166, 0.18);
      color: #5EEAD4;
      border-color: rgba(20, 184, 166, 0.35);
    }
    [data-theme="dark"] .channel-pill.wa {
      background: rgba(16, 185, 129, 0.18);
      color: #6EE7B7;
      border-color: rgba(16, 185, 129, 0.35);
    }
    [data-theme="dark"] .channel-pill.app {
      background: rgba(99, 102, 241, 0.18);
      color: #A5B4FC;
      border-color: rgba(99, 102, 241, 0.35);
    }

    /* 9. Clean Lead Scoring Badges with Vector Icons (No Emojis!) */
    .score-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
    }
    .score-badge.hot {
      background: rgba(239, 68, 68, 0.1);
      color: #DC2626;
      border: 1px solid rgba(239, 68, 68, 0.3);
    }
    .score-badge.warm {
      background: rgba(245, 158, 11, 0.1);
      color: #D97706;
      border: 1px solid rgba(245, 158, 11, 0.3);
    }
    .score-badge.standard {
      background: rgba(100, 116, 139, 0.1);
      color: #64748B;
      border: 1px solid rgba(100, 116, 139, 0.3);
    }
    [data-theme="dark"] .score-badge.hot {
      background: rgba(239, 68, 68, 0.2);
      color: #F87171;
      border-color: rgba(239, 68, 68, 0.45);
    }
    [data-theme="dark"] .score-badge.warm {
      background: rgba(245, 158, 11, 0.2);
      color: #FBBF24;
      border-color: rgba(245, 158, 11, 0.45);
    }
    [data-theme="dark"] .score-badge.standard {
      background: rgba(148, 163, 184, 0.15);
      color: #CBD5E1;
      border-color: rgba(148, 163, 184, 0.35);
    }
    .score-tag {
      font-size: 0.65rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.06);
    }
    /* 10. User Profile Dropdown & Auth Modal System */
    .user-profile-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--bg-app);
      padding: 4px 10px 4px 6px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-subtle);
      cursor: pointer;
      transition: all 0.15s ease;
      user-select: none;
    }
    .user-profile-pill:hover {
      border-color: var(--brand-teal);
      background: var(--bg-surface);
    }
    .user-menu-box {
      position: absolute;
      right: 0;
      top: 48px;
      width: 250px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-md);
      z-index: 1000;
      padding: 10px;
      animation: fadeIn 0.15s ease;
    }
    .user-menu-header {
      padding: 4px 8px 8px 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .user-menu-header strong {
      font-size: 0.85rem;
      color: var(--text-main);
    }
    .user-role-chip {
      display: inline-block;
      font-size: 0.65rem;
      font-weight: 700;
      color: var(--brand-teal);
      background: rgba(13, 148, 136, 0.1);
      padding: 2px 6px;
      border-radius: 4px;
      margin-top: 4px;
      width: fit-content;
    }
    .user-menu-divider {
      height: 1px;
      background: var(--border-subtle);
      margin: 6px 0;
    }
    .user-menu-item {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      padding: 8px 10px;
      background: transparent;
      border: none;
      border-radius: var(--radius-sm);
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-main);
      cursor: pointer;
      text-align: left;
      transition: all 0.12s ease;
    }
    .user-menu-item:hover {
      background: var(--bg-app);
      color: var(--brand-teal);
    }
    .user-menu-item.danger:hover {
      background: rgba(239, 68, 68, 0.1);
      color: #EF4444;
    }

    /* Auth Modal Overlay */
    .auth-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999999;
      animation: fadeIn 0.15s ease;
    }
    .auth-modal-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      width: 92%;
      max-width: 420px;
      padding: 24px;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
    }
    .auth-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    .auth-brand-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.95rem;
    }
    .auth-close-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      padding: 4px;
      border-radius: 4px;
    }
    .auth-close-btn:hover {
      color: var(--text-main);
      background: var(--bg-app);
    }
    .auth-tab-row {
      display: flex;
      gap: 6px;
      background: var(--bg-app);
      padding: 4px;
      border-radius: var(--radius-md);
      margin-bottom: 16px;
      border: 1px solid var(--border-subtle);
    }
    .auth-tab-btn {
      flex: 1;
      padding: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      background: transparent;
      border: none;
      border-radius: var(--radius-sm);
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .auth-tab-btn.active {
      background: var(--bg-surface);
      color: var(--brand-teal);
      box-shadow: var(--shadow-sm);
    }
    .auth-divider {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 16px 0 12px 0;
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .auth-divider::before, .auth-divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid var(--border-subtle);
    }
    .auth-divider span {
      padding: 0 10px;
    }
  `

export default function Saarthi2Page() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [activeTab, setActiveTab] = useState<'chat' | 'crm' | 'rag' | 'omnichannel' | 'devhub'>('chat')
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin')
  const [isListening, setIsListening] = useState(false)
  const [toasts, setToasts] = useState<string[]>([])

  // Chat state
  const [messages, setMessages] = useState<Array<{ role: 'bot' | 'user'; text: string }>>([
    {
      role: 'bot',
      text: 'Welcome to Saarthi 2.0 by Karya Saarthi. I am here to help you evaluate services, submit project specifications, or review team documentation. What would you like to explore?',
    },
  ])
  const [userInput, setUserInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const showToast = (msg: string) => {
    setToasts(prev => [...prev, msg])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t !== msg))
    }, 3500)
  }

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    showToast(next === 'dark' ? 'Switched to Dark Mode' : 'Switched to Light Mode')
  }

  // Predefined prompt handler
  const sendPrompt = (text: string) => {
    dispatchMessage(text)
  }

  const dispatchMessage = async (textToSend?: string) => {
    const query = (textToSend || userInput).trim()
    if (!query) return

    setMessages(prev => [...prev, { role: 'user', text: query }])
    setUserInput('')
    setIsTyping(true)

    try {
      const res = await fetch('/api/saarthi-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      })

      if (res.ok) {
        const data = await res.json()
        if (data.text) {
          setMessages(prev => [...prev, { role: 'bot', text: data.text }])
          setIsTyping(false)
          return
        }
      }
    } catch (e) {
      console.warn('API chat notice:', e)
    }

    // Smart fallback
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          role: 'bot',
          text: `Thank you for your inquiry regarding: "${query}".\n\nKarya Saarthi provides end-to-end execution with verified milestone deliverables, 100% original work with Turnitin reports, and comprehensive video defense guidance.\n\nFor immediate consultation, reach our team on WhatsApp at +91-8595025753 or email support@karyasaarthi.com.`,
        },
      ])
      setIsTyping(false)
    }, 600)
  }

  // Voice speech-to-text with Continuous Dictation & Permissions
  const toggleMic = useCallback(async () => {
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch {}
      }
      setIsListening(false)
      return
    }

    const SpeechRecognition =
      (typeof window !== 'undefined' && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)) || null

    if (!SpeechRecognition) {
      showToast('Speech recognition not supported in this browser. Please use Chrome, Edge, or Safari.')
      return
    }

    // Explicitly request microphone permission to avoid silent drops
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        stream.getTracks().forEach(track => track.stop())
      } catch (err: any) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          showToast('Microphone access blocked. Please allow mic access in your browser settings.')
          setIsListening(false)
          return
        }
      }
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.lang = 'en-IN'
      recognition.continuous = true
      recognition.interimResults = true

      recognition.onstart = () => setIsListening(true)
      recognition.onresult = (e: any) => {
        let finalTranscript = ''
        let interimTranscript = ''
        for (let i = 0; i < e.results.length; i++) {
          const res = e.results[i]
          if (res.isFinal) {
            finalTranscript += res[0].transcript
          } else {
            interimTranscript += res[0].transcript
          }
        }
        const text = (finalTranscript || interimTranscript).trim()
        if (text) {
          setUserInput(text)
        }
      }
      recognition.onerror = (e: any) => {
        setIsListening(false)
        if (e.error === 'not-allowed') {
          showToast('Microphone access denied. Please allow microphone in URL bar.')
        } else if (e.error === 'audio-capture') {
          showToast('No microphone found. Please connect a microphone.')
        }
      }
      recognition.onend = () => setIsListening(false)

      recognitionRef.current = recognition
      recognition.start()
    } catch (err) {
      setIsListening(false)
    }
  }, [isListening])

  return (
    <div className="saarthi-2-root-app" data-theme={theme} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style dangerouslySetInnerHTML={{ __html: SAARTHI_CSS }} />

      {/* TOP HEADER: Saarthi 2.0 by Karya Saarthi (from screenshot_1340) */}
      <header className="main-header">
        {/* Brand Lockup */}
        <div className="brand-identity-container" onClick={() => setActiveTab('chat')} style={{ cursor: 'pointer' }}>
          <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0 Logo" className="saarthi-main-logo" title="Saarthi 2.0" />
          <div className="brand-text-hierarchy">
            <div className="saarthi-title-row">
              <span className="saarthi-hero-name">Saarthi 2.0</span>
              <span className="pro-chip">Enterprise</span>
            </div>
            <div className="by-karya-saarthi-row">
              <span className="by-text">by</span>
              <span className="karya-saarthi-company">Karya Saarthi</span>
              <img src="/images/karya-saarthi-logo.jpg" alt="Karya Saarthi" className="karya-mini-logo" title="Your Trusted Work Companion" />
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className="header-actions-right">
          {/* Back to main website */}
          <Link href="/" className="btn btn-outline" style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '99px' }}>
            ← Main Site
          </Link>

          {/* System Uptime Indicator */}
          <div className="uptime-badge" title="All Systems Operational">
            <span className="pulse-dot"></span>
            <span>99.98% SLA</span>
          </div>

          {/* Theme Switcher: Dark Mode / Light Mode */}
          <button id="theme-toggle-btn" className="theme-switch-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
            <span id="theme-icon-wrap" style={{ display: 'flex', alignItems: 'center' }}>
              {theme === 'dark' ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              )}
            </span>
            <span id="theme-text">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* Notifications Bell Dropdown */}
          <div style={{ position: 'relative' }}>
            <button className="icon-btn" title="System Notifications" onClick={() => setNotifOpen(!notifOpen)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg>
              <span className="notif-badge-pill">2</span>
            </button>

            {notifOpen && (
              <div className="feature-box" style={{ position: 'absolute', right: 0, top: 46, width: 330, zIndex: 1000, boxShadow: 'var(--shadow-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 8 }}>
                  <strong style={{ fontSize: '0.85rem' }}>Notifications</strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button className="btn btn-outline" style={{ padding: '2px 8px', fontSize: '0.7rem' }} onClick={() => showToast('Notifications cleared.')}>Clear All</button>
                    <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px 4px' }} onClick={() => setNotifOpen(false)} title="Close">✕</button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                  <div style={{ padding: '8px 10px', background: 'var(--bg-app)', borderLeft: '3px solid var(--brand-teal)', borderRadius: 4, fontSize: '0.78rem' }}>
                    <strong>Inbound WhatsApp Inquiry</strong>
                    <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>Lead +91 98765 43210 requested the Enterprise Cloud services catalog.</div>
                  </div>
                  <div style={{ padding: '8px 10px', background: 'var(--bg-app)', borderLeft: '3px solid var(--brand-gold)', borderRadius: 4, fontSize: '0.78rem' }}>
                    <strong>Daily Attendance Verification</strong>
                    <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>Standard check-in reminder logged. One-click sign-in available in HR tab.</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Badge (DY - Damini Yadav from screenshot_1340) */}
          <div style={{ position: 'relative' }}>
            <div className="user-profile-pill" onClick={() => setUserMenuOpen(!userMenuOpen)} title="Account Settings" style={{ cursor: 'pointer' }}>
              <div className="user-avatar-circle" style={{ width: 26, height: 26, fontSize: '0.7rem' }}>DY</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>Damini Yadav</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--brand-teal)', fontWeight: 600 }}>Co-Founder &amp; Software Engineer</span>
              </div>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ marginLeft: 2, color: 'var(--text-muted)' }}><path d="m6 9 6 6 6-6"></path></svg>
            </div>

            {userMenuOpen && (
              <div className="user-menu-box" style={{ position: 'absolute', right: 0, top: 46, zIndex: 1000 }}>
                <div className="user-menu-header">
                  <strong>Damini Yadav</strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>tech.karyasaarthi@gmail.com</span>
                  <span className="user-role-chip">Co-Founder &amp; Software Engineer • SSO Active</span>
                </div>
                <div className="user-menu-divider"></div>
                <button className="user-menu-item" onClick={() => { setAuthModalOpen(true); setUserMenuOpen(false); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                  <span>Switch Account</span>
                </button>
                <button className="user-menu-item danger" onClick={() => { showToast('Signed out successfully.'); setUserMenuOpen(false); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MAIN APP SHELL */}
      <div className="app-body" style={{ flex: 1, display: 'flex' }}>
        {/* Left Sidebar (matching screenshot_1340) */}
        <aside className="app-sidebar">
          {/* New Conversation Button */}
          <div className="sidebar-new-chat-wrap">
            <button
              className="btn-new-chat"
              onClick={() => {
                setMessages([
                  {
                    role: 'bot',
                    text: 'Welcome to Saarthi 2.0 by Karya Saarthi. I am here to help you evaluate services, submit project specifications, or review team documentation. What would you like to explore?',
                  },
                ])
                setActiveTab('chat')
                showToast('Started new conversation')
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              <span>+ New Conversation</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="sidebar-nav-section">
            <div className="sidebar-heading">Core Assistant</div>
            <button className={`nav-item-btn ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
              <span>AI Chatbot</span>
              <span className="nav-item-badge">Active</span>
            </button>

            <div className="sidebar-heading">Enterprise Modules</div>
            <button className={`nav-item-btn ${activeTab === 'crm' ? 'active' : ''}`} onClick={() => setActiveTab('crm')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
              <span>CRM & Sales Intelligence</span>
              <span className="nav-item-badge">Phase 3</span>
            </button>

            <button className={`nav-item-btn ${activeTab === 'rag' ? 'active' : ''}`} onClick={() => setActiveTab('rag')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
              <span>Knowledge Base (RAG)</span>
              <span className="nav-item-badge">Phase 1</span>
            </button>

            <button className={`nav-item-btn ${activeTab === 'omnichannel' ? 'active' : ''}`} onClick={() => setActiveTab('omnichannel')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              <span>Omnichannel & WhatsApp</span>
              <span className="nav-item-badge">Phase 4-6</span>
            </button>

            <button className={`nav-item-btn ${activeTab === 'devhub' ? 'active' : ''}`} onClick={() => setActiveTab('devhub')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
              <span>Developer Hub & APIs</span>
              <span className="nav-item-badge">Phase 8</span>
            </button>
          </nav>

          {/* Knowledge Base Widget */}
          <div className="sidebar-kb-widget">
            <div className="kb-title">
              <span>Vector Database</span>
              <span style={{ color: 'var(--brand-teal)' }}>1,248 Docs</span>
            </div>
            <div className="kb-bar">
              <div className="kb-bar-fill" style={{ width: '84%' }}></div>
            </div>
            <div className="kb-caption">
              <span>Pinecone Index</span>
              <span style={{ color: '#10B981' }}>Synced</span>
            </div>
          </div>

          {/* User SSO Footer */}
          <div className="sidebar-user-footer">
            <div className="user-avatar-circle">KS</div>
            <div className="user-meta-wrap">
              <span className="user-name">Karya Saarthi Enterprise</span>
              <span className="user-role">Single Sign-On (Active)</span>
            </div>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="main-content-canvas" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* TAB 1: AI CHATBOT (matches screenshot_1340) */}
          {activeTab === 'chat' && (
            <section id="panel-chat" className="view-panel active" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              {/* Canvas Sub Header */}
              <div className="canvas-sub-header">
                <div className="engine-status-pill">
                  <span className="engine-dot"></span>
                  <span>Saarthi Engine 2.0</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginLeft: 4 }}>• Online</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="ghost-action-btn"
                    onClick={() => {
                      setMessages([])
                      showToast('Chat history cleared')
                    }}
                    title="Clear Conversation History"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                    <span>Clear History</span>
                  </button>
                  <button
                    className="ghost-action-btn"
                    onClick={() => {
                      showToast('Restored previous verified session')
                    }}
                    title="Restore Previous Session"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>
                    <span>Load Previous</span>
                  </button>
                </div>
              </div>

              {/* Chat Messages Feed */}
              <div className="chat-messages-container" style={{ flex: 1, overflowY: 'auto' }}>
                {/* Welcome Hero Banner (centered Saarthi 2.0 emblem from screenshot_1340) */}
                <div className="chat-welcome-hero">
                  <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0" className="welcome-logo-badge" />
                  <h1 className="welcome-title">How can Saarthi 2.0 assist you today?</h1>
                  <p className="welcome-sub">
                    Your intelligent partner for Karya Saarthi services, project scopes, team collaboration, and workflow automation.
                  </p>

                  {/* Quick Action Suggestion Cards */}
                  <div className="quick-prompts-grid">
                    <div className="prompt-card" onClick={() => sendPrompt('What services does Karya Saarthi offer?')}>
                      <div className="prompt-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                      </div>
                      <span className="prompt-card-title">Browse Services</span>
                      <span className="prompt-card-desc">Explore digital engineering, cloud, and AI solutions</span>
                    </div>

                    <div className="prompt-card" onClick={() => sendPrompt('I want to start a custom application project')}>
                      <div className="prompt-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                      </div>
                      <span className="prompt-card-title">Project Consultation</span>
                      <span className="prompt-card-desc">Request scope assessment and timeline estimate</span>
                    </div>

                    <div className="prompt-card" onClick={() => sendPrompt('Summarize our company brochure and pricing tiers')}>
                      <div className="prompt-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                      </div>
                      <span className="prompt-card-title">Pricing & Documentation</span>
                      <span className="prompt-card-desc">Review engagement models and service tiers</span>
                    </div>

                    <div className="prompt-card" onClick={() => sendPrompt('Generate a tailored sales pitch for enterprise clients')}>
                      <div className="prompt-card-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>
                      </div>
                      <span className="prompt-card-title">Sales Proposals</span>
                      <span className="prompt-card-desc">Generate tailored proposals for client scopes</span>
                    </div>
                  </div>
                </div>

                {/* Conversation Stream */}
                {messages.map((m, idx) => (
                  <div key={idx} className={`message-row ${m.role}`}>
                    {m.role === 'bot' && (
                      <div className="message-avatar bot">
                        <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0" />
                      </div>
                    )}
                    <div className="message-bubble" style={{ whiteSpace: 'pre-line' }}>
                      {m.text}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="message-row bot">
                    <div className="message-avatar bot">
                      <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0" />
                    </div>
                    <div className="message-bubble" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span className="pulse-dot"></span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Saarthi 2.0 is reasoning over verified documentation...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Sticky Floating Prompt Input Bar */}
              <div className="chat-input-sticky-area">
                <div className="chat-input-pill-wrapper">
                  <button className="input-action-btn" onClick={() => showToast('Specification document attached.')} title="Attach Document (PDF, Specs)">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l7.88-7.88"></path></svg>
                  </button>

                  <button className={`input-action-btn ${isListening ? 'active' : ''}`} onClick={toggleMic} title="Voice Dictation">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" x2="12" y1="19" y2="22"></line></svg>
                  </button>

                  <input
                    type="text"
                    className="chat-text-input"
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && dispatchMessage()}
                    placeholder={isListening ? 'Listening... Speak now' : 'Type a message or select a suggested topic...'}
                  />

                  <button className="chat-send-btn" onClick={() => dispatchMessage()} title="Send">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  </button>
                </div>
                <div className="input-disclaimer-text">
                  Saarthi 2.0 retrieves context from verified Karya Saarthi documentation.
                </div>
              </div>
            </section>
          )}

          {/* TAB 2: CRM & SALES INTELLIGENCE */}
          {activeTab === 'crm' && (
            <section id="panel-crm" className="view-panel active" style={{ padding: 24, overflowY: 'auto' }}>
              <div className="module-header-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '1.25rem', fontWeight: 800 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand-teal)' }}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                    <span>CRM & Sales Intelligence</span>
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>Opportunity scoring, customized sales proposals, follow-up composition, and live intervention alerts.</p>
                </div>
                <button className="btn btn-outline" onClick={() => setActiveTab('chat')}>← Back to Chatbot</button>
              </div>

              {/* Takeover Banner */}
              <div className="takeover-alert-banner">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="alert-icon-box">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                  </div>
                  <div>
                    <strong className="takeover-title">Human Takeover Alert (Step 21)</strong>
                    <div className="takeover-desc">Customer &apos;Vikram Malhotra&apos; requested immediate project lead review. Sentiment Score: High Intent.</div>
                  </div>
                </div>
                <button className="btn btn-takeover" onClick={() => showToast('Human takeover successfully initiated!')}>
                  Take Over Chat Now
                </button>
              </div>

              <div className="cards-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
                <div className="feature-box">
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>AI Proposal Generator</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 16 }}>Generate instant client scopes based on requirements submitted via chat or WhatsApp.</p>
                  <button className="btn btn-primary" onClick={() => showToast('Generated Custom Enterprise Proposal')}>Generate Enterprise Proposal</button>
                </div>
                <div className="feature-box">
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>Pipeline Velocity</h3>
                  <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
                    <div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-teal)' }}>₹4.8L</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Active Scopes</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10B981' }}>98.6%</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Milestone Delivery</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: KNOWLEDGE BASE (RAG) */}
          {activeTab === 'rag' && (
            <section id="panel-rag" className="view-panel active" style={{ padding: 24, overflowY: 'auto' }}>
              <div className="module-header-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '1.25rem', fontWeight: 800 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand-teal)' }}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
                    <span>Knowledge Base (RAG)</span>
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>Vector database document indexing, similarity chunking, and embedding health status.</p>
                </div>
                <button className="btn btn-outline" onClick={() => setActiveTab('chat')}>← Back to Chatbot</button>
              </div>

              <div className="feature-box">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>Pinecone Vector Index Status</h3>
                <div style={{ display: 'flex', gap: 24, margin: '14px 0' }}>
                  <div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--brand-teal)' }}>1,248</span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Indexed Documents</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981' }}>1536</span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Embedding Dimensions</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981' }}>100%</span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sync Health</div>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => showToast('Vector Index re-synced successfully.')}>Re-index Knowledge Store</button>
              </div>
            </section>
          )}

          {/* TAB 4: OMNICHANNEL & WHATSAPP */}
          {activeTab === 'omnichannel' && (
            <section id="panel-omnichannel" className="view-panel active" style={{ padding: 24, overflowY: 'auto' }}>
              <div className="module-header-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '1.25rem', fontWeight: 800 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand-teal)' }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                    <span>Omnichannel & WhatsApp Cloud Gateway</span>
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>Meta WhatsApp Cloud API integration, real-time message synchronization, and bot handoff.</p>
                </div>
                <button className="btn btn-outline" onClick={() => setActiveTab('chat')}>← Back to Chatbot</button>
              </div>

              <div className="feature-box">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>WhatsApp Gateway Connection</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>Connected phone: <strong>+91 85950 25753</strong> (Karya Saarthi Official Line).</p>
                <a
                  href="https://wa.me/918595025753"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  Open WhatsApp Webhook Tester
                </a>
              </div>
            </section>
          )}

          {/* TAB 5: DEVELOPER HUB & APIS */}
          {activeTab === 'devhub' && (
            <section id="panel-devhub" className="view-panel active" style={{ padding: 24, overflowY: 'auto' }}>
              <div className="module-header-banner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '1.25rem', fontWeight: 800 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--brand-teal)' }}><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
                    <span>Developer Hub & APIs</span>
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>REST endpoints, SDK tokens, telemetry endpoints, and streaming chat completions.</p>
                </div>
                <button className="btn btn-outline" onClick={() => setActiveTab('chat')}>← Back to Chatbot</button>
              </div>

              <div className="feature-box">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>Saarthi API Credentials</h3>
                <div style={{ background: 'var(--bg-app)', padding: '12px 16px', borderRadius: 6, fontFamily: 'monospace', fontSize: '0.8rem', marginBottom: 14 }}>
                  POST /api/saarthi-chat
                  <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>Authorization: Bearer ks_live_9a72f232...</div>
                </div>
                <button className="btn btn-primary" onClick={() => showToast('Copied cURL command to clipboard.')}>Copy API cURL</button>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* FOOTER */}
      <footer className="app-footer">
        <div className="footer-brand-lockup">
          <span>© 2026 Karya Saarthi. All rights reserved.</span>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <Link href="/privacypolicy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</Link>
          <Link href="/how-it-works" style={{ color: 'inherit', textDecoration: 'none' }}>Documentation</Link>
        </div>
      </footer>

      {/* Toast Notification Rack */}
      <div className="toast-rack">
        {toasts.map((t, i) => (
          <div key={i} className="toast-item" style={{ background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--border-strong)', padding: '10px 16px', borderRadius: 8, boxShadow: 'var(--shadow-md)', marginBottom: 8, fontSize: '0.8rem', fontWeight: 600 }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}
