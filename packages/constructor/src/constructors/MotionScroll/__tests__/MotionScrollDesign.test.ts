// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, ref } from 'vue'

import { MotionScrollDesign } from '../MotionScrollDesign'
import type { MotionScrollExpose } from '../types'

describe('MotionScrollDesign', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should bind elementHtml and expose MotionScroll API', () => {
    const componentRef = ref<MotionScrollExpose>()
    const ScrollComponent = defineComponent({
      props: {
        page: { type: Number, default: 3 }
      },
      setup(props, { expose }) {
        const design = new MotionScrollDesign('d.motionScroll', props)
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(ScrollComponent, { ref: componentRef })
      }
    }))
    app.mount(root)

    expect(componentRef.value?.elementHtml).toBeInstanceOf(HTMLDivElement)
    expect(componentRef.value?.getPage()).toBe(3)
    expect(componentRef.value?.isAtMin()).toBe(false)
    expect(componentRef.value?.isAtMax()).toBe(false)
  })
})
