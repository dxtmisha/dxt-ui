import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it, onTestFinished } from 'vitest'
import { createBuilder } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { vitePluginLicenses } from '../functions/vitePluginLicenses.js'

const notice = 'Copyright © Example </script><script>example()</script> */'

/**
 * Build a temporary project with a real dependency and an external import.
 * @param {'file' | 'html' | 'code' | 'nitro'} [target] output format or server environment
 * @param {import('vite').BuildOptions['license']} [license] explicit Vite option
 * @param {string} [entryFileNames] script output name
 * @returns {Promise<Map<string, string>>} emitted files
 */
async function buildFixture(target, license, entryFileNames = 'code.js') {
  const root = mkdtempSync(join(tmpdir(), 'dxt-licenses-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))

  const directory = join(root, 'node_modules', 'example-library')
  mkdirSync(directory, { recursive: true })
  writeFileSync(join(directory, 'package.json'), JSON.stringify({
    name: 'example-library',
    version: '1.2.3',
    main: 'index.js',
    license: 'MIT'
  }))
  writeFileSync(join(directory, 'LICENSE'), notice)
  writeFileSync(join(directory, 'index.js'), 'globalThis.example = true')
  writeFileSync(join(root, 'entry.js'), 'import \'example-library\'; import \'external-library\'')
  writeFileSync(join(root, 'index.html'), '<body><script type="module" src="/entry.js"></script></body>')

  const builder = await createBuilder({
    root,
    configFile: false,
    logLevel: 'silent',
    environments: target === 'nitro' ? { nitro: { consumer: 'server', resolve: { noExternal: true } } } : {},
    plugins: [target === 'html' && viteSingleFile(), vitePluginLicenses(target === 'nitro' ? 'file' : target)],
    build: {
      write: false,
      license,
      rolldownOptions: {
        input: join(root, target === 'html' ? 'index.html' : 'entry.js'),
        external: ['external-library'],
        output: { entryFileNames }
      }
    }
  })

  const result = await builder.build(builder.environments[target === 'nitro' ? 'nitro' : 'client'])
  assert('output' in result)
  return new Map(result.output.map(file => [
    file.fileName,
    file.type === 'asset' ? String(file.source) : file.code
  ]))
}

describe('vitePluginLicenses', () => {
  it('reports the version and notice for bundled modules only', async () => {
    const files = await buildFixture()
    const report = files.get('THIRD_PARTY_LICENSES.md')
    expect(report).toContain('example-library - 1.2.3 (MIT)')
    expect(report).toContain(notice)
    expect(report).not.toContain('external-library')
  })

  it('respects explicit Vite settings for file builds', async () => {
    const files = await buildFixture('file', { fileName: 'custom.md' })
    expect(files.get('custom.md')).toContain(notice)
    expect(files.has('THIRD_PARTY_LICENSES.md')).toBe(false)
    expect([...(await buildFixture('file', false)).keys()]).toEqual(['code.js'])
  })

  it('keeps the original notice inside one inert script in the single HTML file', async () => {
    const files = await buildFixture('html')
    expect([...files.keys()]).toEqual(['index.html'])
    const document = files.get('index.html')
    assert(document)
    expect(document).not.toContain('<script>example()')
    const report = document.match(/<script type="application\/json" id="dependency-licenses">([\s\S]*?)<\/script>/)
    assert(report)
    expect(JSON.parse(report[1])).toMatchObject([{ name: 'example-library', text: notice }])
  })

  it.each([
    ['code', 'code.js'],
    ['nitro', 'index.mjs']
  ])('preserves notices inside the %s entry script', async (target, fileName) => {
    assert(target === 'code' || target === 'nitro')
    const files = await buildFixture(target, undefined, fileName)
    expect([...files.keys()]).toEqual([fileName])
    const report = files.get(fileName)?.match(/\/\*! Third-party licenses([\s\S]*?)\*\//)
    assert(report)
    expect(JSON.parse(report[1])).toMatchObject([{ name: 'example-library', text: notice }])
  })

  it('rejects a missing sandbox output instead of losing the notices', async () => {
    await expect(buildFixture('code', undefined, 'other.js')).rejects.toThrow('Missing Figma sandbox output')
  })
})
