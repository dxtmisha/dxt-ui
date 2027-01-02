// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { PlateDesign } from '../PlateDesign'
import type { PlatePropsBasic } from '../props'
import type { PlateClasses, PlateComponents, PlateExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const TestPlateSsr = defineComponent({
  name: 'TestPlateSsr',
  props: {
    tag: {
      type: String,
      default: undefined
    }
  },
  setup(props) {
    const design = new PlateDesign<PlateComponents, PlateExpose, PlateClasses, PlatePropsBasic>(
      'd1.plate',
      props
    )

    return design.render()
  }
})

describe('Plate (SSR)', () => {
  it.each([
    ['omitted', undefined, 'div'],
    ['blank', '   ', 'div'],
    ['custom', 'header', 'header']
  ])('should render slot content without browser globals when tag is %s', async (_name, tag, expected) => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(TestPlateSsr, { tag, class: 'ssr-plate' }, {
        default: () => h('span', 'content')
      })
    })))

    expect(html).toContain(`<${expected} class="ssr-plate"`)
    expect(html).toContain('<span>content</span>')
  })
})
