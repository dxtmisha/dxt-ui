// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'

import DxtTestShowcaseItem from '../DxtTestShowcaseItem.vue'
import type { TestShowcaseItemProps } from '../../types/showcaseTypes'

const cleanups: Array<() => void> = []

function mountShowcaseItem(
  props: TestShowcaseItemProps = {},
  slotContent?: () => unknown
) {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render: () => h(
      DxtTestShowcaseItem,
      props,
      slotContent ? { default: slotContent } : undefined
    )
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('DxtTestShowcaseItem', () => {
  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('renders header metadata, dynamic Vue component with binds, and formatted code block', () => {
    const SampleWidget = defineComponent({
      name: 'SampleWidget',
      props: {
        title: { type: String, default: '' },
        disabled: { type: Boolean, default: false }
      },
      setup(widgetProps) {
        return () => h('button', {
          type: 'button',
          class: 'sample-widget',
          disabled: widgetProps.disabled
        }, widgetProps.title)
      }
    })

    const host = mountShowcaseItem({
      label: 'SampleWidget',
      description: 'Button demonstration with props',
      component: SampleWidget,
      binds: {
        title: 'Save',
        disabled: false
      },
      name: 'SampleWidget'
    })

    expect(host.querySelector('.dxt-test-showcase-item__label')?.textContent?.trim()).toBe('SampleWidget')
    expect(host.querySelector('.dxt-test-showcase-item__description')?.textContent?.trim()).toBe('Button demonstration with props')

    const button = host.querySelector<HTMLButtonElement>('button.sample-widget')!
    expect(button).not.toBeNull()
    expect(button.textContent).toBe('Save')
    expect(button.disabled).toBe(false)

    const codeText = host.querySelector('.dxt-test-showcase-item__code')?.textContent
    expect(codeText).toContain('component: SampleWidget')
    expect(codeText).toContain('"title": "Save"')
    expect(codeText).toContain('"disabled": false')
  })

  it('renders HTML tag component strings and numeric 0 label', () => {
    const host = mountShowcaseItem({
      label: 0,
      component: 'input',
      binds: {
        type: 'text',
        value: 'Example'
      }
    })

    expect(host.querySelector('.dxt-test-showcase-item__label')?.textContent?.trim()).toBe('0')
    expect(host.querySelector('.dxt-test-showcase-item__description')).toBeNull()

    const input = host.querySelector<HTMLInputElement>('.dxt-test-showcase-item__preview input')!
    expect(input).not.toBeNull()
    expect(input.type).toBe('text')
    expect(input.value).toBe('Example')
    expect(host.querySelector('.dxt-test-showcase-item__code')?.textContent).toContain('"value": "Example"')
  })

  it('renders default slot fallback when component prop is omitted and hides empty header and code blocks', () => {
    const host = mountShowcaseItem(
      {
        label: '',
        binds: {}
      },
      () => h('span', { class: 'slot-preview' }, 'Slot content')
    )

    expect(host.querySelector('.dxt-test-showcase-item__header')).toBeNull()
    expect(host.querySelector('.dxt-test-showcase-item__preview .slot-preview')?.textContent).toBe('Slot content')
    expect(host.querySelector('.dxt-test-showcase-item__code')).toBeNull()
  })

  it('renders cleanly during SSR with renderToString', async () => {
    const app = createSSRApp({
      render: () => h(DxtTestShowcaseItem, {
        label: 'SSR Showcase',
        description: 'Server rendered preview',
        component: 'span',
        binds: { 'data-test': 'ssr' },
        name: 'span'
      })
    })

    const html = await renderToString(app)
    expect(html).toContain('SSR Showcase')
    expect(html).toContain('Server rendered preview')
    expect(html).toContain('<span data-test="ssr"></span>')
    expect(html).toContain('component: span')
  })
})
