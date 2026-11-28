/**
 * Host entry for dsh-theme-claude.
 *
 * Follows dsh-mobile's SKIN_COMPATIBILITY contract:
 * - Never injects full-page persistent CSS from the server, so per-device module
 *   disabling in dsh-mobile removes 100% of theme styling without residue.
 * - Only emits a minimal pre-paint boot canvas color (`--dsh-boot-bg`) and a
 *   serialized config <meta> tag for the browser client module.
 */

import { normalizeConfig } from './src/tokens.js'

export const name = 'dsh-theme-claude'

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildBootGuardCss() {
  return [
    ':root{--dsh-boot-bg:#FCFCFB}',
    'body{background-color:#FCFCFB;--dsh-boot-bg:#FCFCFB}',
    'body[data-ds-dark-theme]{background-color:#242320;--dsh-boot-bg:#242320}',
    '@media(prefers-color-scheme:dark){',
    'html[data-ds-theme-source="system"] body{background-color:#242320;--dsh-boot-bg:#242320}',
    '}',
  ].join('')
}

/**
 * Cordis Host plugin entry.
 * @param {any} ctx
 * @param {Record<string, unknown>} [rawConfig]
 */
export function apply(ctx, rawConfig = {}) {
  const config = normalizeConfig(rawConfig)
  if (!config.enabled) return
  if (typeof ctx?.on !== 'function') return

  ctx.on('webserver/index-inject', (table) => {
    if (!Array.isArray(table)) return
    table.push({
      kind: 'html',
      placement: 'head',
      html: `<meta name="dsh-theme-claude-config" content="${escapeHtmlAttr(JSON.stringify(config))}">`,
    })
    if (config.bootFlashGuard) {
      table.push({
        kind: 'style',
        text: buildBootGuardCss(),
      })
    }
  })
}
