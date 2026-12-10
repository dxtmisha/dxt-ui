import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build } from 'vite'
import type { Rolldown } from 'vite'

import { Plugin } from '../Plugin'
import type { PluginOptions } from '../../../types/pluginTypes'

type BuildOutput = Rolldown.RolldownOutput

const STYLE = [
  ':root{--used:1px;--unused:2px;--chain-a:1;--chain-b:var(--chain-a);--from-js:3px}',
  '.box{width:var(--used);padding:var(--from-js-not-declared,4px)}'
].join('\n')

describe('PluginClean (real vite build)', () => {
  let root = ''

  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), 'plugin-clean-'))
    mkdirSync(join(root, 'src'))
    writeFileSync(join(root, 'src', 'style.css'), STYLE)
    writeFileSync(
      join(root, 'src', 'main.ts'),
      'import "./style.css"\ndocument.body.style.setProperty("--from-js", "1px")\n'
    )
    writeFileSync(
      join(root, 'index.html'),
      '<!doctype html><html><body><script type="module" src="/src/main.ts"></script></body></html>'
    )
  })

  afterAll(() => {
    rmSync(root, { recursive: true, force: true })
  })

  const run = async (options: PluginOptions, sourcemap: boolean = false): Promise<string> => {
    const plugin = new Plugin(
      'DesignA',
      'pkg-a',
      /$^/g,
      /$^/g,
      [],
      'vite-plugin-test',
      { style: false, component: false, styleMain: false, ...options }
    )

    const result = await build({
      root,
      logLevel: 'silent',
      configFile: false,
      plugins: [plugin.init()],
      build: { write: false, minify: true, cssMinify: true, sourcemap }
    }) as BuildOutput | BuildOutput[]

    const outputs = (Array.isArray(result) ? result : [result]).flatMap(item => item.output)

    return outputs
      .filter(item => item.type === 'asset' && item.fileName.endsWith('.css'))
      .map((item) => {
        const source = (item as Rolldown.OutputAsset).source

        return typeof source === 'string' ? source : new TextDecoder().decode(source)
      })
      .join('\n')
  }

  it('removes unused custom properties from the real built CSS', async () => {
    const css = await run({})

    expect(css).toContain('--used:')
    expect(css).toContain('--from-js:')
    expect(css).not.toContain('--unused')
    expect(css).not.toContain('--chain-a')
    expect(css).not.toContain('--chain-b')
    expect(css).toContain('var(--used)')
  })

  it('respects styleCleanKeep and styleCleanRemove in a real build', async () => {
    const keep = await run({ styleCleanKeep: ['--unused', /^--chain-/] })

    expect(keep).toContain('--unused')
    expect(keep).toContain('--chain-a')

    const remove = await run({ styleCleanRemove: ['--chain-'] })

    expect(remove).toContain('--unused')
    expect(remove).not.toContain('--chain-a')
    expect(remove).not.toContain('--chain-b')
  })

  it('does not remove anything when source maps are enabled', async () => {
    const css = await run({}, true)

    expect(css).toContain('--unused')
    expect(css).toContain('--chain-a')
  })

  it('removes unused properties with build.sourcemap when options.map is false', async () => {
    const css = await run({ map: false }, true)

    expect(css).not.toContain('--unused')
  })

  it('keeps everything when styleClean is false', async () => {
    const css = await run({ styleClean: false })

    expect(css).toContain('--unused')
    expect(css).toContain('--chain-a')
    expect(css).toContain('--chain-b')
  })
})
