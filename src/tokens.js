/**
 * Claude warm editorial Light & Dark design tokens for DeepSeek Harness.
 *
 * Strictly obeys the Claude Accent Restraint & dsh-mobile opacity rules:
 * - Never use stark #FFFFFF/#000000 as canvas or ink.
 * - Base canvas, layer-1, and sidebar-fill remain 100% opaque so mobile
 *   drawers and detail sheets never bleed through.
 * - Every entry in buildClaudeTokens() is a { light, dark } string pair,
 *   satisfying DSH ThemeRuntime.overrideTokens() across 0.2.2-rc and 0.2.3-alpha.
 */

export const DEFAULT_CONFIG = Object.freeze({
  enabled: true,
  editorialSerif: true,
  claudeSerifProse: true,
  claudeLayout: true,
  terracottaAccent: true,
  liquidGlass: true,
  mobilePortraitPolish: true,
  bootFlashGuard: true,
  motion: true,
})

function unwrapBoolean(value, fallback) {
  let raw = value
  if (raw && typeof raw === 'object' && typeof raw.get === 'function') {
    try {
      raw = raw.get()
    } catch {
      return fallback
    }
  }
  return typeof raw === 'boolean' ? raw : fallback
}

/**
 * Normalize plugin config from Host Cordis YAML, Volatile wrappers, or client overrides.
 * @param {Record<string, unknown> | undefined | null} raw
 */
export function normalizeConfig(raw) {
  const input = raw && typeof raw === 'object' ? raw : {}
  return {
    enabled: unwrapBoolean(input.enabled, DEFAULT_CONFIG.enabled),
    editorialSerif: unwrapBoolean(input.editorialSerif, DEFAULT_CONFIG.editorialSerif),
    claudeSerifProse: unwrapBoolean(input.claudeSerifProse, DEFAULT_CONFIG.claudeSerifProse),
    claudeLayout: unwrapBoolean(input.claudeLayout, DEFAULT_CONFIG.claudeLayout),
    terracottaAccent: unwrapBoolean(input.terracottaAccent, DEFAULT_CONFIG.terracottaAccent),
    liquidGlass: unwrapBoolean(input.liquidGlass, DEFAULT_CONFIG.liquidGlass),
    mobilePortraitPolish: unwrapBoolean(input.mobilePortraitPolish, DEFAULT_CONFIG.mobilePortraitPolish),
    bootFlashGuard: unwrapBoolean(input.bootFlashGuard, DEFAULT_CONFIG.bootFlashGuard),
    motion: unwrapBoolean(input.motion, DEFAULT_CONFIG.motion),
  }
}

/**
 * Build the complete `--dsw-*` alias & specific token overrides.
 * Every value MUST be `{ light: string, dark: string }`.
 * @param {ReturnType<typeof normalizeConfig>} config
 * @returns {Record<string, { light: string, dark: string }>}
 */
export function buildClaudeTokens(config = DEFAULT_CONFIG) {
  const cfg = normalizeConfig(config)
  const useTerracotta = cfg.terracottaAccent
  const useGlass = cfg.liquidGlass

  const accent = useTerracotta
    ? { light: '#D97757', dark: '#E28566' }
    : { light: '#3D392E', dark: '#C8C3B8' }
  const accentHover = useTerracotta
    ? { light: '#C66545', dark: '#EB9679' }
    : { light: '#26231B', dark: '#DDD9CE' }
  const accentSoft = useTerracotta
    ? { light: 'rgba(217, 119, 87, 0.12)', dark: 'rgba(226, 133, 102, 0.16)' }
    : { light: 'rgba(61, 57, 46, 0.10)', dark: 'rgba(200, 195, 184, 0.14)' }
  const accentSoftStrong = useTerracotta
    ? { light: 'rgba(217, 119, 87, 0.18)', dark: 'rgba(226, 133, 102, 0.24)' }
    : { light: 'rgba(61, 57, 46, 0.16)', dark: 'rgba(200, 195, 184, 0.22)' }
  const linkColor = useTerracotta
    ? { light: '#B85A3A', dark: '#E99476' }
    : { light: '#4A463B', dark: '#D6D2C7' }

  const menuSurface = useGlass
    ? { light: 'rgba(250, 249, 245, 0.78)', dark: 'rgba(34, 34, 32, 0.78)' }
    : { light: 'rgba(255, 255, 255, 0.96)', dark: 'rgba(36, 36, 34, 0.96)' }
  const menuGroupHeader = useGlass
    ? { light: 'rgba(245, 243, 236, 0.94)', dark: 'rgba(36, 36, 34, 0.94)' }
    : { light: '#F5F3EC', dark: '#242422' }

  return {
    // --- Core canvases & elevated surfaces (strictly opaque for mobile drawer/sheet safety) ---
    '--dsw-alias-bg-base': { light: '#FAF9F5', dark: '#191918' },
    '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#242422' },
    '--dsw-alias-bg-layer-2': { light: '#FAF9F5', dark: '#2A2A27' },
    '--dsw-alias-bg-layer-3': { light: '#F3F1EA', dark: '#32322E' },
    '--dsw-alias-bg-overlay': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-bg-module-platform': { light: '#F3F1EA', dark: '#141413' },
    '--dsw-alias-bg-multi-select': { light: '#F3F1EA', dark: '#242422' },
    '--dsw-alias-bg-skeleton': { light: 'rgba(38, 34, 28, 0.05)', dark: 'rgba(242, 240, 233, 0.08)' },
    '--dsw-alias-bg-document-preview': { light: '#F3F1EA', dark: '#141413' },
    '--dsw-alias-bg-document-selection': { light: 'rgba(217, 119, 87, 0.28)', dark: 'rgba(226, 133, 102, 0.32)' },
    '--dsw-alias-label-document-preview': { light: '#6B6860', dark: '#A8A49B' },

    // --- Scrims (never derived from label ink!) ---
    '--dsw-alias-bg-mask-1': { light: 'rgba(26, 25, 21, 0.30)', dark: 'rgba(0, 0, 0, 0.53)' },
    '--dsw-alias-bg-mask-2': { light: 'rgba(26, 25, 21, 0.16)', dark: 'rgba(0, 0, 0, 0.28)' },
    '--dsw-alias-bg-mask-3': { light: 'rgba(26, 25, 21, 0.48)', dark: 'rgba(0, 0, 0, 0.62)' },
    '--dsw-alias-bg-mask-photo': { light: 'rgba(20, 19, 17, 0.88)', dark: 'rgba(0, 0, 0, 0.90)' },
    '--dsw-alias-bg-mask-drop': { light: 'rgba(250, 249, 245, 0.78)', dark: 'rgba(25, 25, 24, 0.78)' },

    // --- Warm hairline contours ---
    '--dsw-alias-border-l1': { light: 'rgba(38, 34, 28, 0.06)', dark: 'rgba(242, 240, 233, 0.07)' },
    '--dsw-alias-border-l2': { light: 'rgba(38, 34, 28, 0.09)', dark: 'rgba(242, 240, 233, 0.11)' },
    '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(38, 34, 28, 0.09)', dark: 'rgba(242, 240, 233, 0.08)' },
    '--dsw-alias-border-l3': { light: 'rgba(61, 57, 41, 0.12)', dark: 'rgba(242, 240, 233, 0.14)' },
    '--dsw-alias-border-l4': { light: 'rgba(61, 57, 41, 0.17)', dark: 'rgba(242, 240, 233, 0.20)' },
    '--dsw-alias-border-inverted': { light: 'rgba(38, 34, 28, 0)', dark: 'rgba(242, 240, 233, 0.07)' },
    '--dsw-alias-border-inverted2': { light: 'rgba(38, 34, 28, 0)', dark: 'rgba(242, 240, 233, 0.10)' },
    '--dsw-alias-border-selected': accent,

    // --- Ink & Brand Restraint ---
    '--dsw-alias-brand-primary': { light: '#1A1915', dark: '#F2F0E9' },
    '--dsw-alias-brand-primary-invert': { light: '#1A1915', dark: '#F2F0E9' },
    '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
    '--dsw-alias-brand-text': { light: '#1A1915', dark: '#F2F0E9' },
    '--dsw-alias-label-primary': { light: '#1A1915', dark: '#F2F0E9' },
    '--dsw-alias-label-primary-bluish': accent,
    '--dsw-alias-label-primary-dimmed': { light: '#2A2822', dark: '#E5E2D9' },
    '--dsw-alias-label-primary-foreground': { light: '#FAF9F5', dark: '#191918' },
    '--dsw-alias-label-primary-inverted': { light: '#FAF9F5', dark: '#191918' },
    '--dsw-alias-label-secondary': { light: '#6B6860', dark: '#A8A49B' },
    '--dsw-alias-label-tertiary': { light: '#9E9A90', dark: '#706D65' },
    '--dsw-alias-label-caption': { light: '#9E9A90', dark: '#706D65' },
    '--dsw-alias-label-dimmed': { light: '#CCC8BE', dark: '#4A4843' },
    '--dsw-alias-label-on-color': { light: '#FFFFFF', dark: '#FFFFFF' },
    '--dsw-alias-label-shimmer': { light: 'rgba(26, 25, 21, 0.30)', dark: 'rgba(242, 240, 233, 0.42)' },
    '--dsw-alias-label-deep-diving': accent,
    '--dsw-alias-label-deep-diving-shimmer': accentHover,
    '--dsw-alias-link': linkColor,
    '--dsw-alias-menu-icon': { light: '#3D3A33', dark: '#E5E2D9' },

    // --- Interactive states ---
    '--dsw-alias-interactive-bg-hover': { light: 'rgba(38, 34, 28, 0.055)', dark: 'rgba(242, 240, 233, 0.07)' },
    '--dsw-alias-interactive-bg-active': { light: 'rgba(38, 34, 28, 0.10)', dark: 'rgba(242, 240, 233, 0.13)' },
    '--dsw-alias-interactive-bg-hover-accent': accentSoftStrong,
    '--dsw-alias-interactive-bg-hover-danger': { light: 'rgba(200, 67, 58, 0.09)', dark: 'rgba(227, 107, 98, 0.15)' },
    '--dsw-alias-interactive-bg-hover-solid': { light: '#E5E0D5', dark: '#393935' },

    // --- Buttons & Cards ---
    '--dsw-alias-button-primary-fill': { light: '#1A1915', dark: '#F2F0E9' },
    '--dsw-alias-button-primary-hover': { light: '#34312A', dark: '#DFDCD3' },
    '--dsw-alias-button-primary-dimmed': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-button-contrast-fill': { light: '#4A473F', dark: '#F2F0E9' },
    '--dsw-alias-button-elevated-fill': { light: '#FFFFFF', dark: '#292926' },
    '--dsw-alias-button-floating-fill': { light: '#FFFFFF', dark: '#242422' },
    '--dsw-alias-button-floating-hover': { light: '#F3F1EA', dark: '#2F2F2C' },
    '--dsw-alias-button-ghost-active-border': { light: '#B8B3A7', dark: '#5A5851' },
    '--dsw-alias-button-ghost-active-fill': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-button-ghost-active-hover': { light: '#E5E0D5', dark: '#393935' },
    '--dsw-alias-button-info-fill': accent,
    '--dsw-alias-button-info-hover': accentHover,
    '--dsw-alias-button-tool-bar-fill': { light: 'rgba(61, 57, 41, 0.52)', dark: 'rgba(61, 57, 41, 0.56)' },
    '--dsw-alias-button-tool-bar-hover': { light: 'rgba(61, 57, 41, 0.66)', dark: 'rgba(61, 57, 41, 0.72)' },
    '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(26, 25, 21, 0.36)', dark: 'rgba(26, 25, 21, 0.42)' },
    '--dsw-alias-card-fill': { light: '#FFFFFF', dark: '#242422' },
    '--dsw-alias-card-fill-hover': { light: '#F7F5EE', dark: '#2B2B28' },
    '--dsw-alias-card-tile-fill': { light: 'rgba(243, 241, 234, 0.72)', dark: 'rgba(255, 255, 255, 0.05)' },
    '--dsw-alias-settings-card-fill': { light: '#FFFFFF', dark: '#242422' },
    '--dsw-alias-settings-card-stroke': { light: 'rgba(38, 34, 28, 0.09)', dark: 'rgba(242, 240, 233, 0.11)' },

    // --- Semantic states (high-signal terracotta + iOS green + warm amber/crimson) ---
    '--dsw-alias-state-business-primary': accent,
    '--dsw-alias-state-business-tertiary': accentSoft,
    '--dsw-alias-state-success-primary': { light: '#34C759', dark: '#30D158' },
    '--dsw-alias-state-success-secondary': { light: '#4AD26D', dark: '#54DC78' },
    '--dsw-alias-state-success-tertiary': { light: 'rgba(52, 199, 89, 0.12)', dark: 'rgba(48, 209, 88, 0.16)' },
    '--dsw-alias-state-warn-primary': { light: '#C8832A', dark: '#E0A045' },
    '--dsw-alias-state-warn-secondary': { light: '#DDA04B', dark: '#EBB668' },
    '--dsw-alias-state-warn-tertiary': { light: 'rgba(200, 131, 42, 0.13)', dark: 'rgba(224, 160, 69, 0.16)' },
    '--dsw-alias-state-warn-label': { light: '#A5671B', dark: '#E0A045' },
    '--dsw-alias-state-error-primary': { light: '#C8433A', dark: '#E36B62' },
    '--dsw-alias-state-error-secondary': { light: '#DC6B63', dark: '#EA8880' },
    '--dsw-alias-state-done-primary': { light: '#7C5CBA', dark: '#A78BFA' },
    '--dsw-alias-state-idle-primary': { light: '#D1CCC0', dark: '#595750' },
    '--dsw-alias-switch-thumb': { light: '#FFFFFF', dark: '#E5E2D9' },

    // --- Markdown, Code, Diff, Turn Triggers ---
    '--dsw-alias-markdown-citation': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-markdown-code-block': { light: '#F4F1EA', dark: '#20201E' },
    '--dsw-alias-markdown-code-block-banner': { light: '#EAE6DC', dark: '#272724' },
    '--dsw-alias-markdown-code-segment-selected': { light: '#FFFFFF', dark: '#32322E' },
    '--dsw-alias-markdown-code-segment-unselected': { light: '#EFECE4', dark: '#242422' },
    '--dsw-alias-markdown-inline-code': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-markdown-placeholder': { light: '#F3F1EA', dark: '#242422' },
    '--dsw-alias-markdown-tag': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-alias-code-diff-added': { light: 'rgba(52, 199, 89, 0.10)', dark: 'rgba(48, 209, 88, 0.12)' },
    '--dsw-alias-code-diff-deleted': { light: 'rgba(200, 67, 58, 0.10)', dark: 'rgba(227, 107, 98, 0.13)' },
    '--dsw-alias-file-diff-added-bg': { light: '#ECF6EE', dark: '#1E2D22' },
    '--dsw-alias-file-diff-added-gutter': { light: '#E3F1E6', dark: '#17231A' },
    '--dsw-alias-file-diff-added-marker': { light: '#239947', dark: '#48CF76' },
    '--dsw-alias-file-diff-deleted-bg': { light: '#FAECEB', dark: '#331F1E' },
    '--dsw-alias-file-diff-deleted-gutter': { light: '#F5E1DF', dark: '#261716' },
    '--dsw-alias-file-diff-deleted-marker': { light: '#C8433A', dark: '#EA746C' },
    '--dsw-alias-turn-trigger-bg': { light: '#F3F1EA', dark: 'rgba(242, 240, 233, 0.06)' },
    '--dsw-alias-turn-trigger-bg-hover': { light: '#EAE6DC', dark: 'rgba(242, 240, 233, 0.11)' },
    '--dsw-alias-trajectory-accent': accent,

    // --- Scrollbars ---
    '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(61, 57, 41, 0.18)', dark: 'rgba(242, 240, 233, 0.18)' },
    '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(61, 57, 41, 0.22)', dark: 'rgba(242, 240, 233, 0.24)' },
    '--dsw-alias-scrollbar-hover-l1': accent,
    '--dsw-alias-scrollbar-hover-l2': accent,

    // --- Dynamic Island Toasts, Tooltips, Hovercards ---
    '--dsw-alias-toast-bg': { light: '#1A1915', dark: '#2D2C28' },
    '--dsw-alias-toast-label': { light: '#FAF9F5', dark: '#F2F0E9' },
    '--dsw-alias-toast-action': { light: '#E28566', dark: '#E28566' },
    '--dsw-alias-tooltip-bg': { light: '#24221D', dark: '#2F2E2A' },
    '--dsw-alias-tooltip-key-bg': { light: 'rgba(250, 249, 245, 0.16)', dark: 'rgba(242, 240, 233, 0.16)' },
    '--dsw-alias-tooltip-label': { light: '#FAF9F5', dark: '#F2F0E9' },
    '--dsw-alias-hovercard-bg': { light: '#24221D', dark: '#282724' },
    '--dsw-alias-hovercard-label-primary': { light: '#FAF9F5', dark: '#F2F0E9' },
    '--dsw-alias-hovercard-label-secondary': { light: '#D1CCC0', dark: '#B8B4AA' },
    '--dsw-alias-hovercard-label-tertiary': { light: '#9E9A90', dark: '#8A867D' },
    '--dsw-alias-hovercard-state-done': { light: '#B89EFF', dark: '#A78BFA' },
    '--dsw-alias-hovercard-state-error': { light: '#EA8880', dark: '#E36B62' },

    // --- Charts, JSON Tree, Illustrations ---
    '--dsw-alias-chart-messages': accent,
    '--dsw-alias-chart-system': { light: '#9E9A90', dark: '#706D65' },
    '--dsw-alias-chart-tools': { light: '#8A6FD1', dark: '#A78BFA' },
    '--dsw-alias-json-tree-hover': { light: 'rgba(38, 34, 28, 0.045)', dark: 'rgba(242, 240, 233, 0.06)' },
    '--dsw-alias-json-tree-icon': { light: '#6B6860', dark: '#A8A49B' },
    '--dsw-alias-json-tree-keyword': { light: '#9D4B2F', dark: '#E59578' },
    '--dsw-alias-json-tree-number': { light: '#7A5901', dark: '#E5B567' },
    '--dsw-alias-json-tree-property': { light: '#6D4C9E', dark: '#C09EE8' },
    '--dsw-alias-json-tree-punctuation': { light: '#4A473F', dark: '#D6D2C7' },
    '--dsw-alias-json-tree-string': { light: '#3A7449', dark: '#88C999' },
    '--dsw-alias-illustration-background': { light: '#F3F1EA', dark: '#242422' },
    '--dsw-alias-illustration-backing': { light: '#DCD7CA', dark: '#3A3934' },
    '--dsw-alias-illustration-detail': { light: '#CCC6B8', dark: '#54524B' },
    '--dsw-alias-illustration-surface': { light: '#EAE6DC', dark: '#2F2E2A' },
    '--dsw-alias-illustration-inset': { light: '#EAE6DC', dark: '#3A3934' },
    '--dsw-alias-illustration-shadow': { light: '#E2DDD0', dark: '#2D2C28' },

    // --- Specific surfaces ---
    '--dsw-specific-bubble': { light: '#F0ECE1', dark: '#2A2926' },
    '--dsw-specific-bubble-highlight': { light: '#E6DFCE', dark: '#383630' },
    '--dsw-specific-file-upload-track': { light: 'rgba(38, 34, 28, 0.08)', dark: 'rgba(242, 240, 233, 0.10)' },
    '--dsw-specific-guide-hero': { light: '#EFECE4', dark: '#32322E' },
    '--dsw-specific-sidebar-right-flash': accent,
    '--dsw-specific-input-major': { light: '#FFFFFF', dark: '#242422' },
    '--dsw-specific-login-input': { light: '#F3F1EA', dark: '#1E1E1C' },
    '--dsw-menu-surface-fill': menuSurface,
    '--dsw-alias-menu-group-header-fill': menuGroupHeader,
    '--dsw-specific-menu': menuSurface,
    '--dsw-specific-selector': { light: '#EFECE4', dark: '#2D2D2A' },
    '--dsw-specific-sidebar-fill': { light: '#F3F1EA', dark: '#141413' },
    '--dsw-specific-sidebar-nav-item-active': { light: '#E8E4DA', dark: '#292926' },
    '--dsw-specific-sidebar-nav-item-active-accent': accentSoft,
    '--dsw-specific-tip': { light: '#F3F1EA', dark: '#292926' },
  }
}
