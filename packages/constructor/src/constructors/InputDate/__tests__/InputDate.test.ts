// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { InputDateDesign } from '../InputDateDesign'
import type { InputDateExpose } from '../types'

describe('InputDate integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should open popup, confirm selected date from DatePicker, update v-model, and close window', async () => {
    const modelValue = ref<string | undefined>('2026-06-15')
    const toCloseSpy = vi.fn()
    const exposeRef = ref<InputDateExpose>()

    const MockField = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', { class: 'mock-field' }, slots.default?.({
          id: 'date-input-id',
          className: 'mock-input',
          classHidden: 'mock-hidden',
          classForFocus: 'mock-focus',
          binds: { 'id': 'date-input-id', 'class': 'mock-input', 'data-input': '1' }
        }))
      }
    })

    const MockWindow = defineComponent({
      setup(_props, { slots, expose }) {
        expose({
          getId: () => 'win-1',
          getOpen: () => true,
          getControl: () => undefined,
          setOpen: () => {},
          toOpen: () => {},
          toClose: toCloseSpy,
          toggle: () => {}
        })

        return () => h('div', { class: 'mock-window' }, [
          slots.control?.({
            class: 'mock-control',
            open: ref(true),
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

    const MockDatePicker = defineComponent({
      emits: ['confirm', 'cancel'],
      setup(_props, { emit }) {
        return () => h('div', { class: 'mock-picker' }, [
          h('button', {
            type: 'button',
            class: 'mock-confirm',
            onClick: () => emit('confirm', '2026-06-28')
          }, 'OK'),
          h('button', {
            type: 'button',
            class: 'mock-cancel',
            onClick: () => emit('cancel')
          }, 'Cancel')
        ])
      }
    })

    const InputDateComponent = defineComponent({
      props: {
        modelValue: String,
        name: { type: String, default: 'travelDate' },
        locale: { type: String, default: 'en-US' },
        closeOnConfirm: { type: Boolean, default: true }
      },
      emits: [
        'update:modelValue',
        'update:value',
        'focus',
        'blur',
        'input',
        'inputLite',
        'change',
        'changeLite',
        'window',
        'confirm',
        'cancel'
      ],
      setup(props, { emit, expose }) {
        const design = new InputDateDesign('d.inputDate', props as Record<string, unknown>, {
          components: {
            field: MockField,
            window: MockWindow,
            datePicker: MockDatePicker
          },
          emits: emit
        })
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(InputDateComponent, {
          'ref': exposeRef,
          'modelValue': modelValue.value,
          'onUpdate:modelValue': (next: string | undefined) => {
            modelValue.value = next
          }
        })
      }
    }))
    app.mount(root)
    await nextTick()

    const hiddenInput = root.querySelector<HTMLInputElement>('input[type="hidden"][name="travelDate"]')
    expect(hiddenInput?.value).toBe('2026-06-15')

    const confirmButton = root.querySelector<HTMLButtonElement>('.mock-confirm')
    expect(confirmButton).not.toBeNull()
    confirmButton!.click()
    await nextTick()

    expect(modelValue.value).toBe('2026-06-28')
    expect(toCloseSpy).toHaveBeenCalledTimes(1)
    expect(hiddenInput?.value).toBe('2026-06-28')
  })
})
