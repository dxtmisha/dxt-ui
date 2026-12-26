// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, ref } from 'vue'

import { InputDateDesign } from '../InputDateDesign'
import type { InputDateExpose } from '../types'

const MockField = defineComponent({
  setup(_props, { slots }) {
    return () => h('div', { class: 'mock-field' }, slots.default?.({
      id: 'date-field-1',
      className: 'mock-field-input',
      classHidden: 'mock-field-hidden',
      classForFocus: 'mock-field-focus',
      binds: { 'id': 'date-field-1', 'class': 'mock-field-input', 'data-input': '1' }
    }))
  }
})

const MockWindow = defineComponent({
  setup(_props, { slots, expose }) {
    expose({
      getId: () => 'win-1',
      getOpen: () => false,
      getControl: () => undefined,
      setOpen: () => {},
      toOpen: () => {},
      toClose: () => {},
      toggle: () => {}
    })

    return () => h('div', { class: 'mock-window' }, [
      slots.control?.({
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
      }),
      slots.default?.()
    ])
  }
})

describe('InputDateDesign', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should bind elementHtml and expose value, validation, and focus APIs', () => {
    const componentRef = ref<InputDateExpose>()
    const InputDateComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        name: { type: String, default: 'departure' }
      },
      setup(props, { expose }) {
        const design = new InputDateDesign('d.inputDate', props as Record<string, unknown>, {
          components: {
            field: MockField,
            window: MockWindow
          }
        })
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(InputDateComponent, { ref: componentRef })
      }
    }))
    app.mount(root)

    expect(componentRef.value?.elementHtml).toBeInstanceOf(HTMLInputElement)
    expect(root.querySelector('input[type="hidden"][name="departure"]')).not.toBeNull()
    expect(componentRef.value?.checkValidity()).toBe(true)

    componentRef.value?.setValue('2026-06-20')
    expect(componentRef.value?.getValue()).toBe('2026-06-20')

    componentRef.value?.clear()
    expect(componentRef.value?.getValue()).toBeFalsy()
  })
})
