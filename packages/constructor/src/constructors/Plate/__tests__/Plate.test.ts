// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import './testWarnings'
import { PlateDesign } from '../PlateDesign'
import type { PlatePropsBasic } from '../props'
import type { PlateClasses, PlateComponents, PlateExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

const TestPlate = defineComponent({
  name: 'TestPlate',
  props: {
    tag: {
      type: String,
      default: 'div'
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

describe('Plate (integration)', () => {
  it('should project slot content directly into the root and react to updates', async () => {
    const label = ref('first')
    const host = document.createElement('div')
    const app = createApp(defineComponent({
      setup: () => () => h(TestPlate, { tag: 'header' }, {
        default: () => [h('button', label.value), h('input')]
      })
    }))
    app.mount(host)
    cleanups.push(() => app.unmount())

    const root = host.firstElementChild as HTMLElement
    expect(root.tagName).toBe('HEADER')
    expect(Array.from(root.children, child => child.tagName)).toEqual(['BUTTON', 'INPUT'])

    label.value = 'second'
    await nextTick()

    expect(root.querySelector('button')?.textContent).toBe('second')
  })
})
