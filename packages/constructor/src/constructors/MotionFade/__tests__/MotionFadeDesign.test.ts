// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createApp, defineComponent } from 'vue'

import { MotionFadeDesign } from '../MotionFadeDesign'
import type { MotionFadeExpose } from '../types'

describe('MotionFadeDesign', () => {
  it('should bind the root element and expose the navigation', () => {
    let exposed!: MotionFadeExpose
    const container = document.createElement('div')
    const app = createApp(defineComponent({
      setup() {
        const design = new MotionFadeDesign('d1.motion-fade', {})

        exposed = design.expose() as MotionFadeExpose
        return design.render()
      }
    }))

    app.mount(container)

    expect(exposed.elementHtml?.value).toBe(container.firstElementChild)
    expect(exposed.next).toBeTypeOf('function')
    expect(exposed.back).toBeTypeOf('function')
    expect(exposed.to).toBeTypeOf('function')

    app.unmount()
  })
})
