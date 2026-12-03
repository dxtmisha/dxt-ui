// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { setAreaValue } from '../../../functions/setAreaValue'
import { AreaDesign } from '../AreaDesign'
import type { AreaPropsBasic } from '../props'
import type { AreaClasses, AreaComponents, AreaExpose } from '../types'

const cleanups: Array<() => void> = []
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
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  try {
    expect(warnings, 'Unexpected Vue warnings').toEqual([])
    expect(errors, 'Unexpected Vue errors').toEqual([])
  } finally {
    vi.restoreAllMocks()
  }
})

const TestArea = defineComponent({
  name: 'TestArea',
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

describe('Area (integration)', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should switch rendered slots reactively without adding a wrapper element', async () => {
      const activeArea = ref<string | undefined>('header')

      const Host = defineComponent({
        setup() {
          setAreaValue(activeArea)
          return () => h(TestArea, { areaDefault: 'fallback' }, {
            header: () => h('header', 'Header Area'),
            sidebar: () => h('aside', 'Sidebar Area'),
            fallback: () => h('div', 'Fallback Area'),
            default: () => h('p', 'Default Area')
          })
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.innerHTML).toBe('<header>Header Area</header>')

      activeArea.value = 'sidebar'
      await nextTick()
      expect(container.innerHTML).toBe('<aside>Sidebar Area</aside>')

      activeArea.value = 'unknown'
      await nextTick()
      expect(container.innerHTML).toBe('<p>Default Area</p>')

      activeArea.value = undefined
      await nextTick()
      expect(container.innerHTML).toBe('<div>Fallback Area</div>')
    })

    it('should react to areaDefault changes when no ancestor injects an area value', async () => {
      const areaDefault = ref<string | undefined>('compact')

      const Host = defineComponent({
        setup() {
          return () => h(TestArea, { areaDefault: areaDefault.value }, {
            compact: () => h('span', 'Compact'),
            expanded: () => h('section', 'Expanded'),
            default: () => h('div', 'Default')
          })
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.innerHTML).toBe('<span>Compact</span>')

      areaDefault.value = 'expanded'
      await nextTick()
      expect(container.innerHTML).toBe('<section>Expanded</section>')

      areaDefault.value = undefined
      await nextTick()
      expect(container.innerHTML).toBe('<div>Default</div>')
    })

    it('should cascade from inner provider to outer provider when inner injected ref becomes undefined', async () => {
      const innerArea = ref<string | undefined>('inner')

      const Inner = defineComponent({
        setup() {
          setAreaValue(innerArea)
          return () => h(TestArea, { areaDefault: 'fallback' }, {
            inner: () => h('span', 'Inner Slot'),
            outer: () => h('span', 'Outer Slot'),
            fallback: () => h('span', 'Fallback Slot')
          })
        }
      })

      const Outer = defineComponent({
        setup() {
          setAreaValue('outer')
          return () => h(Inner)
        }
      })

      const container = document.createElement('div')
      const app = createApp(Outer)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.innerHTML).toBe('<span>Inner Slot</span>')

      innerArea.value = undefined
      await nextTick()
      expect(container.innerHTML).toBe('<span>Outer Slot</span>')
    })
  })

  describe('Boundary values, empty strings, and missing slots', () => {
    it('should fall back to default slot rather than areaDefault when injected area is an empty string', () => {
      const Host = defineComponent({
        setup() {
          setAreaValue('')
          return () => h(TestArea, { areaDefault: 'fallback' }, {
            fallback: () => h('div', 'Fallback'),
            default: () => h('p', 'Default')
          })
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.innerHTML).toBe('<p>Default</p>')
    })

    it('should render empty comment placeholder when neither matched nor default slot is provided', () => {
      const Host = defineComponent({
        setup() {
          setAreaValue('missing')
          return () => h(TestArea, { areaDefault: 'alsoMissing' }, {
            header: () => h('header', 'Header Only')
          })
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.innerHTML).toBe('<!---->')
    })
  })

  describe('Multilingual, Unicode, and special slot names', () => {
    it('should support Unicode, Cyrillic, Vietnamese, CJK, and Emoji slot names', () => {
      const Host = defineComponent({
        setup() {
          setAreaValue('khu_vực_🔥')
          return () => h(TestArea, {}, {
            'khu_vực_🔥': () => h('span', 'Tiếng Việt / Привет / 你好'),
            'default': () => h('span', 'Default')
          })
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.textContent).toBe('Tiếng Việt / Привет / 你好')
    })
  })
})
