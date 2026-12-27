// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { DatePickerDesign } from '../DatePickerDesign'
import type { DatePickerExpose } from '../types'

const MockMotionAxis = defineComponent({
  props: { selected: { type: String, default: 'calendar' } },
  setup(props, { slots }) {
    return () => h('div', { 'class': 'mock-axis', 'data-mode': props.selected }, slots[props.selected]?.())
  }
})

const MockCalendarSelect = defineComponent({
  emits: ['update:modelValue', 'select'],
  setup(_props, { emit }) {
    return () => h('button', {
      type: 'button',
      class: 'mock-pick-day',
      onClick: () => emit('select', { date: '2026-06-22' }, '2026-06-22')
    }, '22')
  }
})

const MockActions = defineComponent({
  props: { list: { type: Array, default: () => [] } },
  setup(props) {
    return () => h(
      'div',
      { class: 'mock-actions' },
      (props.list as Array<{ label?: string, value?: string, onClick?: () => void }>).map(action => h(
        'button',
        {
          type: 'button',
          class: `mock-action-${action.value}`,
          onClick: action.onClick
        },
        action.label
      ))
    )
  }
})

describe('DatePicker integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should select a date, toggle to input mode, and commit on confirm', async () => {
    const value = ref<string | undefined>('2026-06-15')
    const confirmed = ref<string | undefined>()
    const exposeRef = ref<DatePickerExpose>()

    const PickerComponent = defineComponent({
      props: {
        modelValue: String,
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' }
      },
      emits: [
        'update:modelValue',
        'update:value',
        'actions',
        'actionsLite',
        'actionsTo',
        'bars',
        'barsLite',
        'barsTo',
        'barsBack',
        'select',
        'input',
        'change',
        'confirm',
        'cancel',
        'modeChange'
      ],
      setup(props, { emit, expose }) {
        const design = new DatePickerDesign('d.datePicker', props as Record<string, unknown>, {
          components: {
            actions: MockActions,
            calendarSelect: MockCalendarSelect,
            motionAxis: MockMotionAxis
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
        return () => h(PickerComponent, {
          'ref': exposeRef,
          'modelValue': value.value,
          'onUpdate:modelValue': (next: string | undefined) => {
            value.value = next
          },
          'onConfirm': (next: string | undefined) => {
            confirmed.value = next
          }
        })
      }
    }))
    app.mount(root)
    await nextTick()

    const pickButton = root.querySelector<HTMLButtonElement>('.mock-pick-day')
    expect(pickButton).not.toBeNull()
    pickButton!.click()
    await nextTick()

    expect(exposeRef.value?.getDraftValue()).toBe('2026-06-22')
    expect(confirmed.value).toBeUndefined()

    expect(root.querySelectorAll('.d-datePicker__actions')).toHaveLength(1)
    expect(root.querySelectorAll('.d-datePicker__actions .d-datePicker__actions')).toHaveLength(0)

    const confirmButton = root.querySelector<HTMLButtonElement>('.mock-action-confirm')
    expect(confirmButton).not.toBeNull()
    confirmButton!.click()
    await nextTick()

    expect(confirmed.value).toBe('2026-06-22')
    expect(value.value).toBe('2026-06-22')

    const toggleButton = root.querySelector<HTMLButtonElement>('.d-datePicker__headerAction')
    expect(toggleButton).not.toBeNull()
    toggleButton!.click()
    await nextTick()

    expect(root.querySelector('.d-datePicker__inputs')).not.toBeNull()
  })

  it('should emit select and confirm once when child calendar emits update:modelValue and select with autoConfirm', async () => {
    let selectCount = 0
    let confirmCount = 0

    const DualEmitCalendar = defineComponent({
      emits: ['update:modelValue', 'select'],
      setup(_props, { emit }) {
        return () => h('button', {
          type: 'button',
          class: 'mock-dual-pick',
          onClick: () => {
            emit('update:modelValue', '2026-06-25')
            emit('select', { date: '2026-06-25' }, '2026-06-25')
          }
        }, '25')
      }
    })

    const PickerComponent = defineComponent({
      props: {
        modelValue: String,
        autoConfirm: { type: Boolean, default: true },
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' }
      },
      emits: [
        'update:modelValue',
        'update:value',
        'actions',
        'actionsLite',
        'actionsTo',
        'bars',
        'barsLite',
        'barsTo',
        'barsBack',
        'select',
        'input',
        'change',
        'confirm',
        'cancel',
        'modeChange'
      ],
      setup(props, { emit }) {
        const design = new DatePickerDesign('d.datePicker', props as Record<string, unknown>, {
          components: {
            actions: MockActions,
            calendarSelect: DualEmitCalendar,
            motionAxis: MockMotionAxis
          },
          emits: emit
        })
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(PickerComponent, {
          modelValue: '2026-06-15',
          onSelect: () => { selectCount += 1 },
          onConfirm: () => { confirmCount += 1 }
        })
      }
    }))
    app.mount(root)
    await nextTick()

    const pickButton = root.querySelector<HTMLButtonElement>('.mock-dual-pick')
    expect(pickButton).not.toBeNull()
    pickButton!.click()
    await nextTick()

    expect(selectCount).toBe(1)
    expect(confirmCount).toBe(1)
  })
})
