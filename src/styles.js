/**
 * Builds the scoped Claude Desktop ("Absolutely" light + "Claude Warm" dark) & Portrait Mobile stylesheet.
 *
 * Uses 100% stable `[data-slot]` and `data-*` hooks (zero CSS-module hash coupling).
 * Architectural safety invariants:
 * 1. Never override `.dshm-shell` or `.frame` display/grid-template/height (prevents trajectory collapse).
 * 2. Never put resting `transform` on ancestors of fixed overlays/composers/drawers.
 * 3. Never force input/textarea/contenteditable font-size below 16px on touch/narrow viewports.
 * 4. Keep base/layer-1/sidebar-fill opaque so drawers & sheets never bleed through.
 */

import { buildClaudeTokens, DEFAULT_CONFIG, normalizeConfig } from './tokens.js'

const CLAUDE_SANS_STACK =
  "'Google Sans Flex', 'Google Sans', 'Sarasa UI SC', 'PingFang SC', 'Noto Sans CJK SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const CLAUDE_SERIF_STACK =
  "'Anthropic Serif Web', 'Anthropic Serif', 'Anthropic Serif Web Text Light', 'Source Serif 4', 'Sarasa Mono Slab SC', 'Noto Serif CJK SC', 'IBM Plex Serif', 'Songti SC', Georgia, serif"

const CLAUDE_MONO_STACK =
  "'Anthropic Mono Web', 'Anthropic Mono', 'Sarasa Mono Slab SC', 'SF Mono', 'JetBrains Mono', 'Noto Sans Mono CJK SC', Consolas, Menlo, monospace"

function makeSparkDataUri(colorHex) {
  const raysPath =
    'M12 9.7L12 2.6M13.12 10.08L16.1 5.35M13.92 10.92L20.15 7.6M14.2 12.06L19.85 12.26M13.88 13.18L19.9 17.1M13.02 13.94L15.48 18.52M11.94 14.2L11.8 21.25M10.82 13.88L7.76 18.5M10.06 13.06L3.9 16.32M9.8 11.94L4.25 11.74M10.12 10.82L4.1 7.0M10.94 10.06L8.38 5.45'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.3" fill="${colorHex}"/><path d="${raysPath}" stroke="${colorHex}" stroke-width="1.95" stroke-linecap="round"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/**
 * Render fallback token declarations for environments without `ctx.theme.overrideTokens`.
 * @param {Record<string, { light: string, dark: string }>} tokens
 */
function renderFallbackVariables(tokens) {
  const lightLines = []
  const darkLines = []
  for (const [key, pair] of Object.entries(tokens)) {
    lightLines.push(`  ${key}: ${pair.light};`)
    darkLines.push(`  ${key}: ${pair.dark};`)
  }
  return `
html[data-dsh-claude="on"]:not([data-dsh-claude-has-runtime="on"]) body {
${lightLines.join('\n')}
}
html[data-dsh-claude="on"]:not([data-dsh-claude-has-runtime="on"]) body[data-ds-dark-theme] {
${darkLines.join('\n')}
}`
}

/**
 * Generate the full CSS string for the active config.
 * @param {ReturnType<typeof normalizeConfig>} config
 * @param {Record<string, { light: string, dark: string }>} [tokens]
 */
export function buildClaudeStylesheet(config = DEFAULT_CONFIG, tokens = buildClaudeTokens(config)) {
  const cfg = normalizeConfig(config)
  const useTerracotta = cfg.terracottaAccent
  const accentLight = '#D97757'
  const accentLightVal = useTerracotta ? accentLight : '#3D392E'
  const accentDarkVal = useTerracotta ? accentLight : '#C8C3B8'
  const accentSoftLight = useTerracotta ? 'rgba(217, 119, 87, 0.11)' : 'rgba(61, 57, 46, 0.08)'
  const accentSoftDark = useTerracotta ? 'rgba(217, 119, 87, 0.14)' : 'rgba(200, 195, 184, 0.12)'
  const sparkLightUrl = makeSparkDataUri(accentLightVal)
  const sparkDarkUrl = makeSparkDataUri(accentDarkVal)

  return `/* dsh-theme-claude v2.1 — Claude "Absolutely" Light + "Claude Warm" Dark + Wax-Seal Composer */
@keyframes dsh-claude-spark-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

html[data-dsh-claude="on"] {
  --dsh-claude-sans: ${CLAUDE_SANS_STACK};
  --dsh-claude-serif: ${CLAUDE_SERIF_STACK};
  --dsh-claude-mono: ${CLAUDE_MONO_STACK};
  --dsh-claude-accent: ${accentLightVal};
  --dsh-claude-accent-soft: ${accentSoftLight};
  --dsh-claude-spark-url: ${sparkLightUrl};
  --dsh-claude-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(252, 252, 251, 0.84)' : 'rgba(255, 255, 255, 0.98)'};
  --dsh-claude-glass-rim: rgba(31, 30, 29, 0.14);
  --dsh-claude-header-bg: #FCFCFB;
  --dsh-claude-seal-bw: ${useTerracotta ? '2px' : '1px'};
  --dsh-claude-seal-border: ${useTerracotta ? '#DFAC98' : 'rgba(31, 30, 29, 0.18)'};
  --dsh-claude-seal-hover-border: ${useTerracotta ? '#CC876E' : 'rgba(31, 30, 29, 0.28)'};
  --dsh-claude-seal-focus-border: ${useTerracotta ? '#A64229' : '#1F1E1D'};
  --dsh-claude-seal-shadow: ${useTerracotta ? '0 2px 8px -2px rgba(60, 20, 15, 0.05)' : 'none'};
  --dsh-claude-seal-focus-shadow: ${useTerracotta ? '0 6px 20px -4px rgba(166, 66, 41, 0.15)' : '0 4px 14px rgba(31, 30, 29, 0.08)'};
  --dsh-claude-send-bg: ${useTerracotta ? '#D97757' : '#1F1E1D'};
  --dsh-claude-send-hover: ${useTerracotta ? '#C86646' : '#383431'};
  --dsh-claude-send-border: ${useTerracotta ? '#C45F40' : '#1F1E1D'};
  --dsh-claude-send-shadow: ${useTerracotta ? '0 1px 2px rgba(217, 119, 87, 0.25)' : '0 1px 2px rgba(31, 30, 29, 0.20)'};
  --dsh-claude-card-shadow: 0 2px 8px rgba(31, 30, 29, 0.045), 0 1px 2px rgba(31, 30, 29, 0.03);
  --dsh-claude-drawer-shadow: 18px 0 46px rgba(26, 25, 21, 0.14);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(26, 25, 21, 0.13);
}

html[data-dsh-claude="on"]:has(body[data-ds-dark-theme]),
html[data-dsh-claude="on"][data-dsh-claude-scheme="dark"] {
  --dsh-claude-accent: ${accentDarkVal};
  --dsh-claude-accent-soft: ${accentSoftDark};
  --dsh-claude-spark-url: ${sparkDarkUrl};
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(40, 39, 36, 0.84)' : 'rgba(43, 42, 38, 0.98)'};
  --dsh-claude-glass-rim: rgba(243, 240, 228, 0.12);
  --dsh-claude-header-bg: #242320;
  --dsh-claude-seal-border: ${useTerracotta ? '#6E4436' : 'rgba(243, 240, 228, 0.16)'};
  --dsh-claude-seal-hover-border: ${useTerracotta ? '#965944' : 'rgba(243, 240, 228, 0.28)'};
  --dsh-claude-seal-focus-border: ${useTerracotta ? '#D97757' : '#F3F0E4'};
  --dsh-claude-seal-shadow: 0 14px 32px -10px rgba(0, 0, 0, 0.50);
  --dsh-claude-seal-focus-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.60);
  --dsh-claude-send-bg: ${useTerracotta ? '#D97757' : '#F3F0E4'};
  --dsh-claude-send-hover: ${useTerracotta ? '#E08A6B' : '#DAD5C5'};
  --dsh-claude-send-border: rgba(255, 244, 230, 0.24);
  --dsh-claude-send-shadow: inset 0 1px 0 rgba(255, 244, 230, 0.25), 0 2px 6px rgba(0, 0, 0, 0.32);
  --dsh-claude-card-shadow: 0 4px 18px rgba(0, 0, 0, 0.30), 0 1px 3px rgba(0, 0, 0, 0.20);
  --dsh-claude-drawer-shadow: 18px 0 48px rgba(0, 0, 0, 0.50);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(0, 0, 0, 0.52);
}
${renderFallbackVariables(tokens)}

/* --- 1. Typography, Warm Elevation & Shiki Syntax --- */
html[data-dsh-claude="on"] body {
  --dsw-font-family: var(--dsh-claude-sans);
  --dsh-font-family-code-default: var(--dsh-claude-mono);
  --dsw-linear-gradient-think: linear-gradient(180deg, #FCFCFB 20%, rgba(252, 252, 251, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #F7F5F0 20%, rgba(247, 245, 240, 0) 100%);
  --dsw-shadow-lv1: 0 1px 3px 0 rgba(31, 30, 29, 0.04);
  --dsw-shadow-lv1-blur: 0 3px 10px 0 rgba(31, 30, 29, 0.03);
  --dsw-shadow-lv2: 0 4px 14px 0 rgba(31, 30, 29, 0.05), 0 1px 4px 0 rgba(31, 30, 29, 0.03);
  --dsw-shadow-lv3: 0 0 1px 0 rgba(31, 30, 29, 0.16), 0 6px 20px 0 rgba(31, 30, 29, 0.08);
  --dsw-menu-backdrop-filter: ${cfg.liquidGlass ? 'blur(20px) saturate(165%)' : 'none'};
  --dsw-radius-panel: 18px;
  --shiki-foreground: #262422;
  --shiki-background: #F5F3EE;
  --shiki-token-constant: #9E4A2C;
  --shiki-token-string: #15803D;
  --shiki-token-comment: #7A7670;
  --shiki-token-keyword: #B33A5B;
  --shiki-token-parameter: #B45309;
  --shiki-token-function: #5E48A3;
  --shiki-token-string-expression: #15803D;
  --shiki-token-punctuation: #524E49;
  --shiki-token-link: #B85A3A;
}

html[data-dsh-claude="on"] body[data-ds-dark-theme] {
  --dsw-linear-gradient-think: linear-gradient(180deg, #242320 20%, rgba(36, 35, 32, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #1B1A18 20%, rgba(27, 26, 24, 0) 100%);
  --dsw-shadow-lv1: 0 2px 8px 0 rgba(0, 0, 0, 0.24);
  --dsw-shadow-lv2: 0 6px 18px 0 rgba(0, 0, 0, 0.28);
  --dsw-shadow-lv3: 0 0 1px 0 rgba(243, 240, 228, 0.14), 0 16px 38px 0 rgba(0, 0, 0, 0.48);
  --shiki-foreground: #EDE9D9;
  --shiki-background: #1E1D1A;
  --shiki-token-constant: #E5987D;
  --shiki-token-string: #93AE78;
  --shiki-token-comment: #7E7A6B;
  --shiki-token-keyword: #E68AA1;
  --shiki-token-parameter: #DFAF5F;
  --shiki-token-function: #BAA3F5;
  --shiki-token-string-expression: #93AE78;
  --shiki-token-punctuation: #B5B0A1;
  --shiki-token-link: #DFA07E;
}

/* Preserve macOS desktop window vibrancy when running in Electron on darwin */
html[data-dsh-claude="on"][data-platform="darwin"] body {
  --dsw-specific-sidebar-glass-fill: rgba(255, 255, 255, 0.62);
  --dsw-specific-sidebar-glass-hover: rgba(255, 255, 255, 0.40);
  --dsw-specific-sidebar-tint: rgba(247, 245, 240, 0.56);
  --dsw-specific-sidebar-wash-top: rgba(217, 119, 87, 0.04);
  --dsw-specific-sidebar-wash-bottom: rgba(122, 118, 112, 0.05);
}
html[data-dsh-claude="on"][data-platform="darwin"] body[data-ds-dark-theme] {
  --dsw-specific-sidebar-glass-fill: rgba(243, 240, 228, 0.12);
  --dsw-specific-sidebar-glass-hover: rgba(243, 240, 228, 0.18);
  --dsw-specific-sidebar-tint: rgba(27, 26, 24, 0.68);
  --dsw-specific-sidebar-wash-top: rgba(217, 119, 87, 0.05);
  --dsw-specific-sidebar-wash-bottom: rgba(36, 35, 32, 0.12);
}

/* --- 2. Editorial Serif Hierarchy (Headings, Assistant Prose & User Bubble Ink) --- */
html[data-dsh-claude="on"][data-dsh-claude-serif="on"] body {
  --dsw-font-markdown-h1-font-family: var(--dsh-claude-serif);
  --dsw-font-markdown-h2-font-family: var(--dsh-claude-serif);
  --dsw-font-markdown-h1: 600 calc(22px + var(--dsh-content-font-delta, 0px)) / calc(30px + var(--dsh-content-font-delta, 0px)) var(--dsh-claude-serif);
  --dsw-font-markdown-h2: 600 calc(18.5px + var(--dsh-content-font-delta, 0px)) / calc(26px + var(--dsh-content-font-delta, 0px)) var(--dsh-claude-serif);
}

html[data-dsh-claude="on"][data-dsh-claude-serif="on"] :is(
  [data-conversation-content] h1,
  [data-conversation-content] h2,
  [data-conversation-region] h1,
  [data-conversation-region] h2,
  [data-slot="main"] h1,
  [data-slot="sidebar.brand.name"]
) {
  font-family: var(--dsh-claude-serif);
  letter-spacing: -0.015em;
}

/* Match Antigravity Anthropic Serif prose + user bubble ink */
html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-group-part="response"] :is(p, li, blockquote, h1, h2, h3, h4),
html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"] *) :is(p, li, blockquote, h1, h2, h3, h4),
html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-message-bubble] {
  font-family: var(--dsh-claude-serif);
  letter-spacing: -0.003em;
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-group-part="response"] :is(p, li, blockquote) {
  line-height: 1.62;
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] :is(code, pre, kbd, table, [data-disclosure-row], [data-variant="think"], button) {
  font-family: var(--dsw-font-family);
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] :is(code, pre) {
  font-family: var(--dsh-claude-mono);
}

/* --- 3. Claude Spark Brand Marks & Hero Greeting --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.mark"] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex: none;
  background: center / contain no-repeat var(--dsh-claude-spark-url);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.mark"] > * {
  opacity: 0 !important;
  width: 100%;
  height: 100%;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.name"] {
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.015em;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.hero.brand.mark"] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex: none;
  background: center / contain no-repeat var(--dsh-claude-spark-url);
  transition: transform 420ms var(--dsh-claude-spring);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.hero.brand.mark"] > * {
  opacity: 0 !important;
  width: 100%;
  height: 100%;
}

@media (hover: hover) {
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] :has(> [data-slot="conversation.hero.brand.mark"]):hover [data-slot="conversation.hero.brand.mark"] {
    transform: rotate(45deg) scale(1.06);
  }
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] :is(div, section):has(> span > [data-slot="conversation.hero.brand.mark"]) {
  flex-direction: column !important;
  row-gap: 14px !important;
  text-align: center;
  margin-bottom: 6px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"][data-dsh-claude-serif="on"] :is(div, section):has(> span > [data-slot="conversation.hero.brand.mark"]) {
  font-family: var(--dsh-claude-serif);
  font-size: 32px !important;
  line-height: 1.24 !important;
  font-weight: 400 !important;
  letter-spacing: -0.025em;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-phase="hero"] [data-slot="conversation.hero.frame"] canvas {
  opacity: 0 !important;
  pointer-events: none;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-phase="hero"] [data-conversation-content] {
  background: radial-gradient(
    ellipse 64% 46% at 50% 42%,
    var(--dsh-claude-accent-soft),
    transparent 74%
  );
}

/* Replace streaming running whale icon with spinning Claude Spark */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-content] [data-chat-flow] > :not([data-slot]):not([data-chat-history]):not([data-chat-turn-spacer]):not([data-text-interaction-surface]):not([data-chat-flow-key]) {
  color: var(--dsh-claude-accent);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-content] [data-chat-flow] > :not([data-slot]):not([data-chat-history]):not([data-chat-turn-spacer]):not([data-text-interaction-surface]):not([data-chat-flow-key]) > div > span:first-child {
  background: center / contain no-repeat var(--dsh-claude-spark-url) !important;
  animation: dsh-claude-spark-spin 3.2s linear infinite;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-content] [data-chat-flow] > :not([data-slot]):not([data-chat-history]):not([data-chat-turn-spacer]):not([data-text-interaction-surface]):not([data-chat-flow-key]) > div > span:first-child > * {
  opacity: 0 !important;
}

/* --- 4. Right-Aligned Warm Bordered Pill User Bubbles (Absolutely / Claude Warm) --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-content] {
  --dsh-chat-content-width-resolved: var(
    --dsh-chat-user-width,
    clamp(660px, calc(var(--dsh-conversation-column-width) * 0.62), 780px)
  );
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-pending-steering], [data-submission-echo]) {
  margin-top: 18px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] [data-message-bubble] {
  background: var(--dsw-specific-bubble) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-radius: 16px !important;
  padding: 9px 15px !important;
  box-shadow: none !important;
  color: var(--dsw-alias-label-primary) !important;
}

/* --- 5. Understated Warm Sidebar, Crisp Flat Header & Sleek Underline Tabs --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.session.action"] > button {
  background: transparent !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 500;
  border-radius: 10px !important;
  box-shadow: none !important;
}

@media (hover: hover) {
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.session.action"] > button:hover {
    background: var(--dsw-alias-interactive-bg-hover) !important;
  }
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"] {
  border-radius: 8px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"][aria-current="page"],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"][data-selected="true"] {
  background: var(--dsw-specific-sidebar-nav-item-active) !important;
  color: #0A0A0A !important;
  font-weight: 500;
  box-shadow: none !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"]:has(body[data-ds-dark-theme]) [data-slot="sidebar"] [data-row-key^="session:"][aria-current="page"],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"]:has(body[data-ds-dark-theme]) [data-slot="sidebar"] [data-row-key^="session:"][data-selected="true"],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"][data-dsh-claude-scheme="dark"] [data-slot="sidebar"] [data-row-key^="session:"][aria-current="page"],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"][data-dsh-claude-scheme="dark"] [data-slot="sidebar"] [data-row-key^="session:"][data-selected="true"] {
  color: #FCF9EF !important;
  box-shadow: inset 2px 0 0 rgba(217, 119, 87, 0.65) !important;
}

/* Crisp flat editorial header with hairline bottom divider */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.header"] > header {
  background: var(--dsh-claude-header-bg) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  border-bottom: 1px solid var(--dsw-alias-border-l2) !important;
}

/* Sleek low-profile underline tabs (matches clean Antigravity chrome) */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] {
  display: inline-flex;
  align-items: center;
  gap: 20px !important;
  padding: 0 !important;
  min-height: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  border: none !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"] {
  padding: 6px 2px 9px !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"][aria-selected="true"] {
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 600;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"][aria-selected="true"]::after {
  display: block !important;
  background: var(--dsh-claude-accent) !important;
}

/* --- 6. Signature Wax-Seal Terracotta-Framed Composer & Circular Send CTA --- */
html[data-dsh-claude="on"] [data-composer-card] {
  --dsw-elevation-stroke-color: transparent !important;
  background: var(--dsw-specific-input-major) !important;
  border: var(--dsh-claude-seal-bw) solid var(--dsh-claude-seal-border) !important;
  border-radius: 18px !important;
  box-shadow: var(--dsh-claude-seal-shadow) !important;
  outline: none !important;
  transition: border-color 180ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) {
  html[data-dsh-claude="on"] [data-composer-card]:hover:not(:focus-within) {
    border-color: var(--dsh-claude-seal-hover-border) !important;
  }
}

html[data-dsh-claude="on"] [data-composer-card]:focus-within {
  border-color: var(--dsh-claude-seal-focus-border) !important;
  box-shadow: var(--dsh-claude-seal-focus-shadow) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-phase="hero"] [data-composer-card] {
  padding-top: 10px;
  border-radius: 18px !important;
}

/* Circular wax-seal terracotta Send / Stop CTA (exclude menu/listbox triggers such as ModelSelect) */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy]:not([aria-haspopup]),
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button:not([aria-haspopup]):has(+ button[aria-busy]:not([aria-haspopup])) {
  border-radius: 9999px !important;
  width: 32px;
  height: 32px;
  background: var(--dsh-claude-send-bg) !important;
  border: 1px solid var(--dsh-claude-send-border) !important;
  color: ${useTerracotta ? '#FFFFFF' : 'var(--dsw-alias-label-primary-inverted)'} !important;
  box-shadow: var(--dsh-claude-send-shadow) !important;
}

@media (hover: hover) {
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy]:not([aria-haspopup]):hover:not(:disabled),
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button:not([aria-haspopup]):has(+ button[aria-busy]:not([aria-haspopup])):hover:not(:disabled) {
    background: var(--dsh-claude-send-hover) !important;
  }
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy]:not([aria-haspopup]):disabled {
  box-shadow: none !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-haspopup="listbox"] {
  border-radius: 9999px !important;
}

html[data-dsh-claude="on"] [data-conversation-content] [data-composer-seat],
html[data-dsh-claude="on"] [data-conversation-region="composer"] {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px,
    color-mix(in srgb, var(--dsw-alias-bg-base) 94%, transparent) 24px,
    var(--dsw-alias-bg-base) 38px
  );
}

/* --- 7. Crisp Elevated Cards: Thinking Accordion, Blockquotes, Code & Tables --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"] {
  background: var(--dsw-specific-sidebar-fill);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  padding: 4px 12px;
  margin: 4px 0;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"]:not([data-expanded]) {
  height: auto !important;
  min-height: calc(32px + var(--dsh-content-font-delta, 0px));
  contain: layout !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"][data-expanded] {
  padding-bottom: 10px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"][data-expanded] [data-disclosure-header] {
  background: var(--dsw-specific-sidebar-fill) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"] [data-text-interaction-source] {
  border-left: 2px solid var(--dsw-alias-border-l3);
  margin-left: 8px;
  padding-left: 14px !important;
  color: var(--dsw-alias-label-secondary);
}

html[data-dsh-claude="on"] [data-conversation-content] blockquote {
  margin: 0;
  padding: 8px 14px;
  border-left: 3px solid var(--dsh-claude-accent);
  border-radius: 0 8px 8px 0;
  background: var(--dsh-claude-accent-soft);
  color: var(--dsw-alias-label-primary);
}

html[data-dsh-claude="on"] [data-conversation-content] blockquote > p:first-child {
  margin-top: 0;
}
html[data-dsh-claude="on"] [data-conversation-content] blockquote > p:last-child {
  margin-bottom: 0;
}

html[data-dsh-claude="on"] [data-conversation-content] pre {
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-markdown-code-block);
  box-shadow: none;
}

html[data-dsh-claude="on"] [data-conversation-content] :not(pre) > code {
  border-radius: 5px;
  padding: 0.1em 0.36em;
  border: 1px solid rgba(31, 30, 29, 0.12);
  background: #F2EFE7;
  color: #262422;
}

html[data-dsh-claude="on"]:has(body[data-ds-dark-theme]) [data-conversation-content] :not(pre) > code,
html[data-dsh-claude="on"][data-dsh-claude-scheme="dark"] [data-conversation-content] :not(pre) > code {
  border: 1px solid rgba(217, 119, 87, 0.24);
  background: rgba(217, 119, 87, 0.12);
  color: #F0B89E;
}

html[data-dsh-claude="on"] [data-conversation-content] table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}

html[data-dsh-claude="on"] [data-conversation-content] thead th {
  background: var(--dsw-alias-markdown-code-block-banner);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"] [data-conversation-content] tbody tr:nth-child(even) td {
  background: color-mix(in srgb, var(--dsw-alias-markdown-code-block) 45%, transparent);
}

html[data-dsh-claude="on"] [data-conversation-content] th,
html[data-dsh-claude="on"] [data-conversation-content] td {
  border-color: var(--dsw-alias-border-l1);
}

/* --- 8. Elevated Menus, Cordis Panels & Modals --- */
html[data-dsh-claude="on"][data-dsh-claude-glass="on"] [data-menu-material="translucent"] {
  background: var(--dsh-claude-glass-bg);
  -webkit-backdrop-filter: blur(20px) saturate(165%);
  backdrop-filter: blur(20px) saturate(165%);
  border: 1px solid var(--dsh-claude-glass-rim);
  box-shadow: var(--dsw-shadow-lv3);
}

html[data-dsh-claude="on"] [data-cordis-panel] {
  border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-shadow-lv3);
}

html[data-dsh-claude="on"] [data-question-key] > section,
html[data-dsh-claude="on"] [data-plan-review-key] > section,
html[data-dsh-claude="on"] [role="dialog"] {
  border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsw-shadow-lv3);
}

/* --- 9. Tactile Spring Micro-Interactions (leaf buttons only) --- */
@media (prefers-reduced-motion: no-preference) {
  html[data-dsh-claude="on"][data-dsh-claude-motion="on"] :is(
    [data-composer-card] button,
    [data-slot="sidebar"] button,
    [data-slot="main"] button,
    [data-conversation-tabs] [role="tab"],
    .dshm-panelBack
  ) {
    transition:
      transform 180ms var(--dsh-claude-spring),
      background-color 160ms ease,
      border-color 160ms ease,
      box-shadow 180ms ease;
  }

  html[data-dsh-claude="on"][data-dsh-claude-motion="on"] :is(
    [data-composer-card] button:not(:disabled),
    [data-conversation-tabs] [role="tab"],
    .dshm-panelBack:not(:disabled)
  ):active {
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  html[data-dsh-claude="on"] * {
    animation-duration: 0.01ms !important;
  }
}

@media (prefers-reduced-transparency: reduce) {
  html[data-dsh-claude="on"][data-dsh-claude-glass="on"] [data-menu-material="translucent"] {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: var(--dsw-alias-bg-layer-1);
  }
}

/* ============================================================================
 * 10. PORTRAIT MOBILE & NARROW VIEWPORT OVERHAUL
 * Covers BOTH:
 *   1) dsh-mobile dedicated shell (.dshm-shell, .dshm-drawer, .dshm-details, .dshm-panelNav)
 *   2) Stock DSH Web narrow drawer mode ([data-sidebar-drawer], <= 767px)
 * Never mutates .dshm-shell or .frame grid geometry or display properties.
 * ============================================================================ */

/* --- dsh-mobile Shell Surfaces (Opaque Drawer, Floating Capsule Nav, Details Sheet, Reading Pill) --- */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer {
  background-color: var(--dsw-specific-sidebar-fill, #F7F5F0);
  background-image: none;
  border-right: 1px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer[data-open="true"] {
  border-radius: 0 24px 24px 0;
  box-shadow: var(--dsh-claude-drawer-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-scrim {
  background: var(--dsw-alias-bg-mask-1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-details {
  background-color: var(--dsw-alias-bg-layer-1, #FFFFFF);
  background-image: none;
  border-left: 1px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell[data-dshm-wide="1"] .dshm-details[data-open="true"]:not([data-rightbar-fullscreen="true"]) {
  border-radius: 20px 0 0 20px;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelNav {
  background-color: var(--dsw-alias-bg-base, #FCFCFB);
  background-image: linear-gradient(
    to bottom,
    var(--dsw-alias-bg-base, #FCFCFB) 75%,
    color-mix(in srgb, var(--dsw-alias-bg-base, #FCFCFB) 90%, transparent)
  );
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelBack {
  min-height: 44px;
  padding: 6px 14px 6px 10px;
  border-radius: 9999px;
  background: var(--dsw-alias-button-floating-fill);
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsh-claude-card-shadow);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelBack:hover {
  background: var(--dsw-alias-button-floating-hover);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell:not([data-dshm-wide="1"]) [data-cordis-panel] {
  border-radius: 24px !important;
  background: var(--dsw-alias-bg-layer-1) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  box-shadow: var(--dsh-claude-sheet-shadow) !important;
}

/* dsh-mobile reading mode collapsed composer pill */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-dsh-mobile-composer-collapsed="true"] [data-composer-card] {
  border-radius: 9999px !important;
  background: var(--dsh-claude-glass-bg) !important;
  -webkit-backdrop-filter: blur(20px) saturate(165%);
  backdrop-filter: blur(20px) saturate(165%);
  border: 1.5px solid var(--dsh-claude-seal-border) !important;
  box-shadow: var(--dsh-claude-card-shadow) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-dsh-mobile-composer-collapsed="true"] [data-composer-card]::before {
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}

/* --- Stock DSH Narrow Drawer Mode (<768px without dsh-mobile) --- */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer] [data-sidebar-mask] {
  background: var(--dsw-alias-bg-mask-1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer]:not([data-sidebar-collapsed]) [data-slot="sidebar"] {
  border-radius: 0 24px 24px 0;
  overflow: hidden;
  box-shadow: var(--dsh-claude-drawer-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer] [data-shell-leading] button {
  min-width: 36px;
  min-height: 36px;
  border-radius: 9999px;
  background: var(--dsh-claude-glass-bg);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  backdrop-filter: blur(18px) saturate(165%);
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsw-shadow-lv1);
}

/* --- Portrait Mobile Viewport Refinements (<= 767px) --- */
@media (max-width: 767px) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] {
    --dsh-composer-side-clearance: 12px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-slot="conversation.header"] > header,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell header {
    border-bottom-color: var(--dsw-alias-border-l2);
  }

  /* Compact Hero for portrait mobile */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-slot="conversation.hero.brand.mark"] {
    width: 34px;
    height: 34px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"][data-dsh-claude-serif="on"] :is(div, section):has(> span > [data-slot="conversation.hero.brand.mark"]) {
    font-size: 26px !important;
    row-gap: 10px !important;
  }

  /* Right-aligned portrait user bubbles cap cleanly at 88% */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"]) :has(> [data-message-bubble]) {
    max-width: 88% !important;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] {
    border-radius: 20px !important;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy]:not([aria-haspopup]),
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-composer-card] button:not([aria-haspopup]):has(+ button[aria-busy]:not([aria-haspopup])) {
    border-radius: 9999px !important;
    width: 36px;
    height: 36px;
  }

  /* On stock narrow web (not inside .dshm-shell), honor safe-area bottom inset */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] body:not(:has(.dshm-shell)) [data-composer-dock] {
    padding-bottom: max(6px, env(safe-area-inset-bottom));
  }

  /* Scale editorial serif headings cleanly for portrait screens */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-serif="on"] [data-conversation-content] h1 {
    font-size: calc(20px + var(--dsh-content-font-delta, 0px));
    line-height: calc(28px + var(--dsh-content-font-delta, 0px));
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-serif="on"] [data-conversation-content] h2 {
    font-size: calc(17.5px + var(--dsh-content-font-delta, 0px));
    line-height: calc(25px + var(--dsh-content-font-delta, 0px));
  }

  /* Prevent horizontal page overflow on tables and code blocks */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] pre,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] table {
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  /* Bottom-sheet polish with subtle top grabber pill */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-question-key] > section,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-plan-review-key] > section {
    position: relative;
    padding-top: 10px;
    border-radius: 24px !important;
    background: var(--dsw-alias-bg-layer-1) !important;
    border: 1px solid var(--dsw-alias-border-l2) !important;
    box-shadow: var(--dsh-claude-sheet-shadow) !important;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-question-key] > section::before,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-plan-review-key] > section::before {
    content: '';
    display: block;
    width: 36px;
    height: 4px;
    margin: 0 auto 6px;
    border-radius: 9999px;
    background: var(--dsw-alias-border-l4);
  }
}

/* Extra-narrow portrait phones (360px - 480px) */
@media (max-width: 480px) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] {
    --dsh-composer-side-clearance: 8px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] {
    border-radius: 18px !important;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] blockquote {
    padding: 8px 12px;
  }
}

/* Touch-primary ergonomics: comfortable hit targets without breaking 16px Safari input floor */
@media (pointer: coarse) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] :is(button, select) {
    min-height: 36px;
    touch-action: manipulation;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] :is(input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"], [contenteditable=""]) {
    font-size: max(16px, var(--dsh-content-font-size, 14px));
  }
}
`
}
