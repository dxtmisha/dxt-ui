// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, ref } from 'vue'

import { DatePickerDesign } from '../DatePickerDesign'
import type { DatePickerExpose } from '../types'

describe('DatePickerDesign', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should bind elementHtml and expose confirm, cancel, and mode APIs', () => {
    const componentRef = ref<DatePickerExpose>()
    const PickerComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' }
      },
      setup(props, { expose }) {
        const design = new DatePickerDesign('d.datePicker', props as Record<string, unknown>)
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(PickerComponent, { ref: componentRef })
      }
    }))
    app.mount(root)

    expect(componentRef.value?.elementHtml).toBeInstanceOf(HTMLDivElement)
    componentRef.value?.setValue('2026-06-20')
    expect(componentRef.value?.getValue()).toBe('2026-06-20')
    expect(componentRef.value?.getDraftValue()).toBe('2026-06-20')

    componentRef.value?.clear()
    expect(componentRef.value?.getDraftValue()).toBeUndefined()
    componentRef.value?.cancel()
    expect(componentRef.value?.getDraftValue()).toBe('2026-06-20')
  })

  it('should apply separate compMod groups to modeToggle, cancel, and confirm buttons', () => {
    const MockButton = defineComponent({
      props: {
        label: [String, Number],
        group: String
      },
      setup(props) {
        return () => h('button', { 'type': 'button', 'data-group': props.group }, props.label)
      }
    })

    const PickerComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' }
      },
      setup(props) {
        const design = new DatePickerDesign('d.datePicker', props as Record<string, unknown>, {
          components: { button: MockButton },
          compMod: {
            modeToggle: { group: 'mode-toggle-group' },
            cancel: { group: 'cancel-group' },
            confirm: { group: 'confirm-group' }
          }
        })

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(PickerComponent)
    app.mount(root)

    expect(root.querySelectorAll('button[data-group="mode-toggle-group"]')).toHaveLength(1)
    expect(root.querySelectorAll('button[data-group="cancel-group"]')).toHaveLength(1)
    expect(root.querySelectorAll('button[data-group="confirm-group"]')).toHaveLength(1)
  })
})
