// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { InputDateDesign } from '../InputDateDesign'

describe('InputDate SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should render deterministically in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockField = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-field' }, slots.default?.({
          id: 'ssr-date',
          className: 'mock-input',
          classHidden: 'mock-hidden',
          classForFocus: 'mock-focus',
          binds: { 'id': 'ssr-date', 'class': 'mock-input', 'data-input': '1' }
        }))
      }
    })

    const MockWindow = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-window' }, slots.control?.({
          class: 'mock-control',
          open: ref(false),
          binds: { class: 'mock-control', onClick: async () => {}, onKeydown: async () => {}, onContextmenu: async () => {} },
          onClick: async () => {},
          onKeydown: async () => {},
          onContextmenu: async () => {},
          classesWindow: {
            block: '',
            blockChildren: '',
            blockOther: '',
            close: '',
            static: '',
            control: '',
            controlId: '',
            controlStatic: '',
            controlOpenOnly: '',
            controlActive: '',
            persistent: ''
          }
        }))
      }
    })

    const InputDateComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        name: { type: String, default: 'arrival' },
        modelValue: { type: String, default: '2026-06-15' }
      },
      setup(props) {
        const design = new InputDateDesign('d.inputDate', props as Record<string, unknown>, {
          components: {
            field: MockField,
            window: MockWindow
          }
        })

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return () => h(InputDateComponent)
      }
    })))

    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).toContain('name="arrival"')
    expect(html).toContain('value="2026-06-15"')
  })
})
