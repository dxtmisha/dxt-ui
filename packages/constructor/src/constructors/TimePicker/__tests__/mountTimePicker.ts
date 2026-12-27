import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { ClockDialDesign } from '../../ClockDial/ClockDialDesign'
import { ClockInput } from '../../ClockInput/__tests__/ClockInputComponent'
import { ClockPeriodDesign } from '../../ClockPeriod/ClockPeriodDesign'
import { TimePickerDesign } from '../TimePickerDesign'
import type { TimePickerProps } from '../props'
import type { TimePickerExpose } from '../types'

/** Real ClockDial wired the same way a final component wires it / Настоящий ClockDial */
export const ClockDial = defineComponent({
  props: {
    modelValue: { type: Number, default: undefined },
    type: { type: String, default: '12' },
    step: { type: Number, default: 1 },
    disabledValues: { type: Function, default: undefined },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false }
  },
  emits: ['update:value', 'update:modelValue', 'input', 'inputLite', 'change', 'changeLite', 'pick', 'pickLite'],
  setup(props, { emit }) {
    const design = new ClockDialDesign('d.clockDial', props as never, { emits: emit as never })

    return design.render()
  }
})

/** Real ClockPeriod / Настоящий ClockPeriod */
const ClockPeriod = defineComponent({
  props: {
    modelValue: { type: String, default: undefined },
    orientation: { type: String, default: 'vertical' },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false }
  },
  emits: ['update:value', 'update:modelValue', 'click', 'clickLite'],
  setup(props, { emit }) {
    const design = new ClockPeriodDesign('d.clockPeriod', props as never, { emits: emit as never })

    return design.render()
  }
})

/** Emitted events of the component / События компонента */
const EMITS = [
  'update:value',
  'update:modelValue',
  'input',
  'change',
  'confirm',
  'cancel',
  'modeChange',
  'viewChange'
]

/**
 * Mounts TimePicker with its real sub-components and a v-model feedback loop.
 *
 * Монтирует TimePicker с настоящими субкомпонентами и обратной связью v-model.
 * @param initial initial properties / начальные свойства
 * @returns handles for the test / дескрипторы для теста
 */
export const mountTimePicker = (initial: TimePickerProps = {}) => {
  const props = reactive<TimePickerProps>({
    locale: 'en-US',
    hourFormat: '24',
    allowInput: true,
    showActions: true,
    showHeader: true,
    ...initial
  })
  const events: [string, ...unknown[]][] = []
  const expose = ref<TimePickerExpose>()

  const TimePicker = defineComponent({
    props: Object.fromEntries(Object.keys({
      ...props,
      value: 1,
      modelValue: 1,
      disabled: 1,
      readonly: 1,
      showSeconds: 1,
      autoConfirm: 1,
      min: 1,
      max: 1
    }).map(name => [name, { type: null, default: undefined }])),
    emits: EMITS,
    setup(attrs, { emit, expose: toExpose }) {
      const design = new TimePickerDesign('d.timePicker', attrs as never, {
        components: { clockDial: ClockDial, clockInput: ClockInput, clockPeriod: ClockPeriod },
        emits: emit as never
      })
      toExpose(design.expose())

      return design.render()
    }
  })

  const root = document.createElement('div')
  document.body.appendChild(root)

  const app = createApp(defineComponent({
    setup: () => () => h(TimePicker, {
      ...props,
      ref: expose,
      ...Object.fromEntries(EMITS.map(name => [
        `on${name.charAt(0).toUpperCase()}${name.slice(1)}`,
        (...args: unknown[]) => {
          events.push([name, ...args])

          if (name === 'update:modelValue') {
            props.modelValue = args[0] as string
          }
        }
      ]))
    })
  }))
  app.mount(root)

  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!

  return {
    root,
    props,
    events,
    expose,
    find,
    segments: () => Array.from(root.querySelectorAll<HTMLElement>('[data-view]')),
    button: (label: string) => Array.from(root.querySelectorAll('button'))
      .find(item => item.textContent === label || item.getAttribute('aria-label') === label)!,
    dial: () => find('[role="slider"]'),
    key: async (element: Element, key: string) => {
      element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
      await nextTick()
    },
    type: async (element: HTMLInputElement, text: string) => {
      element.value = text
      element.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()
    },
    destroy: () => {
      app.unmount()
      root.remove()
    }
  }
}
