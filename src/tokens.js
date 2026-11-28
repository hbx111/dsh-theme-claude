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
    ? { light: '#D97757', dark: '#D97757' }
    : { light: '#3D392E', dark: '#C8C3B8' }
  const accentHover = useTerracotta
    ? { light: '#C86646', dark: '#E08A6B' }
    : { light: '#26231B', dark: '#DDD9CE' }
  const accentSoft = useTerracotta
    ? { light: 'rgba(217, 119, 87, 0.11)', dark: 'rgba(217, 119, 87, 0.14)' }
    : { light: 'rgba(61, 57, 46, 0.10)', dark: 'rgba(200, 195, 184, 0.14)' }
  const accentSoftStrong = useTerracotta
    ? { light: 'rgba(217, 119, 87, 0.18)', dark: 'rgba(217, 119, 87, 0.22)' }
    : { light: 'rgba(61, 57, 46, 0.16)', dark: 'rgba(200, 195, 184, 0.22)' }
  const linkColor = useTerracotta
    ? { light: '#B85A3A', dark: '#DFA07E' }
    : { light: '#4A463B', dark: '#D6D2C7' }

  const menuSurface = useGlass
    ? { light: 'rgba(252, 252, 251, 0.86)', dark: 'rgba(40, 39, 36, 0.86)' }
    : { light: 'rgba(255, 255, 255, 0.98)', dark: 'rgba(43, 42, 38, 0.98)' }
  const menuGroupHeader = useGlass
    ? { light: 'rgba(247, 245, 240, 0.94)', dark: 'rgba(43, 42, 38, 0.94)' }
    : { light: '#F7F5F0', dark: '#2B2A26' }

  return {
    // --- Core canvases & elevated surfaces (strictly opaque for mobile drawer/sheet safety) ---
    '--dsw-alias-bg-base': { light: '#FCFCFB', dark: '#242320' },
    '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-alias-bg-layer-2': { light: '#F9F7F2', dark: '#282724' },
    '--dsw-alias-bg-layer-3': { light: '#F2EFE7', dark: '#312F2A' },
    '--dsw-alias-bg-overlay': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-bg-module-platform': { light: '#F7F5F0', dark: '#1B1A18' },
    '--dsw-alias-bg-multi-select': { light: '#F7F5F0', dark: '#2B2A26' },
    '--dsw-alias-bg-skeleton': { light: 'rgba(31, 30, 29, 0.055)', dark: 'rgba(243, 240, 228, 0.08)' },
    '--dsw-alias-bg-document-preview': { light: '#F7F5F0', dark: '#1B1A18' },
    '--dsw-alias-bg-document-selection': { light: 'rgba(217, 119, 87, 0.30)', dark: 'rgba(217, 119, 87, 0.32)' },
    '--dsw-alias-label-document-preview': { light: '#524E49', dark: '#A39E8D' },

    // --- Scrims (never derived from label ink!) ---
    '--dsw-alias-bg-mask-1': { light: 'rgba(26, 25, 21, 0.30)', dark: 'rgba(14, 13, 11, 0.62)' },
    '--dsw-alias-bg-mask-2': { light: 'rgba(26, 25, 21, 0.16)', dark: 'rgba(14, 13, 11, 0.34)' },
    '--dsw-alias-bg-mask-3': { light: 'rgba(26, 25, 21, 0.48)', dark: 'rgba(14, 13, 11, 0.72)' },
    '--dsw-alias-bg-mask-photo': { light: 'rgba(20, 19, 17, 0.88)', dark: 'rgba(0, 0, 0, 0.90)' },
    '--dsw-alias-bg-mask-drop': { light: 'rgba(252, 252, 251, 0.82)', dark: 'rgba(36, 35, 32, 0.82)' },

    // --- Crisp warm hairline contours ---
    '--dsw-alias-border-l1': { light: 'rgba(31, 30, 29, 0.09)', dark: 'rgba(243, 240, 228, 0.08)' },
    '--dsw-alias-border-l2': { light: 'rgba(31, 30, 29, 0.14)', dark: 'rgba(243, 240, 228, 0.11)' },
    '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(31, 30, 29, 0.14)', dark: 'rgba(243, 240, 228, 0.09)' },
    '--dsw-alias-border-l3': { light: 'rgba(31, 30, 29, 0.18)', dark: 'rgba(243, 240, 228, 0.14)' },
    '--dsw-alias-border-l4': { light: 'rgba(31, 30, 29, 0.28)', dark: 'rgba(243, 240, 228, 0.22)' },
    '--dsw-alias-border-inverted': { light: 'rgba(31, 30, 29, 0)', dark: 'rgba(243, 240, 228, 0.08)' },
    '--dsw-alias-border-inverted2': { light: 'rgba(31, 30, 29, 0)', dark: 'rgba(243, 240, 228, 0.12)' },
    '--dsw-alias-border-selected': accent,

    // --- Ink & Brand Restraint ---
    '--dsw-alias-brand-primary': { light: '#1F1E1D', dark: '#F3F0E4' },
    '--dsw-alias-brand-primary-invert': { light: '#1F1E1D', dark: '#F3F0E4' },
    '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
    '--dsw-alias-brand-text': { light: '#1F1E1D', dark: '#F3F0E4' },
    '--dsw-alias-label-primary': { light: '#1F1E1D', dark: '#F3F0E4' },
    '--dsw-alias-label-primary-bluish': accent,
    '--dsw-alias-label-primary-dimmed': { light: '#262422', dark: '#EEEADA' },
    '--dsw-alias-label-primary-foreground': { light: '#FCFCFB', dark: '#242320' },
    '--dsw-alias-label-primary-inverted': { light: '#FCFCFB', dark: '#242320' },
    '--dsw-alias-label-secondary': { light: '#524E49', dark: '#DAD5C5' },
    '--dsw-alias-label-tertiary': { light: '#7A7670', dark: '#A39E8D' },
    '--dsw-alias-label-caption': { light: '#7A7670', dark: '#7E7A6B' },
    '--dsw-alias-label-dimmed': { light: '#C7C3BA', dark: '#524F46' },
    '--dsw-alias-label-on-color': { light: '#FFFFFF', dark: '#FFFFFF' },
    '--dsw-alias-label-shimmer': { light: 'rgba(31, 30, 29, 0.30)', dark: 'rgba(243, 240, 228, 0.42)' },
    '--dsw-alias-label-deep-diving': accent,
    '--dsw-alias-label-deep-diving-shimmer': accentHover,
    '--dsw-alias-link': linkColor,
    '--dsw-alias-menu-icon': { light: '#262422', dark: '#DAD5C5' },

    // --- Interactive states ---
    '--dsw-alias-interactive-bg-hover': { light: 'rgba(31, 30, 29, 0.055)', dark: 'rgba(243, 240, 228, 0.07)' },
    '--dsw-alias-interactive-bg-active': { light: 'rgba(31, 30, 29, 0.10)', dark: 'rgba(243, 240, 228, 0.13)' },
    '--dsw-alias-interactive-bg-hover-accent': accentSoftStrong,
    '--dsw-alias-interactive-bg-hover-danger': { light: 'rgba(194, 59, 50, 0.09)', dark: 'rgba(224, 115, 92, 0.15)' },
    '--dsw-alias-interactive-bg-hover-solid': { light: '#ECE9E1', dark: '#37342E' },

    // --- Buttons & Cards ---
    '--dsw-alias-button-primary-fill': { light: '#1F1E1D', dark: '#F3F0E4' },
    '--dsw-alias-button-primary-hover': { light: '#383431', dark: '#DAD5C5' },
    '--dsw-alias-button-primary-dimmed': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-button-contrast-fill': { light: '#383431', dark: '#F3F0E4' },
    '--dsw-alias-button-elevated-fill': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-alias-button-floating-fill': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-alias-button-floating-hover': { light: '#F2EFE7', dark: '#37342E' },
    '--dsw-alias-button-ghost-active-border': { light: '#B8B3A7', dark: '#5A564D' },
    '--dsw-alias-button-ghost-active-fill': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-button-ghost-active-hover': { light: '#E2DED4', dark: '#3D3A33' },
    '--dsw-alias-button-info-fill': accent,
    '--dsw-alias-button-info-hover': accentHover,
    '--dsw-alias-button-tool-bar-fill': { light: 'rgba(56, 52, 49, 0.52)', dark: 'rgba(56, 52, 49, 0.56)' },
    '--dsw-alias-button-tool-bar-hover': { light: 'rgba(56, 52, 49, 0.66)', dark: 'rgba(56, 52, 49, 0.72)' },
    '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(31, 30, 29, 0.36)', dark: 'rgba(31, 30, 29, 0.42)' },
    '--dsw-alias-card-fill': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-alias-card-fill-hover': { light: '#F7F5F0', dark: '#312F2A' },
    '--dsw-alias-card-tile-fill': { light: 'rgba(247, 245, 240, 0.78)', dark: 'rgba(243, 240, 228, 0.05)' },
    '--dsw-alias-settings-card-fill': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-alias-settings-card-stroke': { light: 'rgba(31, 30, 29, 0.14)', dark: 'rgba(243, 240, 228, 0.11)' },

    // --- Semantic states (aligned to Absolutely light & Claude Warm dark) ---
    '--dsw-alias-state-business-primary': accent,
    '--dsw-alias-state-business-tertiary': accentSoft,
    '--dsw-alias-state-success-primary': { light: '#15803D', dark: '#93AE78' },
    '--dsw-alias-state-success-secondary': { light: '#22A052', dark: '#A8C18E' },
    '--dsw-alias-state-success-tertiary': { light: 'rgba(21, 128, 61, 0.11)', dark: 'rgba(147, 174, 120, 0.16)' },
    '--dsw-alias-state-warn-primary': { light: '#B45309', dark: '#DFAF5F' },
    '--dsw-alias-state-warn-secondary': { light: '#D97706', dark: '#E9C17D' },
    '--dsw-alias-state-warn-tertiary': { light: 'rgba(180, 83, 9, 0.12)', dark: 'rgba(223, 175, 95, 0.16)' },
    '--dsw-alias-state-warn-label': { light: '#92400E', dark: '#DFAF5F' },
    '--dsw-alias-state-error-primary': { light: '#C23B32', dark: '#E0735C' },
    '--dsw-alias-state-error-secondary': { light: '#DC5B52', dark: '#EA8D79' },
    '--dsw-alias-state-done-primary': { light: '#7C3AED', dark: '#B49CF6' },
    '--dsw-alias-state-idle-primary': { light: '#D1CCC0', dark: '#59564D' },
    '--dsw-alias-switch-thumb': { light: '#FFFFFF', dark: '#EEEADA' },

    // --- Markdown, Code, Diff, Turn Triggers ---
    '--dsw-alias-markdown-citation': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-markdown-code-block': { light: '#F5F3EE', dark: '#1E1D1A' },
    '--dsw-alias-markdown-code-block-banner': { light: '#ECE9E1', dark: '#272622' },
    '--dsw-alias-markdown-code-segment-selected': { light: '#FFFFFF', dark: '#37342E' },
    '--dsw-alias-markdown-code-segment-unselected': { light: '#ECE9E1', dark: '#2B2A26' },
    '--dsw-alias-markdown-inline-code': { light: '#F2EFE7', dark: 'rgba(217, 119, 87, 0.12)' },
    '--dsw-alias-markdown-placeholder': { light: '#F7F5F0', dark: '#2B2A26' },
    '--dsw-alias-markdown-tag': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-code-diff-added': { light: 'rgba(21, 128, 61, 0.10)', dark: 'rgba(147, 174, 120, 0.14)' },
    '--dsw-alias-code-diff-deleted': { light: 'rgba(194, 59, 50, 0.10)', dark: 'rgba(224, 115, 92, 0.15)' },
    '--dsw-alias-file-diff-added-bg': { light: '#ECF6EE', dark: '#212A20' },
    '--dsw-alias-file-diff-added-gutter': { light: '#E3F1E6', dark: '#1A2219' },
    '--dsw-alias-file-diff-added-marker': { light: '#15803D', dark: '#93AE78' },
    '--dsw-alias-file-diff-deleted-bg': { light: '#FAECEB', dark: '#32221F' },
    '--dsw-alias-file-diff-deleted-gutter': { light: '#F5E1DF', dark: '#281A18' },
    '--dsw-alias-file-diff-deleted-marker': { light: '#C23B32', dark: '#E0735C' },
    '--dsw-alias-turn-trigger-bg': { light: '#F7F5F0', dark: 'rgba(243, 240, 228, 0.06)' },
    '--dsw-alias-turn-trigger-bg-hover': { light: '#ECE9E1', dark: 'rgba(243, 240, 228, 0.11)' },
    '--dsw-alias-trajectory-accent': accent,

    // --- Scrollbars ---
    '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(31, 30, 29, 0.18)', dark: 'rgba(243, 240, 228, 0.18)' },
    '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(31, 30, 29, 0.22)', dark: 'rgba(243, 240, 228, 0.24)' },
    '--dsw-alias-scrollbar-hover-l1': accent,
    '--dsw-alias-scrollbar-hover-l2': accent,

    // --- Toasts, Tooltips, Hovercards ---
    '--dsw-alias-toast-bg': { light: '#1F1E1D', dark: '#312F2A' },
    '--dsw-alias-toast-label': { light: '#FCFCFB', dark: '#F3F0E4' },
    '--dsw-alias-toast-action': { light: '#D97757', dark: '#E08A6B' },
    '--dsw-alias-tooltip-bg': { light: '#262422', dark: '#312F2A' },
    '--dsw-alias-tooltip-key-bg': { light: 'rgba(252, 252, 251, 0.16)', dark: 'rgba(243, 240, 228, 0.16)' },
    '--dsw-alias-tooltip-label': { light: '#FCFCFB', dark: '#F3F0E4' },
    '--dsw-alias-hovercard-bg': { light: '#262422', dark: '#282724' },
    '--dsw-alias-hovercard-label-primary': { light: '#FCFCFB', dark: '#F3F0E4' },
    '--dsw-alias-hovercard-label-secondary': { light: '#DAD5C5', dark: '#DAD5C5' },
    '--dsw-alias-hovercard-label-tertiary': { light: '#9E9A90', dark: '#A39E8D' },
    '--dsw-alias-hovercard-state-done': { light: '#B49CF6', dark: '#B49CF6' },
    '--dsw-alias-hovercard-state-error': { light: '#EA8D79', dark: '#E0735C' },

    // --- Charts, JSON Tree, Illustrations ---
    '--dsw-alias-chart-messages': accent,
    '--dsw-alias-chart-system': { light: '#7A7670', dark: '#7E7A6B' },
    '--dsw-alias-chart-tools': { light: '#7C3AED', dark: '#B49CF6' },
    '--dsw-alias-json-tree-hover': { light: 'rgba(31, 30, 29, 0.045)', dark: 'rgba(243, 240, 228, 0.06)' },
    '--dsw-alias-json-tree-icon': { light: '#524E49', dark: '#A39E8D' },
    '--dsw-alias-json-tree-keyword': { light: '#9D4B2F', dark: '#E59578' },
    '--dsw-alias-json-tree-number': { light: '#B45309', dark: '#DFAF5F' },
    '--dsw-alias-json-tree-property': { light: '#6D4C9E', dark: '#C09EE8' },
    '--dsw-alias-json-tree-punctuation': { light: '#383431', dark: '#DAD5C5' },
    '--dsw-alias-json-tree-string': { light: '#15803D', dark: '#93AE78' },
    '--dsw-alias-illustration-background': { light: '#F7F5F0', dark: '#2B2A26' },
    '--dsw-alias-illustration-backing': { light: '#DCD7CA', dark: '#3D3A33' },
    '--dsw-alias-illustration-detail': { light: '#CCC6B8', dark: '#545149' },
    '--dsw-alias-illustration-surface': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-alias-illustration-inset': { light: '#ECE9E1', dark: '#3D3A33' },
    '--dsw-alias-illustration-shadow': { light: '#E2DDD0', dark: '#282724' },

    // --- Specific surfaces ---
    '--dsw-specific-bubble': { light: '#F4F2EC', dark: '#312F2A' },
    '--dsw-specific-bubble-highlight': { light: '#EAE6DC', dark: '#3D3A33' },
    '--dsw-specific-file-upload-track': { light: 'rgba(31, 30, 29, 0.08)', dark: 'rgba(243, 240, 228, 0.10)' },
    '--dsw-specific-guide-hero': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-specific-sidebar-right-flash': accent,
    '--dsw-specific-input-major': { light: '#FFFFFF', dark: '#2B2A26' },
    '--dsw-specific-login-input': { light: '#F7F5F0', dark: '#1E1D1A' },
    '--dsw-menu-surface-fill': menuSurface,
    '--dsw-alias-menu-group-header-fill': menuGroupHeader,
    '--dsw-specific-menu': menuSurface,
    '--dsw-specific-selector': { light: '#ECE9E1', dark: '#312F2A' },
    '--dsw-specific-sidebar-fill': { light: '#F7F5F0', dark: '#1B1A18' },
    '--dsw-specific-sidebar-nav-item-active': { light: '#ECE9E1', dark: '#37342E' },
    '--dsw-specific-sidebar-nav-item-active-accent': accentSoft,
    '--dsw-specific-tip': { light: '#F7F5F0', dark: '#2B2A26' },
  }
}
