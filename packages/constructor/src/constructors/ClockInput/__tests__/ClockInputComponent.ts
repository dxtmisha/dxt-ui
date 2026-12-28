import { defineComponent } from 'vue'

import { ClockPeriodDesign } from '../../ClockPeriod/ClockPeriodDesign'
import { ClockInputDesign } from '../ClockInputDesign'

/** Emitted events of the component / События компонента */
export const CLOCK_INPUT_EMITS = [
  'update:value',
  'update:modelValue',
  'input',
  'update:view',
  'validity',
  'enter'
]

/** Properties of the component / Свойства компонента */
const PROPS = [
  'value',
  'modelValue',
  'label',
  'min',
  'max',
  'locale',
  'hourFormat',
  'showSeconds',
  'minuteStep',
  'period',
  'showPeriod',
  'view',
  'mode',
  'disabled',
  'readonly',
  'textEnterTime',
  'textHour',
  'textMinute',
  'textSecond',
  'textSelectTime'
]

/** Real ClockPeriod / Настоящий ClockPeriod */
export const ClockPeriod = defineComponent({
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

/** Real ClockInput wired the same way a final component wires it / Настоящий ClockInput */
export const ClockInput = defineComponent({
  props: Object.fromEntries(PROPS.map(name => [name, { type: null, default: undefined }])),
  emits: CLOCK_INPUT_EMITS,
  setup(props, { emit, expose }) {
    const design = new ClockInputDesign('d.clockInput', props as never, {
      emits: emit as never,
      components: { clockPeriod: ClockPeriod }
    })
    expose(design.expose())

    return design.render()
  }
})
