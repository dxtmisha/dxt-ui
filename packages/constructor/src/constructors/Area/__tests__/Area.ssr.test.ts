// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { setAreaValue } from '../../../functions/setAreaValue'
import { AreaDesign } from '../AreaDesign'
import type { AreaPropsBasic } from '../props'
import type { AreaClasses, AreaComponents, AreaExpose } from '../types'

let warnings: unknown[][] = []
let errors: unknown[][] = []

beforeEach(() => {
  warnings = []
  errors = []
  vi.spyOn(console, 'warn').mockImplementation((...values: unknown[]) => {
    warnings.push(values)
  })
  vi.spyOn(console, 'error').mockImplementation((...values: unknown[]) => {
    errors.push(values)
  })

  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
  try {
    expect(warnings, 'Unexpected SSR warnings').toEqual([])
    expect(errors, 'Unexpected SSR errors').toEqual([])
  } finally {
    vi.restoreAllMocks()
  }
})

const TestAreaSsr = defineComponent({
  name: 'TestAreaSsr',
  props: {
    areaDefault: String
  },
  setup(props) {
    const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
      'd1.area',
      props
    )

    return design.render()
  }
})

describe('Area (SSR)', () => {
  it('should render matched area slot and default fallback cleanly in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const appInjected = createSSRApp(defineComponent({
      setup() {
        setAreaValue('main')
        return () => h(TestAreaSsr, { areaDefault: 'fallback' }, {
          main: () => h('main', 'Main SSR'),
          fallback: () => h('div', 'Fallback SSR')
        })
      }
    }))

    const appDefault = createSSRApp(defineComponent({
      setup() {
        return () => h(TestAreaSsr, { areaDefault: 'missing' }, {
          default: () => h('section', 'Default SSR')
        })
      }
    }))

    const [htmlInjected, htmlDefault] = await Promise.all([
      renderToString(appInjected),
      renderToString(appDefault)
    ])

    expect(htmlInjected).toContain('<main>Main SSR</main>')
    expect(htmlDefault).toContain('<section>Default SSR</section>')
  })

  it('should isolate injected area state across concurrent SSR requests', async () => {
    const createAppForArea = (areaName: string) => createSSRApp(defineComponent({
      setup() {
        setAreaValue(areaName)
        return () => h(TestAreaSsr, {}, {
          alpha: () => h('div', 'Alpha'),
          beta: () => h('div', 'Beta')
        })
      }
    }))

    const [htmlAlpha, htmlBeta] = await Promise.all([
      renderToString(createAppForArea('alpha')),
      renderToString(createAppForArea('beta'))
    ])

    expect(htmlAlpha).toContain('<div>Alpha</div>')
    expect(htmlBeta).toContain('<div>Beta</div>')
  })

  it('should handle empty string fallback, missing slots, and Unicode names in Node SSR', async () => {
    const appEmptyString = createSSRApp(defineComponent({
      setup() {
        setAreaValue('')
        return () => h(TestAreaSsr, { areaDefault: 'fallback' }, {
          fallback: () => h('div', 'Fallback'),
          default: () => h('p', 'Empty Fallback SSR')
        })
      }
    }))

    const appNoSlots = createSSRApp(defineComponent({
      setup() {
        setAreaValue('missing')
        return () => h(TestAreaSsr, {}, {
          header: () => h('header', 'Unused')
        })
      }
    }))

    const appUnicode = createSSRApp(defineComponent({
      setup() {
        setAreaValue('khu_vực_🔥')
        return () => h(TestAreaSsr, {}, {
          'khu_vực_🔥': () => h('article', 'Tiếng Việt / Привет')
        })
      }
    }))

    const [htmlEmptyString, htmlNoSlots, htmlUnicode] = await Promise.all([
      renderToString(appEmptyString),
      renderToString(appNoSlots),
      renderToString(appUnicode)
    ])

    expect(htmlEmptyString).toContain('<p>Empty Fallback SSR</p>')
    expect(htmlNoSlots).toBe('<!---->')
    expect(htmlUnicode).toContain('<article>Tiếng Việt / Привет</article>')
  })
})
