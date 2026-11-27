/**
 * Builds the scoped Claude Desktop + iOS 26 Liquid Glass + Portrait Mobile stylesheet.
 *
 * Uses 100% stable `[data-slot]` and `data-*` hooks (zero CSS-module hash coupling).
 * Architectural safety invariants:
 * 1. Never override `.dshm-shell` or `.frame` display/grid-template/height (prevents trajectory collapse).
 * 2. Never put resting `transform` on ancestors of fixed overlays/composers/drawers.
 * 3. Never force input/textarea/contenteditable font-size below 16px on touch/narrow viewports.
 * 4. Keep base/layer-1/sidebar-fill opaque so drawers & sheets never bleed through.
 */

import { buildClaudeTokens, DEFAULT_CONFIG, normalizeConfig } from './tokens.js'

const CLAUDE_SERIF_STACK =
  "'Anthropic Serif Web', 'Anthropic Serif', 'Source Serif 4', 'Noto Serif CJK SC', 'IBM Plex Serif', 'Songti SC', 'STSong', Georgia, 'Times New Roman', serif"

const CLAUDE_MONO_STACK =
  "'Anthropic Mono Web', 'SF Mono', 'JetBrains Mono', 'Fira Code', 'Noto Sans Mono CJK SC', Consolas, Menlo, monospace"

function makeSparkDataUri(colorHex) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke="${colorHex}" stroke-width="5.2" stroke-linecap="round"><line x1="32" y1="7" x2="32" y2="57"/><line x1="7" y1="32" x2="57" y2="32"/><line x1="14.32" y1="14.32" x2="49.68" y2="49.68"/><line x1="49.68" y1="14.32" x2="14.32" y2="49.68"/><line x1="22.43" y1="8.91" x2="41.57" y2="55.09"/><line x1="55.09" y1="22.43" x2="8.91" y2="41.57"/><line x1="41.57" y1="8.91" x2="22.43" y2="55.09"/><line x1="8.91" y1="22.43" x2="55.09" y2="41.57"/></g><circle cx="32" cy="32" r="5.5" fill="${colorHex}"/></svg>`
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
  const accentLight = cfg.terracottaAccent ? '#D97757' : '#3D392E'
  const accentDark = cfg.terracottaAccent ? '#E28566' : '#C8C3B8'
  const accentSoftLight = cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.11)' : 'rgba(61, 57, 46, 0.08)'
  const accentSoftDark = cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.15)' : 'rgba(200, 195, 184, 0.12)'
  const newChatBgLight = cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.11)' : 'rgba(61, 57, 46, 0.07)'
  const newChatBgHoverLight = cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.18)' : 'rgba(61, 57, 46, 0.12)'
  const newChatBorderLight = cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.26)' : 'rgba(38, 34, 28, 0.12)'
  const newChatInkLight = cfg.terracottaAccent ? '#B44F2D' : '#1A1915'
  const newChatBgDark = cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.14)' : 'rgba(242, 240, 233, 0.09)'
  const newChatBgHoverDark = cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.22)' : 'rgba(242, 240, 233, 0.15)'
  const newChatBorderDark = cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.28)' : 'rgba(242, 240, 233, 0.14)'
  const newChatInkDark = cfg.terracottaAccent ? '#F09D80' : '#F2F0E9'
  const sparkLightUrl = makeSparkDataUri(accentLight)
  const sparkDarkUrl = makeSparkDataUri(accentDark)

  return `/* dsh-theme-claude v2.0 — Structural Claude Desktop + iOS 26 Liquid Glass for DeepSeek Harness */
@keyframes dsh-claude-spark-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

html[data-dsh-claude="on"] {
  --dsh-claude-serif: ${CLAUDE_SERIF_STACK};
  --dsh-claude-mono: ${CLAUDE_MONO_STACK};
  --dsh-claude-accent: ${accentLight};
  --dsh-claude-accent-soft: ${accentSoftLight};
  --dsh-claude-spark-url: ${sparkLightUrl};
  --dsh-claude-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(250, 249, 245, 0.78)' : 'rgba(250, 249, 245, 0.96)'};
  --dsh-claude-glass-rim: rgba(255, 255, 255, 0.80);
  --dsh-claude-header-bg: ${cfg.liquidGlass ? 'rgba(250, 249, 245, 0.80)' : '#FAF9F5'};
  --dsh-claude-newchat-bg: ${newChatBgLight};
  --dsh-claude-newchat-hover: ${newChatBgHoverLight};
  --dsh-claude-newchat-border: ${newChatBorderLight};
  --dsh-claude-newchat-ink: ${newChatInkLight};
  --dsh-claude-card-shadow: 0 4px 16px rgba(26, 25, 21, 0.055), 0 1px 3px rgba(26, 25, 21, 0.035);
  --dsh-claude-composer-shadow: 0 0 0 0.5px rgba(61, 57, 41, 0.13), 0 6px 24px rgba(26, 25, 21, 0.065), 0 1px 4px rgba(26, 25, 21, 0.035);
  --dsh-claude-composer-focus-shadow: 0 0 0 1.5px ${cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.40)' : 'rgba(61, 57, 41, 0.30)'}, 0 10px 30px rgba(26, 25, 21, 0.09);
  --dsh-claude-send-shadow: 0 2px 8px ${cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.30)' : 'rgba(26, 25, 21, 0.18)'};
  --dsh-claude-drawer-shadow: 18px 0 46px rgba(26, 25, 21, 0.14);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(26, 25, 21, 0.13);
}

html[data-dsh-claude="on"]:has(body[data-ds-dark-theme]),
html[data-dsh-claude="on"][data-dsh-claude-scheme="dark"] {
  --dsh-claude-accent: ${accentDark};
  --dsh-claude-accent-soft: ${accentSoftDark};
  --dsh-claude-spark-url: ${sparkDarkUrl};
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(32, 32, 30, 0.78)' : 'rgba(36, 36, 34, 0.96)'};
  --dsh-claude-glass-rim: rgba(242, 240, 233, 0.14);
  --dsh-claude-header-bg: ${cfg.liquidGlass ? 'rgba(25, 25, 24, 0.82)' : '#191918'};
  --dsh-claude-newchat-bg: ${newChatBgDark};
  --dsh-claude-newchat-hover: ${newChatBgHoverDark};
  --dsh-claude-newchat-border: ${newChatBorderDark};
  --dsh-claude-newchat-ink: ${newChatInkDark};
  --dsh-claude-card-shadow: 0 4px 18px rgba(0, 0, 0, 0.30), 0 1px 3px rgba(0, 0, 0, 0.20);
  --dsh-claude-composer-shadow: 0 0 0 0.5px rgba(242, 240, 233, 0.13), 0 8px 28px rgba(0, 0, 0, 0.34);
  --dsh-claude-composer-focus-shadow: 0 0 0 1.5px ${cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.44)' : 'rgba(242, 240, 233, 0.32)'}, 0 12px 32px rgba(0, 0, 0, 0.42);
  --dsh-claude-send-shadow: 0 2px 10px ${cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.28)' : 'rgba(0, 0, 0, 0.34)'};
  --dsh-claude-drawer-shadow: 18px 0 48px rgba(0, 0, 0, 0.46);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(0, 0, 0, 0.48);
}
${renderFallbackVariables(tokens)}

/* --- 1. Warm Elevation, Shiki Syntax & Anthropic Font Stacks --- */
html[data-dsh-claude="on"] body {
  --dsh-font-family-code-default: var(--dsh-claude-mono);
  --dsw-linear-gradient-think: linear-gradient(180deg, #FAF9F5 20%, rgba(250, 249, 245, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #F3F1EA 20%, rgba(243, 241, 234, 0) 100%);
  --dsw-shadow-lv1: 0 2px 6px 0 rgba(26, 25, 21, 0.045);
  --dsw-shadow-lv1-blur: 0 4px 14px 0 rgba(26, 25, 21, 0.03);
  --dsw-shadow-lv2: 0 4px 14px 0 rgba(26, 25, 21, 0.045), 0 2px 6px 0 rgba(26, 25, 21, 0.03);
  --dsw-shadow-lv3: 0 0 1px 0 rgba(26, 25, 21, 0.16), 0 4px 12px 0 rgba(26, 25, 21, 0.04), 0 14px 34px 0 rgba(26, 25, 21, 0.08);
  --dsw-menu-backdrop-filter: ${cfg.liquidGlass ? 'blur(24px) saturate(175%)' : 'none'};
  --dsw-radius-panel: 22px;
  --shiki-foreground: #1A1915;
  --shiki-background: #F4F1EA;
  --shiki-token-constant: #9E4A2C;
  --shiki-token-string: #2F7A48;
  --shiki-token-comment: #8D887D;
  --shiki-token-keyword: #B33A5B;
  --shiki-token-parameter: #B5621E;
  --shiki-token-function: #5E48A3;
  --shiki-token-string-expression: #2F7A48;
  --shiki-token-punctuation: #5C5850;
  --shiki-token-link: #B85A3A;
}

html[data-dsh-claude="on"] body[data-ds-dark-theme] {
  --dsw-linear-gradient-think: linear-gradient(180deg, #191918 20%, rgba(25, 25, 24, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #242422 20%, rgba(36, 36, 34, 0) 100%);
  --dsw-shadow-lv1: 0 2px 8px 0 rgba(0, 0, 0, 0.24);
  --dsw-shadow-lv2: 0 6px 18px 0 rgba(0, 0, 0, 0.28);
  --dsw-shadow-lv3: 0 0 1px 0 rgba(242, 240, 233, 0.14), 0 16px 38px 0 rgba(0, 0, 0, 0.48);
  --shiki-foreground: #F2F0E9;
  --shiki-background: #20201E;
  --shiki-token-constant: #E5987D;
  --shiki-token-string: #88C999;
  --shiki-token-comment: #7E7B73;
  --shiki-token-keyword: #E68AA1;
  --shiki-token-parameter: #E8B372;
  --shiki-token-function: #BAA3F5;
  --shiki-token-string-expression: #88C999;
  --shiki-token-punctuation: #B5B1A7;
  --shiki-token-link: #E99476;
}

/* Preserve macOS desktop window vibrancy when running in Electron on darwin */
html[data-dsh-claude="on"][data-platform="darwin"] body {
  --dsw-specific-sidebar-glass-fill: rgba(255, 255, 255, 0.62);
  --dsw-specific-sidebar-glass-hover: rgba(255, 255, 255, 0.40);
  --dsw-specific-sidebar-tint: rgba(243, 241, 234, 0.56);
  --dsw-specific-sidebar-wash-top: rgba(217, 119, 87, 0.05);
  --dsw-specific-sidebar-wash-bottom: rgba(158, 154, 144, 0.06);
}
html[data-dsh-claude="on"][data-platform="darwin"] body[data-ds-dark-theme] {
  --dsw-specific-sidebar-glass-fill: rgba(242, 240, 233, 0.12);
  --dsw-specific-sidebar-glass-hover: rgba(242, 240, 233, 0.18);
  --dsw-specific-sidebar-tint: rgba(20, 20, 19, 0.64);
  --dsw-specific-sidebar-wash-top: rgba(226, 133, 102, 0.05);
  --dsw-specific-sidebar-wash-bottom: rgba(25, 25, 24, 0.12);
}

/* --- 2. Editorial Serif Hierarchy (Headings + Claude Assistant Serif Prose) --- */
html[data-dsh-claude="on"][data-dsh-claude-serif="on"] body {
  --dsw-font-markdown-h1-font-family: var(--dsh-claude-serif);
  --dsw-font-markdown-h2-font-family: var(--dsh-claude-serif);
  --dsw-font-markdown-h1: 600 calc(23px + var(--dsh-content-font-delta, 0px)) / calc(32px + var(--dsh-content-font-delta, 0px)) var(--dsh-claude-serif);
  --dsw-font-markdown-h2: 600 calc(19.5px + var(--dsh-content-font-delta, 0px)) / calc(28px + var(--dsh-content-font-delta, 0px)) var(--dsh-claude-serif);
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
  letter-spacing: -0.02em;
}

/* Claude's iconic editorial distinction: Assistant answers in warm Serif, UI/User/Code in Sans/Mono */
html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-group-part="response"] :is(p, li, blockquote, h1, h2, h3, h4),
html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"] *) :is(p, li, blockquote, h1, h2, h3, h4) {
  font-family: var(--dsh-claude-serif);
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] [data-chat-group-part="response"] :is(p, li) {
  line-height: calc(26px + var(--dsh-content-font-delta, 0px));
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] :is(code, pre, kbd, table, [data-disclosure-row], [data-variant="think"], button) {
  font-family: var(--dsw-font-family);
}

html[data-dsh-claude="on"][data-dsh-claude-prose="on"] [data-chat-flow] :is(code, pre) {
  font-family: var(--ds-font-family-code);
}

/* --- 3. Claude Brand Marks (Claude Spark Starburst) & Editorial Hero --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.mark"] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  flex: none;
  background: center / contain no-repeat var(--dsh-claude-spark-url);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.mark"] > * {
  opacity: 0 !important;
  width: 100%;
  height: 100%;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.brand.name"] {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.015em;
}

/* Hero Spark & Serene Editorial Greeting */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.hero.brand.mark"] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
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

/* Transform Hero headline container into Claude's centered stacked greeting */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] :is(div, section):has(> span > [data-slot="conversation.hero.brand.mark"]) {
  flex-direction: column !important;
  row-gap: 14px !important;
  text-align: center;
  margin-bottom: 6px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"][data-dsh-claude-serif="on"] :is(div, section):has(> span > [data-slot="conversation.hero.brand.mark"]) {
  font-family: var(--dsh-claude-serif);
  font-size: 33px !important;
  line-height: 1.24 !important;
  font-weight: 400 !important;
  letter-spacing: -0.025em;
}

/* Mute pixel whale canvas in Hero and add subtle warm terracotta ambient aura */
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

/* --- 4. Claude Layout: Left-Aligned User Prompt Cards & Chapter Rhythm --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-content] {
  --dsh-chat-content-width-resolved: var(
    --dsh-chat-user-width,
    clamp(660px, calc(var(--dsh-conversation-column-width) * 0.60), 760px)
  );
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-pending-steering], [data-submission-echo]) {
  margin-top: 20px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"]) :has(> [data-message-bubble]),
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"]) :has(> * > [data-message-bubble]) {
  align-items: flex-start !important;
  max-width: min(92%, 660px) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-chat-flow] [data-message-bubble] {
  background: var(--dsw-specific-bubble) !important;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 16px !important;
  padding: 11px 16px !important;
  box-shadow: var(--dsw-shadow-lv1);
  font-family: var(--dsw-font-family);
}

/* --- 5. Claude Sidebar, Frosted Header & Segmented Pill Tabs --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.session.action"] > button {
  background: var(--dsh-claude-newchat-bg);
  border-color: var(--dsh-claude-newchat-border);
  color: var(--dsh-claude-newchat-ink);
  font-weight: 500;
  border-radius: 12px;
}

@media (hover: hover) {
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar.session.action"] > button:hover {
    background: var(--dsh-claude-newchat-hover);
  }
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"] {
  border-radius: 10px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"][aria-current="page"],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="sidebar"] [data-row-key^="session:"][data-selected="true"] {
  background: var(--dsw-specific-sidebar-nav-item-active);
  box-shadow: inset 2.5px 0 0 var(--dsh-claude-accent);
}

/* Frosted glass header */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.header"] > header {
  background: var(--dsh-claude-header-bg);
  -webkit-backdrop-filter: ${cfg.liquidGlass ? 'blur(20px) saturate(160%)' : 'none'};
  backdrop-filter: ${cfg.liquidGlass ? 'blur(20px) saturate(160%)' : 'none'};
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}

/* iOS 26 / Claude Segmented Pill Tabs */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] {
  display: inline-flex;
  align-items: center;
  gap: 2px !important;
  padding: 3px;
  min-height: 0 !important;
  border-radius: 11px;
  background: var(--dsw-alias-bg-overlay);
  border: 0.5px solid var(--dsw-alias-border-l1);
  margin-bottom: 6px;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"] {
  min-height: 26px !important;
  margin: 0 !important;
  padding: 4px 12px !important;
  border-radius: 8px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"]::after {
  display: none !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-conversation-tabs] [role="tab"][aria-selected="true"] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: var(--dsw-shadow-lv1);
}

/* --- 6. Claude Elevated Stationery Composer & Rounded-Square Terracotta Send Button --- */
html[data-dsh-claude="on"] [data-composer-card] {
  background: var(--dsw-specific-input-major);
  border-radius: 20px;
  box-shadow: var(--dsh-claude-composer-shadow);
  transition: box-shadow 220ms var(--dsh-claude-spring);
}

html[data-dsh-claude="on"] [data-composer-card]:focus-within {
  box-shadow: var(--dsh-claude-composer-focus-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-phase="hero"] [data-composer-card] {
  padding-top: 12px;
  border-radius: 22px;
}

/* Claude's signature rounded-square terracotta Send / Stop CTA */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy],
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy] + button {
  border-radius: 10px !important;
  width: 34px;
  height: 34px;
  background: var(--dsw-alias-button-info-fill);
  color: var(--dsw-alias-label-on-color);
  box-shadow: var(--dsh-claude-send-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy]:disabled {
  box-shadow: none;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-haspopup="listbox"] {
  border-radius: 10px !important;
}

html[data-dsh-claude="on"] [data-conversation-content] [data-composer-seat],
html[data-dsh-claude="on"] [data-conversation-region="composer"] {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px,
    color-mix(in srgb, var(--dsw-alias-bg-base) 93%, transparent) 26px,
    var(--dsw-alias-bg-base) 40px
  );
}

/* --- 7. Claude Artifact Cards: Thinking Accordion, Blockquotes, Code & Tables --- */
html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"] {
  background: var(--dsw-alias-markdown-code-block);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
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
  background: var(--dsw-alias-markdown-code-block) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-variant="think"] [data-text-interaction-source] {
  border-left: 2px solid var(--dsw-alias-border-l3);
  margin-left: 8px;
  padding-left: 14px !important;
  color: var(--dsw-alias-label-secondary);
}

html[data-dsh-claude="on"] [data-conversation-content] blockquote {
  margin: 0;
  padding: 10px 15px;
  border-left: 3px solid var(--dsh-claude-accent);
  border-radius: 0 12px 12px 0;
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
  border-radius: 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-markdown-code-block);
  box-shadow: var(--dsw-shadow-lv1);
}

html[data-dsh-claude="on"] [data-conversation-content] :not(pre) > code {
  border-radius: 6px;
  padding: 1px 5px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-markdown-inline-code);
}

html[data-dsh-claude="on"] [data-conversation-content] table {
  border-collapse: separate;
  border-spacing: 0;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}

html[data-dsh-claude="on"] [data-conversation-content] thead th {
  background: var(--dsw-alias-markdown-code-block-banner);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"] [data-conversation-content] tbody tr:nth-child(even) td {
  background: color-mix(in srgb, var(--dsw-alias-markdown-code-block) 45%, transparent);
}

html[data-dsh-claude="on"] [data-conversation-content] th,
html[data-dsh-claude="on"] [data-conversation-content] td {
  border-color: var(--dsw-alias-border-l1);
}

/* --- 8. Liquid Glass Menus, Popovers & Modals --- */
html[data-dsh-claude="on"][data-dsh-claude-glass="on"] [data-menu-material="translucent"] {
  background: var(--dsh-claude-glass-bg);
  -webkit-backdrop-filter: blur(22px) saturate(175%);
  backdrop-filter: blur(22px) saturate(175%);
  border: 0.5px solid var(--dsh-claude-glass-rim);
  box-shadow: var(--dsw-shadow-lv3);
}

html[data-dsh-claude="on"] [data-cordis-panel] {
  border-radius: 18px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-shadow-lv3);
}

html[data-dsh-claude="on"] [data-question-key] > section,
html[data-dsh-claude="on"] [data-plan-review-key] > section,
html[data-dsh-claude="on"] [role="dialog"] {
  border-radius: 20px;
  border: 0.5px solid var(--dsw-alias-border-l2);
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
  html[data-dsh-claude="on"][data-dsh-claude-glass="on"] [data-menu-material="translucent"],
  html[data-dsh-claude="on"][data-dsh-claude-layout="on"] [data-slot="conversation.header"] > header {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background: var(--dsw-alias-bg-layer-1);
  }
}

/* ============================================================================
 * 10. PORTRAIT MOBILE & iOS 26 NARROW VIEWPORT OVERHAUL
 * Covers BOTH:
 *   1) dsh-mobile dedicated shell (.dshm-shell, .dshm-drawer, .dshm-details, .dshm-panelNav)
 *   2) Stock DSH Web narrow drawer mode ([data-sidebar-drawer], <= 767px)
 * Never mutates .dshm-shell or .frame grid geometry or display properties.
 * ============================================================================ */

/* --- dsh-mobile Shell Surfaces (Opaque Drawer, Floating Capsule Nav, Details Sheet, Reading Pill) --- */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer {
  background-color: var(--dsw-specific-sidebar-fill, #F3F1EA);
  background-image: none;
  border-right: 0.5px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer[data-open="true"] {
  border-radius: 0 26px 26px 0;
  box-shadow: var(--dsh-claude-drawer-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-scrim {
  background: var(--dsw-alias-bg-mask-1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-details {
  background-color: var(--dsw-alias-bg-layer-1, #FFFFFF);
  background-image: none;
  border-left: 0.5px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell[data-dshm-wide="1"] .dshm-details[data-open="true"]:not([data-rightbar-fullscreen="true"]) {
  border-radius: 22px 0 0 22px;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelNav {
  background-color: var(--dsw-alias-bg-base, #FAF9F5);
  background-image: linear-gradient(
    to bottom,
    var(--dsw-alias-bg-base, #FAF9F5) 75%,
    color-mix(in srgb, var(--dsw-alias-bg-base, #FAF9F5) 90%, transparent)
  );
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelBack {
  min-height: 44px;
  padding: 6px 14px 6px 10px;
  border-radius: 9999px;
  background: var(--dsw-alias-button-floating-fill);
  border: 0.5px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsh-claude-card-shadow);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelBack:hover {
  background: var(--dsw-alias-button-floating-hover);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell:not([data-dshm-wide="1"]) [data-cordis-panel] {
  border-radius: 26px !important;
  background: var(--dsw-alias-bg-layer-1) !important;
  border: 0.5px solid var(--dsw-alias-border-l2) !important;
  box-shadow: var(--dsh-claude-sheet-shadow) !important;
}

/* dsh-mobile reading mode collapsed composer pill (iOS 26 floating capsule) */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-dsh-mobile-composer-collapsed="true"] [data-composer-card] {
  border-radius: 9999px !important;
  background: var(--dsh-claude-glass-bg) !important;
  -webkit-backdrop-filter: blur(20px) saturate(175%);
  backdrop-filter: blur(20px) saturate(175%);
  border: 0.5px solid var(--dsw-alias-border-l2) !important;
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
  border-radius: 0 26px 26px 0;
  overflow: hidden;
  box-shadow: var(--dsh-claude-drawer-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer] [data-shell-leading] button {
  min-width: 36px;
  min-height: 36px;
  border-radius: 9999px;
  background: var(--dsh-claude-glass-bg);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  backdrop-filter: blur(18px) saturate(170%);
  border: 0.5px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsw-shadow-lv1);
}

/* --- Portrait Mobile Viewport Refinements (<= 767px) --- */
@media (max-width: 767px) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] {
    --dsh-composer-side-clearance: 12px;
  }

  /* Soften header chrome & compact spacing */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-slot="conversation.header"] > header,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell header {
    border-bottom-color: var(--dsw-alias-border-l1);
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

  /* Left-aligned portrait user prompt cards expand cleanly without cramped narrow wraps */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-chat-flow] :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"]) :has(> [data-message-bubble]) {
    max-width: 94% !important;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] {
    border-radius: 22px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy],
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-layout="on"] [data-composer-card] button[aria-busy] + button {
    border-radius: 11px !important;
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

  /* iOS 26 Bottom-Sheet polish with subtle top grabber pill */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-question-key] > section,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-plan-review-key] > section {
    position: relative;
    padding-top: 10px;
    border-radius: 26px !important;
    background: var(--dsw-alias-bg-layer-1) !important;
    border: 0.5px solid var(--dsw-alias-border-l2) !important;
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
    border-radius: 20px;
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
