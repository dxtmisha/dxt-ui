import { defineComponent } from 'vue'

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

/** Real ClockInput wired the same way a final component wires it / Настоящий ClockInput */
export const ClockInput = defineComponent({
  props: Object.fromEntries(PROPS.map(name => [name, { type: null, default: undefined }])),
  emits: CLOCK_INPUT_EMITS,
  setup(props, { emit, expose }) {
    const design = new ClockInputDesign('d.clockInput', props as never, { emits: emit as never })
    expose(design.expose())

    return design.render()
  }
})
