import { describe, it, expect } from 'vitest'
import * as sass from 'sass'
import path from 'path'

const stylesPath = path.resolve(__dirname, '../../..')

function compile(scss: string): string {
  return sass
    .compileString(scss, {
      loadPaths: [stylesPath]
    })
    .css.trim()
}

describe('fluid, wrapAnywhere and flexDynamicText mixins', () => {
  it('fluid should allow shrinking and limit width to the parent', () => {
    const css = compile(`
      @use 'src/styles' as ui;
      .test { @include ui.fluid; }
    `)

    expect(css).toContain('min-width: 0;')
    expect(css).toContain('max-width: 100%;')
  })

  it('wrapAnywhere should allow shrinking and wrapping at any point', () => {
    const css = compile(`
      @use 'src/styles' as ui;
      .test { @include ui.wrapAnywhere; }
    `)

    expect(css).toContain('min-width: 0;')
    expect(css).toContain('overflow-wrap: anywhere;')
  })

  it('flexDynamicText should combine flexDynamic with text wrapping', () => {
    const css = compile(`
      @use 'src/styles' as ui;
      .test { @include ui.flexDynamicText; }
    `)

    expect(css).toContain('flex-basis: 1px;')
    expect(css).toContain('flex-grow: 1;')
    expect(css).toContain('flex-shrink: 1;')
    expect(css).toContain('min-width: 0;')
    expect(css).toContain('overflow-wrap: anywhere;')
  })
})
