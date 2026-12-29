// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import { WidgetDesign } from '../WidgetDesign'
import { defaultsWidget, type WidgetPropsBasic } from '../props'

describe('WidgetDesign', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  const mount = (props: WidgetPropsBasic & { editing?: boolean }) => {
    const host = document.body.appendChild(document.createElement('div'))

    const Child = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new WidgetDesign('test.widget', { ...defaultsWidget, ...props })

        return design.render()
      }
    })

    app = createApp(() => h(Child, { 'class': 'outer', 'data-test': 'widget' }))
    app.mount(host)

    return host.firstElementChild as HTMLElement
  }

  it('renders the root with the identifier, the attributes and the CSS variables', () => {
    const root = mount({ value: 'sales', width: 3 })

    expect(root.tagName).toBe('DIV')
    expect(root.dataset.value).toBe('sales')
    expect(root.dataset.test).toBe('widget')
    expect(root.classList.contains('outer')).toBe(true)
    expect(root.style.getPropertyValue('--test-widget-sys-width')).toBe('3')
    expect(root.querySelector(':scope > .test-widget__body')).not.toBeNull()
    expect(root.querySelector('button')).toBeNull()
  })

  it('renders the resize handle of an editable resizable widget', () => {
    const handle = mount({ editing: true, resizable: true }).querySelector(':scope > button')

    expect(handle?.classList.contains('test-widget__handle')).toBe(true)
    expect(handle?.getAttribute('data-handle')).toBe('resize')
    expect(handle?.getAttribute('type')).toBe('button')
    expect(handle?.getAttribute('aria-label')).toBe('Resize widget')
  })
})
