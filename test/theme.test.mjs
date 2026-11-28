import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

import { apply as applyHost, name as hostName } from '../index.js'
import { buildClaudeTokens, DEFAULT_CONFIG } from '../src/tokens.js'
import { buildClaudeStylesheet } from '../src/styles.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const BUILTIN_INSPECT_TOKENS = [
  '--dsw-alias-bg-base',
  '--dsw-alias-bg-layer-1',
  '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-overlay',
  '--dsw-alias-border-l1',
  '--dsw-alias-border-l2',
  '--dsw-alias-brand-primary',
  '--dsw-alias-label-primary',
  '--dsw-alias-label-secondary',
  '--dsw-alias-state-error-primary',
  '--dsw-alias-state-idle-primary',
  '--dsw-alias-state-success-primary',
  '--dsw-alias-state-warn-primary',
  '--dsw-specific-sidebar-fill',
]

function isOpaqueColor(value) {
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) return true
  if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(value)) return true
  return false
}

test('DSH compatibility gate: satisfies latest release (0.2.2-rc.5) and alpha (0.2.3-alpha.2)', async () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'))
  const appBootPath = '/home/he/.local/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-app-boot/lib/index.js'
  const versions = ['0.2.0', '0.2.1', '0.2.2-rc.5', '0.2.2', '0.2.3-alpha.2', '0.2.3']

  if (fs.existsSync(appBootPath)) {
    const appBoot = await import(appBootPath)
    for (const v of versions) {
      const issue = appBoot.evaluatePluginCompatibility(pkg, {}, v)
      assert.equal(issue, undefined, `Expected compatible with DSH ${v}, got: ${JSON.stringify(issue)}`)
    }
  } else {
    assert.match(pkg.engines.dsh, />=0\.2\.0-rc\.1/)
  }
})

test('Manifest, bundle patch, locales, and icon integrity', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'dsh-theme-claude')
  assert.equal(pkg.version, '2.1.0')
  assert.equal(pkg.exports['.'], './index.js')
  assert.equal(pkg.exports['./client'], './client.js')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.dsh.client.immediately, true)
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-theme'))

  assert.ok(fs.existsSync(path.join(rootDir, 'icon.svg')))
  const patch = fs.readFileSync(path.join(rootDir, 'cordis.patch.yml'), 'utf8')
  for (const key of Object.keys(DEFAULT_CONFIG)) {
    assert.ok(patch.includes(`${key}:`), `cordis.patch.yml missing config key ${key}`)
  }

  const zh = JSON.parse(fs.readFileSync(path.join(rootDir, 'locale/zh.json'), 'utf8'))
  const en = JSON.parse(fs.readFileSync(path.join(rootDir, 'locale/en.json'), 'utf8'))
  assert.ok(zh.meta.title && zh.meta.description)
  assert.ok(en.meta.title && en.meta.description)
  assert.ok(zh.config.claudeLayout && zh.config.claudeSerifProse)
  assert.ok(en.config.claudeLayout && en.config.claudeSerifProse)

  const clientCode = fs.readFileSync(path.join(rootDir, 'client.js'), 'utf8')
  assert.ok(clientCode.includes('window.__ModuleLoader__.load('))
  assert.ok(clientCode.includes('id: "dsh-theme-claude"'))
})

test('Token contract: all overrides are { light, dark } pairs and base surfaces are opaque', () => {
  for (const cfg of [
    DEFAULT_CONFIG,
    { ...DEFAULT_CONFIG, terracottaAccent: false, liquidGlass: false },
  ]) {
    const tokens = buildClaudeTokens(cfg)
    for (const required of BUILTIN_INSPECT_TOKENS) {
      assert.ok(Object.hasOwn(tokens, required), `Missing required token ${required}`)
    }
    for (const [name, pair] of Object.entries(tokens)) {
      assert.equal(typeof pair, 'object', `${name} must be an object`)
      assert.equal(typeof pair.light, 'string', `${name}.light must be a string`)
      assert.equal(typeof pair.dark, 'string', `${name}.dark must be a string`)
      assert.ok(pair.light.length > 0 && pair.dark.length > 0, `${name} cannot be empty`)
    }
    for (const opaqueKey of [
      '--dsw-alias-bg-base',
      '--dsw-alias-bg-layer-1',
      '--dsw-specific-sidebar-fill',
    ]) {
      assert.ok(isOpaqueColor(tokens[opaqueKey].light), `${opaqueKey}.light must be opaque, got ${tokens[opaqueKey].light}`)
      assert.ok(isOpaqueColor(tokens[opaqueKey].dark), `${opaqueKey}.dark must be opaque, got ${tokens[opaqueKey].dark}`)
    }
  }
})

test('Host plugin index-inject contract and Volatile config unwrapping', () => {
  assert.equal(hostName, 'dsh-theme-claude')

  const handlers = new Map()
  const mockCtx = {
    on(event, fn) {
      handlers.set(event, fn)
    },
  }

  applyHost(mockCtx, {
    enabled: { get: () => true },
    editorialSerif: { get: () => false },
    claudeLayout: { get: () => true },
    claudeSerifProse: { get: () => false },
    bootFlashGuard: { get: () => true },
  })
  const injectFn = handlers.get('webserver/index-inject')
  assert.equal(typeof injectFn, 'function')

  const table = []
  injectFn(table)
  assert.equal(table.length, 2)
  assert.equal(table[0].kind, 'html')
  assert.equal(table[0].placement, 'head')
  assert.ok(table[0].html.includes('dsh-theme-claude-config'))
  assert.ok(table[0].html.includes('claudeLayout'))
  assert.equal(table[1].kind, 'style')
  assert.ok(table[1].text.includes('--dsh-boot-bg:#FCFCFB'))
  assert.ok(table[1].text.includes('#242320'))

  const disabledHandlers = new Map()
  applyHost({ on: (ev, fn) => disabledHandlers.set(ev, fn) }, { enabled: false })
  assert.equal(disabledHandlers.size, 0)
})

function createMockDom() {
  const makeEl = (tagName) => {
    const attrs = new Map()
    const el = {
      tagName: tagName.toUpperCase(),
      dataset: {},
      textContent: '',
      children: [],
      attributes: attrs,
      setAttribute(k, v) { attrs.set(k, String(v)) },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null },
      hasAttribute(k) { return attrs.has(k) },
      removeAttribute(k) { attrs.delete(k) },
      append(...nodes) { this.children.push(...nodes) },
      remove() {
        el.removed = true
        if (el.parent) {
          el.parent.children = el.parent.children.filter(c => c !== el)
        }
      },
    }
    return el
  }

  const head = makeEl('head')
  const body = makeEl('body')
  const documentElement = makeEl('html')
  const metaEl = makeEl('meta')
  metaEl.setAttribute('name', 'dsh-theme-claude-config')
  metaEl.setAttribute('content', JSON.stringify({ editorialSerif: true, claudeLayout: true, claudeSerifProse: true }).replace(/"/g, '&quot;'))
  head.append(metaEl)

  return {
    head,
    body,
    documentElement,
    createElement: (tag) => makeEl(tag),
    querySelector: (sel) => (sel.includes('dsh-theme-claude-config') ? metaEl : null),
    querySelectorAll: (sel) => {
      if (sel.includes('dsh-theme-claude')) {
        return head.children.filter(c => c.dataset?.plugin === 'dsh-theme-claude')
      }
      return []
    },
  }
}

test('Client bundle ModuleLoader, ThemeRuntime integration, live toggles, and full disposal', () => {
  const clientCode = fs.readFileSync(path.join(rootDir, 'client.js'), 'utf8')
  const dom = createMockDom()
  dom.head.append = (node) => {
    node.parent = dom.head
    dom.head.children.push(node)
  }

  let loadedModule = null
  const windowObj = {
    __ModuleLoader__: {
      load(entry) { loadedModule = entry },
    },
  }

  const sandbox = {
    window: windowObj,
    document: dom,
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    Object,
    JSON,
    String,
    Symbol,
    encodeURIComponent,
  }
  vm.runInNewContext(clientCode, sandbox)
  assert.ok(loadedModule && loadedModule.id === 'dsh-theme-claude')

  const exported = loadedModule.factory(() => ({}))
  assert.equal(typeof exported.apply, 'function')
  assert.equal(exported.inject, undefined, 'Must not export Cordis 3 { optional } inject map')

  const disposers = []
  let activeScheme = 'light'
  let themeListeners = []
  let overrideCallCount = 0
  let overrideDisposed = 0

  const mockThemeRuntime = {
    getTheme: () => ({ active: { colorScheme: activeScheme } }),
    overrideTokens(source, tokens) {
      assert.equal(source, 'dsh-theme-claude')
      assert.ok(tokens['--dsw-alias-bg-base'])
      overrideCallCount += 1
      return () => { overrideDisposed += 1 }
    },
  }

  const ctx = {
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') disposers.push(dispose)
    },
    inject(deps, cb) {
      assert.deepEqual([...deps], ['theme'])
      cb({
        theme: mockThemeRuntime,
        effect: (fn) => ctx.effect(fn),
        on(ev, fn) {
          if (ev === 'theme/change') themeListeners.push(fn)
        },
      })
    },
  }

  exported.apply(ctx)

  assert.equal(dom.documentElement.getAttribute('data-dsh-claude'), 'on')
  assert.equal(dom.documentElement.getAttribute('data-dsh-claude-layout'), 'on')
  assert.equal(dom.documentElement.getAttribute('data-dsh-claude-prose'), 'on')
  assert.equal(dom.documentElement.getAttribute('data-dsh-claude-has-runtime'), 'on')
  assert.equal(dom.documentElement.getAttribute('data-dsh-claude-scheme'), 'light')
  assert.equal(overrideCallCount, 1)
  assert.ok(dom.head.children.some(c => c.dataset?.plugin === 'dsh-theme-claude'))
  assert.equal(windowObj.__DSH_CLAUDE_THEME__.version, '2.1.0')

  activeScheme = 'dark'
  for (const listener of themeListeners) listener({ active: { colorScheme: 'dark' } })
  assert.equal(dom.documentElement.getAttribute('data-dsh-claude-scheme'), 'dark')

  const updated = windowObj.__DSH_CLAUDE_THEME__.setOptions({
    terracottaAccent: false,
    editorialSerif: false,
    claudeLayout: false,
    claudeSerifProse: false,
  })
  assert.equal(updated.terracottaAccent, false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-serif'), false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-layout'), false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-prose'), false)
  assert.equal(overrideCallCount, 2)
  assert.equal(overrideDisposed, 1)

  for (const dispose of disposers) dispose()
  assert.equal(overrideDisposed, 2)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude'), false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-layout'), false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-prose'), false)
  assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-scheme'), false)
  assert.equal(dom.head.children.some(c => c.dataset?.plugin === 'dsh-theme-claude'), false)
  assert.equal(windowObj.__DSH_CLAUDE_THEME__, undefined)
})

test('Real Cordis 4 activation: reaches ACTIVE without theme service and hooks when theme arrives', async () => {
  const cordisPath = '/home/he/.local/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/cordis/lib/index.js'
  if (!fs.existsSync(cordisPath)) return

  const { Context } = await import(cordisPath)
  const FIBER_ACTIVE = 2
  const clientCode = fs.readFileSync(path.join(rootDir, 'client.js'), 'utf8')
  const dom = createMockDom()
  dom.head.append = (node) => {
    node.parent = dom.head
    dom.head.children.push(node)
  }

  let loadedModule = null
  const windowObj = {
    __ModuleLoader__: {
      load(entry) { loadedModule = entry },
    },
  }

  const prevWindow = globalThis.window
  const prevDocument = globalThis.document
  const prevObserver = globalThis.MutationObserver
  globalThis.window = windowObj
  globalThis.document = dom
  globalThis.MutationObserver = class {
    observe() {}
    disconnect() {}
  }

  try {
    vm.runInThisContext(clientCode)
    const exported = loadedModule.factory(() => ({}))
    assert.equal(exported.inject, undefined)

    const rootWithoutTheme = new Context()
    const fiberA = rootWithoutTheme.plugin(exported)
    await fiberA.await()
    assert.equal(fiberA.state, FIBER_ACTIVE)
    assert.equal(dom.documentElement.getAttribute('data-dsh-claude'), 'on')
    assert.equal(dom.documentElement.hasAttribute('data-dsh-claude-has-runtime'), false)
    await fiberA.dispose()
    assert.equal(dom.documentElement.hasAttribute('data-dsh-claude'), false)

    const rootWithTheme = new Context()
    let overrideCalls = 0
    let overrideDisposed = 0
    const fiberB = rootWithTheme.plugin(exported)
    await fiberB.await()
    assert.equal(fiberB.state, FIBER_ACTIVE)

    const themeProvider = rootWithTheme.plugin((ctx) => {
      ctx.provide('theme', {
        getTheme: () => ({ active: { colorScheme: 'dark' } }),
        overrideTokens(source, tokens) {
          assert.equal(source, 'dsh-theme-claude')
          assert.ok(tokens['--dsw-alias-bg-base'])
          overrideCalls += 1
          return () => { overrideDisposed += 1 }
        },
      })
    })
    await themeProvider.await()
    await new Promise(resolve => setTimeout(resolve, 10))

    assert.equal(overrideCalls, 1)
    assert.equal(dom.documentElement.getAttribute('data-dsh-claude-has-runtime'), 'on')
    assert.equal(dom.documentElement.getAttribute('data-dsh-claude-scheme'), 'dark')

    await fiberB.dispose()
    assert.equal(overrideDisposed, 1)
    assert.equal(dom.documentElement.hasAttribute('data-dsh-claude'), false)
  } finally {
    globalThis.window = prevWindow
    globalThis.document = prevDocument
    globalThis.MutationObserver = prevObserver
  }
})

test('Absolutely + Claude Warm & Portrait Mobile CSS contract', () => {
  const css = buildClaudeStylesheet(DEFAULT_CONFIG)

  // Must NEVER break .dshm-shell or .frame grid geometry
  assert.doesNotMatch(css, /\.dshm-shell[^{]*\{[^}]*(display\s*:|grid-template|height\s*:)/)
  assert.doesNotMatch(css, /\.frame[^{]*\{[^}]*(display\s*:|grid-template|height\s*:)/)

  // Must preserve right-aligned user bubbles (never force flex-start left-alignment)
  assert.equal(css.includes('align-items: flex-start !important'), false)

  // Must keep model selector (aria-haspopup="menu" aria-busy) untouched by circular send button rule
  assert.doesNotMatch(css, /button\[aria-busy\](?!:not\(\[aria-haspopup\]\))/)

  // Must include v2.1 Absolutely + Claude Warm selectors, wax-seal composer & portrait mobile rules
  for (const snippet of [
    'Anthropic Serif Web',
    'Anthropic Mono Web',
    '[data-slot="conversation.hero.brand.mark"]',
    '[data-slot="sidebar.brand.mark"]',
    '[data-chat-group-part="response"]',
    '[data-message-bubble]',
    '#DFAC98',
    '#A64229',
    '#6E4436',
    '[data-conversation-tabs] [role="tab"][aria-selected="true"]',
    '[data-variant="think"]',
    'button[aria-busy]:not([aria-haspopup])',
    'border-radius: 9999px !important',
    '.dshm-drawer',
    '.dshm-details',
    '.dshm-panelNav',
    '.dshm-panelBack',
    '.dshm-scrim',
    '[data-dsh-mobile-composer-collapsed="true"]',
    '[data-sidebar-drawer]',
    '@media (max-width: 767px)',
    '@media (max-width: 480px)',
    '@media (pointer: coarse)',
    '[data-question-key] > section::before',
    'prefers-reduced-motion',
    'max(16px',
  ]) {
    assert.ok(css.includes(snippet), `Expected CSS to include ${snippet}`)
  }
})
