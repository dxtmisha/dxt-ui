import { describe, it, expect, expectTypeOf } from 'vitest'
import type { Rolldown } from 'vite'

import { PluginClean } from '../PluginClean'

const createAsset = (fileName: string, source: string | Uint8Array): Rolldown.OutputAsset => ({
  type: 'asset',
  fileName,
  source
} as Rolldown.OutputAsset)

const createChunk = (fileName: string, code: string): Rolldown.OutputChunk => ({
  type: 'chunk',
  fileName,
  code
} as Rolldown.OutputChunk)

const run = (bundle: Rolldown.OutputBundle): void => {
  new PluginClean(bundle).make()
}

describe('PluginClean', () => {
  it('should remove unused custom properties and keep used ones', () => {
    const css = createAsset('a.css', ':root{--used:1px;--unused:2px}.a{width:var(--used)}')

    run({ 'a.css': css })

    expect(css.source).toBe(':root{--used:1px;}.a{width:var(--used)}')
  })

  it('should remove chains of unused properties', () => {
    const css = createAsset('a.css', ':root{--a:1;--b:var(--a);--c:var(--b)}.x{color:red}')

    run({ 'a.css': css })

    expect(css.source).toBe(':root{}.x{color:red}')
  })

  it('should keep a property used in another CSS file', () => {
    const first = createAsset('a.css', ':root{--shared:1}')
    const second = createAsset('b.css', '.b{margin:var(--shared)}')

    run({ 'a.css': first, 'b.css': second })

    expect(first.source).toBe(':root{--shared:1}')
  })

  it('should keep a property mentioned in JS and HTML', () => {
    const css = createAsset('a.css', ':root{--js:1;--html:2;--gone:3}')

    run({
      'a.css': css,
      'main.js': createChunk('main.js', 'el.style.setProperty("--js", "1")'),
      'index.html': createAsset('index.html', '<div style="width:var(--html)"></div>')
    })

    expect(css.source).toBe(':root{--js:1;--html:2;}')
  })

  it('should not break values with semicolons inside url()/strings', () => {
    const css = createAsset(
      'a.css',
      ':root{--img:url(data:image/png;base64,AAA);--text:"a;b";--keep:1}.a{width:var(--keep)}'
    )

    run({ 'a.css': css })

    expect(css.source).toBe(':root{--keep:1}.a{width:var(--keep)}')
  })

  it('should handle Uint8Array sources', () => {
    const css = createAsset('a.css', new TextEncoder().encode(':root{--x:1}'))

    run({ 'a.css': css })

    expect(css.source).toBe(':root{}')
  })

  describe('edge cases', () => {
    const clean = (source: string, extra: Rolldown.OutputBundle = {}): string => {
      const css = createAsset('a.css', source)

      run({ 'a.css': css, ...extra })

      return css.source as string
    }

    it('should not confuse a name that is a prefix of another name', () => {
      expect(clean(':root{--a:1;--ab:2}.x{top:var(--ab)}')).toBe(':root{--ab:2}.x{top:var(--ab)}')
      expect(clean(':root{--ab:1;--a:2}.x{top:var(--a)}')).toBe(':root{--a:2}.x{top:var(--a)}')
    })

    it('should be case sensitive', () => {
      expect(clean(':root{--Color:1;--color:2}.x{top:var(--color)}')).toBe(':root{--color:2}.x{top:var(--color)}')
    })

    it('should support digits, underscores and dashes in names', () => {
      expect(clean(':root{--a_1-b:1;--z9:2}.x{top:var(--a_1-b)}')).toBe(':root{--a_1-b:1;}.x{top:var(--a_1-b)}')
    })

    it('should detect usage in var() with fallback and nested var()', () => {
      const result = clean(':root{--a:1;--b:2;--c:3;--d:4}.x{top:var(--a,var(--b,var(--c)))}')

      expect(result).toBe(':root{--a:1;--b:2;--c:3;}.x{top:var(--a,var(--b,var(--c)))}')
    })

    it('should detect usage in var() with spaces and line breaks', () => {
      const result = clean(':root{--a:1;--b:2}\n.x{top:var(\n  --a\n)}')

      expect(result).toBe(':root{--a:1;}\n.x{top:var(\n  --a\n)}')
    })

    it('should support pretty-printed (non-minified) CSS', () => {
      const source = ':root {\n  --used: 1px;\n  --unused:   2px  !important;\n  --other : 3px;\n}\n.a {\n  width: var(--used);\n}\n'

      expect(clean(source)).not.toMatch(/--unused|--other/)
      expect(clean(source)).toContain('--used: 1px;')
      expect(clean(source)).toContain('width: var(--used);')
    })

    it('should remove declarations inside @media, @supports, @layer and nested blocks', () => {
      const source = '@media (min-width:1px){:root{--m:1;--keep:2}}@layer a{.x{--l:1}}@supports (a:b){.y{--s:1;color:red}}.z{top:var(--keep)}'
      const result = clean(source)

      expect(result).not.toMatch(/--m:|--l:|--s:/)
      expect(result).toContain('--keep:2')
      expect(result).toContain('color:red')
      expect(result).toContain('@media (min-width:1px)')
    })

    it('should keep regular properties untouched, including ones that contain "--" in values', () => {
      const source = '.x{color:red;margin:calc(1px - -2px);content:"--fake:1";background:url(a--b.png)}'

      expect(clean(source)).toBe(source)
    })

    it('should keep properties declared in @property blocks and not break them', () => {
      const source = '@property --angle{syntax:"<angle>";inherits:false;initial-value:0deg}.x{rotate:var(--angle)}'

      expect(clean(source)).toBe(source)
    })

    it('should keep usage in non-var contexts such as transition names via JS mention', () => {
      const result = clean(':root{--t:1}', { 'main.js': createChunk('main.js', 'const name = "--t"') })

      expect(result).toBe(':root{--t:1}')
    })

    it('should handle values with nested parentheses and commas', () => {
      const source = ':root{--shadow:0 0 calc(1px + (2px * 3)) rgba(0,0,0,.5);--keep:1}.x{top:var(--keep)}'

      expect(clean(source)).toBe(':root{--keep:1}.x{top:var(--keep)}')
    })

    it('should handle values with quotes containing braces and semicolons', () => {
      const source = ':root{--q:"a;}b{";--keep:1}.x{top:var(--keep)}'

      expect(clean(source)).toBe(':root{--keep:1}.x{top:var(--keep)}')
    })

    it('should handle an empty value and a missing trailing semicolon at the end of file', () => {
      expect(clean('.x{--e:;--keep:1}.y{top:var(--keep)}')).toBe('.x{--keep:1}.y{top:var(--keep)}')
      expect(clean('--end:1')).toBe('')
    })

    it('should keep a self-referencing declaration (conservative)', () => {
      expect(clean(':root{--s:var(--s)}')).toBe(':root{--s:var(--s)}')
    })

    it('should handle an empty bundle and a bundle without CSS', () => {
      expect(() => run({})).not.toThrow()
      expect(() => run({ 'main.js': createChunk('main.js', 'a') })).not.toThrow()
    })

    it('should not rewrite the asset when nothing was removed', () => {
      const source = new TextEncoder().encode(':root{--a:1}.x{top:var(--a)}')
      const css = createAsset('a.css', source)

      run({ 'a.css': css })

      expect(css.source).toBe(source)
    })

    it('should be idempotent', () => {
      const once = clean(':root{--a:1;--b:var(--a);--c:2}.x{top:var(--c)}')

      expect(clean(once)).toBe(once)
    })

    it('should process every CSS file in the bundle independently of directory', () => {
      const first = createAsset('assets/a.css', ':root{--x:1}')
      const second = createAsset('assets/nested/b.CSS', ':root{--y:1}')

      run({ 'assets/a.css': first, 'assets/nested/b.CSS': second })

      expect(first.source).toBe(':root{}')
      expect(second.source).toBe(':root{}')
    })
  })

  describe('keep / remove filters', () => {
    const SOURCE = ':root{--sys-a:1;--sys-b:2;--ui-c:3;--other:4;--used:5}.x{top:var(--used)}'

    const clean = (keep?: (string | RegExp)[], remove?: (string | RegExp)[]): string => {
      const css = createAsset('a.css', SOURCE)

      new PluginClean({ 'a.css': css }, keep, remove).make()

      return css.source as string
    }

    it('removes all unused when neither list is passed', () => {
      expect(clean()).toBe(':root{--used:5}.x{top:var(--used)}')
    })

    it('keep by string prefix', () => {
      expect(clean(['--sys-'])).toBe(':root{--sys-a:1;--sys-b:2;--used:5}.x{top:var(--used)}')
    })

    it('keep by RegExp', () => {
      expect(clean([/^--(?:sys|ui)-/])).toBe(':root{--sys-a:1;--sys-b:2;--ui-c:3;--used:5}.x{top:var(--used)}')
    })

    it('remove by string prefix removes only matching unused', () => {
      expect(clean(undefined, ['--sys-'])).toBe(':root{--ui-c:3;--other:4;--used:5}.x{top:var(--used)}')
    })

    it('remove by RegExp removes only matching unused', () => {
      expect(clean(undefined, [/-c$/, /^--other$/])).toBe(':root{--sys-a:1;--sys-b:2;--used:5}.x{top:var(--used)}')
    })

    it('keep wins over remove', () => {
      expect(clean(['--sys-a'], ['--sys-'])).toBe(':root{--sys-a:1;--ui-c:3;--other:4;--used:5}.x{top:var(--used)}')
    })

    it('empty lists behave as not passed', () => {
      expect(clean([], [])).toBe(':root{--used:5}.x{top:var(--used)}')
    })

    it('never removes used properties even if they match remove', () => {
      expect(clean(undefined, ['--used'])).toContain('--used:5')
    })

    it('global RegExp (flag g) works for every match', () => {
      expect(clean(undefined, [/^--sys-/g])).toBe(':root{--ui-c:3;--other:4;--used:5}.x{top:var(--used)}')
    })
  })

  describe('mentions outside of var()', () => {
    const clean = (source: string): string => {
      const css = createAsset('a.css', source)

      run({ 'a.css': css })

      return css.source as string
    }

    it('keeps a property used in @container style() query', () => {
      const source = ':root{--theme:dark;--gone:1}@container style(--theme: dark){.x{color:red}}'

      expect(clean(source)).toBe(':root{--theme:dark;}@container style(--theme: dark){.x{color:red}}')
    })

    it('keeps a property used in transition-property / will-change', () => {
      const source = '.x{--size:1;--gone:2;transition-property:--size}'

      expect(clean(source)).toBe('.x{--size:1;transition-property:--size}')
    })

    it('removes every declaration of an unused name declared in several rules', () => {
      expect(clean('.a{--x:1}.b{--x:2}.c{color:red}')).toBe('.a{}.b{}.c{color:red}')
    })

    it('keeps every declaration of a name used at least once', () => {
      const source = '.a{--x:1}.b{--x:2}.c{top:var(--x)}'

      expect(clean(source)).toBe(source)
    })

    it('handles Cyrillic, Vietnamese and emoji in values and selectors', () => {
      const source = '.привет-мир{--gone:"Học tiếng Việt";--keep:"🚀 你好"}.привет-мир::after{content:var(--keep)}'

      expect(clean(source)).toBe('.привет-мир{--keep:"🚀 你好"}.привет-мир::after{content:var(--keep)}')
    })
  })

  describe('immutability and isolation', () => {
    it('does not mutate keep/remove lists and accepts readonly (as const) lists', () => {
      const keep = ['--sys-', /^--ui-/] as const
      const remove = ['--sys-', '--ui-', '--other'] as const
      const snapshot = [[...keep], [...remove]]
      const css = createAsset('a.css', ':root{--sys-a:1;--ui-b:2;--other:3}')

      new PluginClean({ 'a.css': css }, keep, remove).make()

      expect([[...keep], [...remove]]).toEqual(snapshot)
      expect(css.source).toBe(':root{--sys-a:1;--ui-b:2;}')
    })

    it('does not modify chunks, HTML and unrelated assets', () => {
      const chunk = createChunk('main.js', 'const a = 1')
      const html = createAsset('index.html', '<p></p>')
      const css = createAsset('a.css', ':root{--x:1}')

      run({ 'main.js': chunk, 'index.html': html, 'a.css': css })

      expect(chunk.code).toBe('const a = 1')
      expect(html.source).toBe('<p></p>')
    })

    it('two instances do not share state', () => {
      const first = createAsset('a.css', ':root{--x:1}')
      const second = createAsset('a.css', ':root{--x:1}.y{top:var(--x)}')

      run({ 'a.css': first })
      run({ 'a.css': second })

      expect(first.source).toBe(':root{}')
      expect(second.source).toBe(':root{--x:1}.y{top:var(--x)}')
    })

    it('does not mutate a user RegExp (lastIndex and flags stay intact)', () => {
      const keep = /^--sys-/g

      keep.lastIndex = 3

      const css = createAsset('a.css', ':root{--sys-a:1;--sys-b:2;--gone:3}')

      new PluginClean({ 'a.css': css }, [keep]).make()

      expect(keep.lastIndex).toBe(3)
      expect(keep.flags).toBe('g')
      expect(css.source).toBe(':root{--sys-a:1;--sys-b:2;}')
    })

    it('gives the same answer for repeated names (cache) across several CSS files', () => {
      const first = createAsset('a.css', ':root{--x:1;--sys-y:2}')
      const second = createAsset('b.css', ':root{--x:1;--sys-y:2}')

      new PluginClean({ 'a.css': first, 'b.css': second }, ['--sys-']).make()

      expect(first.source).toBe(':root{--sys-y:2}')
      expect(second.source).toBe(':root{--sys-y:2}')
    })

    it('keeps a user RegExp with flag g usable after repeated runs', () => {
      const keep = /^--sys-/g

      for (let index = 0; index < 3; index++) {
        const css = createAsset('a.css', ':root{--sys-a:1;--gone:2}')

        new PluginClean({ 'a.css': css }, [keep]).make()

        expect(css.source).toBe(':root{--sys-a:1;}')
      }
    })
  })

  it('should not touch non-CSS assets', () => {
    const other = createAsset('a.svg', '<svg style="--x:1"/>')

    run({ 'a.svg': other })

    expect(other.source).toBe('<svg style="--x:1"/>')
  })

  describe('API contract', () => {
    it('should return the current instance from make() for chaining', () => {
      const css = createAsset('a.css', ':root{--x:1}')
      const instance = new PluginClean({ 'a.css': css })

      expect(instance.make()).toBe(instance)
      expectTypeOf(instance.make()).toEqualTypeOf<PluginClean>()
    })

    it('should be safe to call make() repeatedly on the same instance', () => {
      const css = createAsset('a.css', ':root{--a:1;--b:2}.x{top:var(--b)}')
      const instance = new PluginClean({ 'a.css': css })

      instance.make()
      instance.make()

      expect(css.source).toBe(':root{--b:2}.x{top:var(--b)}')
    })

    it('should handle CRLF line breaks and tab indentation', () => {
      const css = createAsset('a.css', ':root {\r\n\t--gone: 1px;\r\n\t--used: 2px;\r\n}\r\n.x {\r\n\twidth: var(--used);\r\n}\r\n')

      run({ 'a.css': css })

      expect(css.source).not.toContain('--gone')
      expect(css.source).toContain('--used: 2px;')
    })

    it('should keep a property declared in one file and used only inside a removable chain of another file', () => {
      const first = createAsset('a.css', ':root{--base:1;--derived:var(--base)}')
      const second = createAsset('b.css', '.x{top:var(--derived)}')

      run({ 'a.css': first, 'b.css': second })

      expect(first.source).toBe(':root{--base:1;--derived:var(--base)}')
    })
  })
})
