/**
 * Builds the scoped Claude editorial + iOS 26 liquid glass + portrait mobile stylesheet.
 *
 * Architectural safety invariants:
 * 1. Never override `.dshm-shell` or `.frame` display/grid-template/height (prevents trajectory collapse).
 * 2. Never put resting `transform` on ancestors of fixed overlays/composers/drawers.
 * 3. Never force input/textarea/contenteditable font-size below 16px on touch/narrow viewports.
 * 4. Keep base/layer-1/sidebar-fill opaque so drawers & sheets never bleed through.
 */

import { buildClaudeTokens, DEFAULT_CONFIG, normalizeConfig } from './tokens.js'

const CLAUDE_SERIF_STACK =
  "'Anthropic Serif', 'Source Serif 4', 'Noto Serif CJK SC', 'Songti SC', 'STSong', Georgia, 'Times New Roman', serif"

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

  return `/* dsh-theme-claude — Warm Editorial & iOS 26 Liquid Glass for DeepSeek Harness */
html[data-dsh-claude="on"] {
  --dsh-claude-serif: ${CLAUDE_SERIF_STACK};
  --dsh-claude-accent: ${accentLight};
  --dsh-claude-accent-soft: ${accentSoftLight};
  --dsh-claude-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(250, 249, 245, 0.72)' : 'rgba(255, 255, 255, 0.96)'};
  --dsh-claude-glass-rim: rgba(255, 255, 255, 0.78);
  --dsh-claude-card-shadow: 0 4px 16px rgba(26, 25, 21, 0.055), 0 1px 3px rgba(26, 25, 21, 0.035);
  --dsh-claude-composer-shadow: 0 0 0 0.5px rgba(61, 57, 41, 0.12), 0 6px 22px rgba(26, 25, 21, 0.06), 0 1px 4px rgba(26, 25, 21, 0.04);
  --dsh-claude-composer-focus-shadow: 0 0 0 1px ${cfg.terracottaAccent ? 'rgba(217, 119, 87, 0.38)' : 'rgba(61, 57, 41, 0.28)'}, 0 8px 26px rgba(26, 25, 21, 0.08);
  --dsh-claude-drawer-shadow: 18px 0 46px rgba(26, 25, 21, 0.14);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(26, 25, 21, 0.12);
}

html[data-dsh-claude="on"]:has(body[data-ds-dark-theme]),
html[data-dsh-claude="on"][data-dsh-claude-scheme="dark"] {
  --dsh-claude-accent: ${accentDark};
  --dsh-claude-accent-soft: ${accentSoftDark};
  --dsh-claude-glass-bg: ${cfg.liquidGlass ? 'rgba(34, 34, 32, 0.72)' : 'rgba(36, 36, 34, 0.96)'};
  --dsh-claude-glass-rim: rgba(242, 240, 233, 0.14);
  --dsh-claude-card-shadow: 0 4px 18px rgba(0, 0, 0, 0.28), 0 1px 3px rgba(0, 0, 0, 0.20);
  --dsh-claude-composer-shadow: 0 0 0 0.5px rgba(242, 240, 233, 0.13), 0 8px 26px rgba(0, 0, 0, 0.32);
  --dsh-claude-composer-focus-shadow: 0 0 0 1px ${cfg.terracottaAccent ? 'rgba(226, 133, 102, 0.44)' : 'rgba(242, 240, 233, 0.30)'}, 0 10px 30px rgba(0, 0, 0, 0.40);
  --dsh-claude-drawer-shadow: 18px 0 48px rgba(0, 0, 0, 0.46);
  --dsh-claude-sheet-shadow: 0 -10px 36px rgba(0, 0, 0, 0.45);
}
${renderFallbackVariables(tokens)}

/* --- Warm elevation, gradients & Shiki syntax tokens --- */
html[data-dsh-claude="on"] body {
  --dsw-linear-gradient-think: linear-gradient(180deg, #FAF9F5 20%, rgba(250, 249, 245, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #F3F1EA 20%, rgba(243, 241, 234, 0) 100%);
  --dsw-shadow-lv1: 0 2px 6px 0 rgba(26, 25, 21, 0.045);
  --dsw-shadow-lv1-blur: 0 4px 14px 0 rgba(26, 25, 21, 0.03);
  --dsw-shadow-lv2: 0 4px 14px 0 rgba(26, 25, 21, 0.04), 0 2px 6px 0 rgba(26, 25, 21, 0.03);
  --dsw-shadow-lv3: 0 0 1px 0 rgba(26, 25, 21, 0.16), 0 4px 12px 0 rgba(26, 25, 21, 0.04), 0 14px 34px 0 rgba(26, 25, 21, 0.08);
  --dsw-menu-backdrop-filter: ${cfg.liquidGlass ? 'blur(24px) saturate(175%)' : 'none'};
  --dsw-radius-panel: 24px;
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

/* --- Editorial Serif Typography Hierarchy --- */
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
  [data-slot="main"] h1
) {
  font-family: var(--dsh-claude-serif);
  letter-spacing: -0.02em;
  font-weight: 600;
}

/* --- Claude Composer Card & Floating Chrome --- */
html[data-dsh-claude="on"] [data-composer-card] {
  background: var(--dsw-specific-input-major);
  border-radius: 22px;
  box-shadow: var(--dsh-claude-composer-shadow);
  transition: box-shadow 220ms var(--dsh-claude-spring);
}

html[data-dsh-claude="on"] [data-composer-card]:focus-within {
  box-shadow: var(--dsh-claude-composer-focus-shadow);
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

/* --- Claude Artifact Reading Polish (Blockquotes, Code Cards, Tables, Bubbles) --- */
html[data-dsh-claude="on"] [data-conversation-content] blockquote {
  margin: 0;
  padding: 10px 14px;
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

/* --- Liquid Glass Menus, Popovers & Floating Capsules --- */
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

/* --- Tactile Spring Micro-Interactions (safe: leaf buttons/pills only, no layout containers) --- */
@media (prefers-reduced-motion: no-preference) {
  html[data-dsh-claude="on"][data-dsh-claude-motion="on"] :is(
    [data-composer-card] button,
    [data-slot="sidebar"] button,
    [data-slot="main"] button,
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
    .dshm-panelBack:not(:disabled)
  ):active {
    transform: scale(0.95);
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
 * PORTRAIT MOBILE & NARROW VIEWPORT UI POLISH
 * Covers BOTH:
 *   1) dsh-mobile dedicated shell (.dshm-shell, .dshm-drawer, .dshm-details, .dshm-panelNav)
 *   2) Stock DSH Web narrow drawer mode ([data-sidebar-drawer], <= 767px)
 * Never mutates .dshm-shell or .frame grid geometry or display properties.
 * ============================================================================ */

/* --- 1. dsh-mobile Shell Surfaces (Drawer, Scrim, PanelNav, Details, Reading Mode) --- */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer {
  background-color: var(--dsw-specific-sidebar-fill, #F3F1EA);
  background-image: none;
  border-right: 0.5px solid var(--dsw-alias-border-l2);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-drawer[data-open="true"] {
  border-radius: 0 22px 22px 0;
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
  border-radius: 20px 0 0 20px;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-panelNav {
  background-color: var(--dsw-alias-bg-base, #FAF9F5);
  background-image: linear-gradient(
    to bottom,
    var(--dsw-alias-bg-base, #FAF9F5) 75%,
    color-mix(in srgb, var(--dsw-alias-bg-base, #FAF9F5) 90%, transparent)
  );
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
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
  border-radius: 22px !important;
  background: var(--dsw-alias-bg-layer-1) !important;
  border: 0.5px solid var(--dsw-alias-border-l2) !important;
  box-shadow: var(--dsh-claude-sheet-shadow) !important;
}

/* dsh-mobile reading mode collapsed composer pill */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-dsh-mobile-composer-collapsed="true"] [data-composer-card] {
  border-radius: 9999px !important;
  background: var(--dsw-alias-button-floating-fill) !important;
  border: 0.5px solid var(--dsw-alias-border-l2) !important;
  box-shadow: var(--dsh-claude-card-shadow) !important;
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-dsh-mobile-composer-collapsed="true"] [data-composer-card]::before {
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}

/* --- 2. Stock DSH Narrow Drawer Mode (<768px without dsh-mobile) --- */
html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer] [data-sidebar-mask] {
  background: var(--dsw-alias-bg-mask-1);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer]:not([data-sidebar-collapsed]) [data-slot="sidebar"] {
  border-radius: 0 22px 22px 0;
  overflow: hidden;
  box-shadow: var(--dsh-claude-drawer-shadow);
}

html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-sidebar-drawer] [data-shell-leading] button {
  min-width: 36px;
  min-height: 36px;
  border-radius: 9999px;
  background: var(--dsw-alias-button-floating-fill);
  border: 0.5px solid var(--dsw-alias-border-l2);
  box-shadow: var(--dsw-shadow-lv1);
}

/* --- 3. Portrait Mobile Viewport Refinements (<= 767px & narrow dsh-mobile) --- */
@media (max-width: 767px) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] {
    --dsh-composer-side-clearance: 12px;
  }

  /* Soften header border & compact vertical height for portrait reading space */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] header,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] .dshm-shell header {
    border-bottom-color: var(--dsw-alias-border-l1);
  }

  /* Give the floating Claude composer card a warm rounded bottom-docked shape */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] {
    border-radius: 20px;
  }

  /* On stock narrow web (not inside .dshm-shell), honor safe-area bottom inset */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] body:not(:has(.dshm-shell)) [data-composer-dock] {
    padding-bottom: max(6px, env(safe-area-inset-bottom));
  }

  /* Widen user message bubble slightly on portrait screens for natural CJK/prose flow */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] [data-chat-flow-kind="user"] > div {
    max-width: 88%;
  }

  /* Scale editorial serif headings cleanly so portrait lines do not wrap awkwardly */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-serif="on"] [data-conversation-content] h1 {
    font-size: calc(20px + var(--dsh-content-font-delta, 0px));
    line-height: calc(28px + var(--dsh-content-font-delta, 0px));
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"][data-dsh-claude-serif="on"] [data-conversation-content] h2 {
    font-size: calc(17.5px + var(--dsh-content-font-delta, 0px));
    line-height: calc(25px + var(--dsh-content-font-delta, 0px));
  }

  /* Prevent horizontal page overflow on tables, code blocks, and long prose */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] pre,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] table {
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  /* Bottom-sheet polish for question & plan review cards on portrait phones */
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-question-key] > section,
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-plan-review-key] > section {
    border-radius: 24px !important;
    background: var(--dsw-alias-bg-layer-1) !important;
    border: 0.5px solid var(--dsw-alias-border-l2) !important;
    box-shadow: var(--dsh-claude-sheet-shadow) !important;
  }
}

/* Extra-narrow portrait phones (360px - 480px) */
@media (max-width: 480px) {
  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] {
    --dsh-composer-side-clearance: 8px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-composer-card] {
    border-radius: 18px;
  }

  html[data-dsh-claude="on"][data-dsh-claude-mobile="on"] [data-conversation-content] blockquote {
    padding: 8px 12px;
  }
}

/* Touch-primary device ergonomics: comfortable hit targets without breaking 16px input rule */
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
