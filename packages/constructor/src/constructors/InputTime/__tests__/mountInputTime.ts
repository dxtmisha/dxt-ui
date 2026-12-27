import { createApp, defineComponent, h, reactive, ref } from 'vue'

import { ClockInput } from '../../ClockInput/__tests__/ClockInputComponent'
import { ClockDial } from '../../TimePicker/__tests__/mountTimePicker'
import { TimePickerDesign } from '../../TimePicker/TimePickerDesign'
import { InputTimeDesign } from '../InputTimeDesign'
import type { InputTimeProps } from '../props'
import type { InputTimeExpose } from '../types'
import { createMockWindow, MockField } from './mocks'

/** Events of InputTime and TimePicker / События InputTime и TimePicker */
const EMITS = [
  'focus',
  'blur',
  'window',
  'update:value',
  'update:modelValue',
  'input',
  'inputLite',
  'change',
  'changeLite',
  'confirm',
  'cancel',
  'modeChange',
  'viewChange'
]

/** Real TimePicker wired the same way a final component wires it / Настоящий TimePicker */
const TimePicker = defineComponent({
  props: Object.fromEntries([
    'modelValue',
    'min',
    'max',
    'locale',
    'hourFormat',
    'showSeconds',
    'minuteStep',
    'disabled',
    'readonly',
    'allowInput',
    'autoConfirm'
  ].map(name => [name, { type: null, default: undefined }])),
  emits: EMITS,
  setup(props, { emit }) {
    const design = new TimePickerDesign('d.timePicker', props as never, {
      components: { clockDial: ClockDial, clockInput: ClockInput },
      emits: emit as never
    })

    return design.render()
  }
})

/**
 * Mounts InputTime with the real TimePicker and a v-model feedback loop.
 *
 * Монтирует InputTime с настоящим TimePicker и обратной связью v-model.
 * @param initial initial properties / начальные свойства
 * @param toClose window close handler / обработчик закрытия окна
 * @returns handles for the test / дескрипторы для теста
 */
export const mountInputTime = (
  initial: InputTimeProps = {},
  toClose: () => void = () => {}
) => {
  const props = reactive<InputTimeProps>({ locale: 'en-US', ...initial })
  const events: [string, ...unknown[]][] = []
  const expose = ref<InputTimeExpose>()
  const names = [
    'modelValue',
    'value',
    'locale',
    'hourFormat',
    'showSeconds',
    'name',
    'min',
    'max',
    'required',
    'disabled',
    'readonly',
    'placeholder',
    'closeOnConfirm'
  ]

  const InputTime = defineComponent({
    props: Object.fromEntries(names.map(name => [name, { type: null, default: undefined }])),
    emits: EMITS,
    setup(attrs, { emit, expose: toExpose }) {
      const design = new InputTimeDesign('d.inputTime', attrs as never, {
        components: { field: MockField, window: createMockWindow(toClose), timePicker: TimePicker },
        emits: emit as never
      })
      toExpose(design.expose())

      return design.render()
    }
  })

  const root = document.createElement('div')
  document.body.appendChild(root)

  const app = createApp(defineComponent({
    setup: () => () => h(InputTime, {
      ...props,
      'ref': expose,
      'onConfirm': (value: unknown) => events.push(['confirm', value]),
      'onCancel': () => events.push(['cancel']),
      'onUpdate:modelValue': (value: string) => {
        events.push(['update:modelValue', value])
        props.modelValue = value
      }
    })
  }))
  app.mount(root)

  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!

  return {
    root,
    props,
    events,
    expose,
    input: () => find<HTMLInputElement>('input[aria-haspopup="dialog"]'),
    hidden: () => find<HTMLInputElement>('input[type="hidden"]'),
    button: (label: string) => Array.from(root.querySelectorAll('button'))
      .find(item => item.textContent === label)!,
    dial: () => root.querySelector('[role="slider"]'),
    destroy: () => {
      app.unmount()
      root.remove()
    }
  }
}
