// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, nextTick, reactive } from 'vue'

import { WidgetDesign } from '../WidgetDesign'
import { defaultsWidget, type WidgetProps } from '../props'

describe('Widget (integration)', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  it('reacts to the changes of the properties', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const props = reactive<WidgetProps>({ ...defaultsWidget, width: 2 })

    app = createApp(defineComponent({
      setup() {
        const design = new WidgetDesign('test.widget', props)
        const render = design.render()

        return () => render()
      }
    }))
    app.mount(host)

    const root = host.firstElementChild as HTMLElement

    expect(root.querySelector('button')).toBeNull()

    props.editing = true
    props.resizable = true
    props.width = 5
    props.adaptive = { lg: { x: 4 } }
    await nextTick()

    expect(root.style.getPropertyValue('--test-widget-sys-width')).toBe('5')
    expect(root.style.getPropertyValue('--test-widget-sys-x-lg')).toBe('4')
    expect(root.querySelector('button')).not.toBeNull()

    props.editing = false
    await nextTick()

    expect(root.querySelector('button')).toBeNull()
  })
})
