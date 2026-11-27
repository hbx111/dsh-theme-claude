/**
 * Browser client entry for dsh-theme-claude v2.0.
 *
 * Bundled by scripts/build-client.mjs into client.js using DSH's
 * window.__ModuleLoader__.load({ id: "dsh-theme-claude", factory }) contract.
 */

import { buildClaudeTokens, DEFAULT_CONFIG, normalizeConfig } from './tokens.js'
import { buildClaudeStylesheet } from './styles.js'

const PLUGIN_ID = 'dsh-theme-claude'
const STYLE_ATTR = 'dsh-theme-claude'
const META_NAME = 'dsh-theme-claude-config'
const ATTR_ON = 'data-dsh-claude'
const ATTR_SERIF = 'data-dsh-claude-serif'
const ATTR_PROSE = 'data-dsh-claude-prose'
const ATTR_LAYOUT = 'data-dsh-claude-layout'
const ATTR_GLASS = 'data-dsh-claude-glass'
const ATTR_MOBILE = 'data-dsh-claude-mobile'
const ATTR_MOTION = 'data-dsh-claude-motion'
const ATTR_SCHEME = 'data-dsh-claude-scheme'
const ATTR_RUNTIME = 'data-dsh-claude-has-runtime'

function decodeHtmlAttr(raw) {
  return String(raw)
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function readBootMetaConfig() {
  if (typeof document === 'undefined') return {}
  const meta = document.querySelector(`meta[name="${META_NAME}"]`)
  if (!meta) return {}
  const content = meta.getAttribute('content')
  if (!content) return {}
  try {
    const parsed = JSON.parse(decodeHtmlAttr(content))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function setToggleAttr(el, name, enabled) {
  if (enabled) el.setAttribute(name, 'on')
  else el.removeAttribute(name)
}

function inferDomScheme() {
  if (typeof document === 'undefined' || !document.body) return 'light'
  return document.body.hasAttribute('data-ds-dark-theme') ? 'dark' : 'light'
}

export const name = PLUGIN_ID

/**
 * Apply the Claude theme plugin in the browser Cordis tree.
 * @param {any} ctx
 * @param {Record<string, unknown>} [runtimeConfig]
 */
export function apply(ctx, runtimeConfig = {}) {
  if (typeof document === 'undefined') return

  let activeConfig = normalizeConfig({
    ...DEFAULT_CONFIG,
    ...readBootMetaConfig(),
    ...(runtimeConfig && typeof runtimeConfig === 'object' ? runtimeConfig : {}),
  })

  if (!activeConfig.enabled) return

  const root = document.documentElement
  const styleEl = document.createElement('style')
  styleEl.dataset.plugin = STYLE_ATTR

  let currentRuntime = null
  let disposeOverride = null

  const applyThemeLayer = () => {
    setToggleAttr(root, ATTR_ON, activeConfig.enabled)
    setToggleAttr(root, ATTR_SERIF, activeConfig.editorialSerif)
    setToggleAttr(root, ATTR_PROSE, activeConfig.claudeSerifProse)
    setToggleAttr(root, ATTR_LAYOUT, activeConfig.claudeLayout)
    setToggleAttr(root, ATTR_GLASS, activeConfig.liquidGlass)
    setToggleAttr(root, ATTR_MOBILE, activeConfig.mobilePortraitPolish)
    setToggleAttr(root, ATTR_MOTION, activeConfig.motion)

    const tokens = buildClaudeTokens(activeConfig)
    styleEl.textContent = buildClaudeStylesheet(activeConfig, tokens)

    if (disposeOverride) {
      disposeOverride()
      disposeOverride = null
    }

    if (activeConfig.enabled && currentRuntime && typeof currentRuntime.overrideTokens === 'function') {
      root.setAttribute(ATTR_RUNTIME, 'on')
      disposeOverride = currentRuntime.overrideTokens(PLUGIN_ID, tokens)
      try {
        const snap = currentRuntime.getTheme?.()
        const scheme = snap?.active?.colorScheme ?? inferDomScheme()
        root.setAttribute(ATTR_SCHEME, scheme)
      } catch {
        root.setAttribute(ATTR_SCHEME, inferDomScheme())
      }
    } else {
      root.removeAttribute(ATTR_RUNTIME)
      root.setAttribute(ATTR_SCHEME, inferDomScheme())
    }
  }

  // Deduplicate any stale style tag (e.g. during HMR)
  for (const stale of document.querySelectorAll(`style[data-plugin="${STYLE_ATTR}"]`)) {
    stale.remove()
  }

  document.head.append(styleEl)
  applyThemeLayer()

  // Observe body[data-ds-dark-theme] when running without ctx.theme (e.g. preview or fallback)
  let bodyObserver = null
  if (typeof MutationObserver === 'function' && document.body) {
    bodyObserver = new MutationObserver(() => {
      if (!currentRuntime) {
        root.setAttribute(ATTR_SCHEME, inferDomScheme())
      }
    })
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-ds-dark-theme'],
    })
  }

  const bindRuntime = (scope, themeRuntime) => {
    currentRuntime = themeRuntime
    applyThemeLayer()
    if (typeof scope?.on === 'function') {
      scope.on('theme/change', (snapshot) => {
        const scheme = snapshot?.active?.colorScheme ?? inferDomScheme()
        root.setAttribute(ATTR_SCHEME, scheme)
      })
    }
    return () => {
      if (disposeOverride) {
        disposeOverride()
        disposeOverride = null
      }
      if (currentRuntime === themeRuntime) {
        currentRuntime = null
      }
      root.removeAttribute(ATTR_RUNTIME)
    }
  }

  if (typeof ctx?.inject === 'function') {
    ctx.inject(['theme'], (scope) => {
      if (!scope?.theme) return
      const unbind = bindRuntime(scope, scope.theme)
      if (typeof scope.effect === 'function') {
        scope.effect(() => unbind, `${PLUGIN_ID}: theme token layer`)
      }
    })
  } else if (ctx?.theme) {
    bindRuntime(ctx, ctx.theme)
  }

  const api = {
    version: '2.0.0',
    getConfig: () => ({ ...activeConfig }),
    setOptions: (patch) => {
      activeConfig = normalizeConfig({ ...activeConfig, ...(patch || {}) })
      applyThemeLayer()
      return { ...activeConfig }
    },
    reset: () => {
      activeConfig = normalizeConfig({ ...DEFAULT_CONFIG, ...readBootMetaConfig() })
      applyThemeLayer()
      return { ...activeConfig }
    },
  }

  if (typeof window !== 'undefined') {
    window.__DSH_CLAUDE_THEME__ = api
  }

  const cleanup = () => {
    bodyObserver?.disconnect()
    bodyObserver = null
    if (disposeOverride) {
      disposeOverride()
      disposeOverride = null
    }
    currentRuntime = null
    styleEl.remove()
    root.removeAttribute(ATTR_ON)
    root.removeAttribute(ATTR_SERIF)
    root.removeAttribute(ATTR_PROSE)
    root.removeAttribute(ATTR_LAYOUT)
    root.removeAttribute(ATTR_GLASS)
    root.removeAttribute(ATTR_MOBILE)
    root.removeAttribute(ATTR_MOTION)
    root.removeAttribute(ATTR_SCHEME)
    root.removeAttribute(ATTR_RUNTIME)
    if (typeof window !== 'undefined' && window.__DSH_CLAUDE_THEME__ === api) {
      delete window.__DSH_CLAUDE_THEME__
    }
  }

  if (typeof ctx?.effect === 'function') {
    ctx.effect(() => cleanup, `${PLUGIN_ID}: stylesheet & attributes`)
  }
}
