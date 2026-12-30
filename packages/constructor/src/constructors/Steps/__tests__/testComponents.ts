import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { StepsDesign } from '../StepsDesign'
import { defaultsSteps } from '../props'

/** Mock Icon preserving icon, turn, size, and forwarded attributes / Мок Icon, сохраняющий icon, turn, size и пробрасываемые атрибуты */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    turn: Boolean,
    size: String
  },
  setup(props, { attrs }) {
    return () => h(
      'span',
      {
        ...attrs,
        'data-mock-icon': 'true',
        'data-icon': typeof props.icon === 'string' ? props.icon : undefined,
        'data-turn': props.turn ? 'true' : undefined,
        'data-size': props.size
      }
    )
  }
})

/** All declared prop names for TestSteps / Все объявленные свойства TestSteps */
const stepsPropNames = [
  'value',
  'modelValue',
  'items',
  'status',
  'linear',
  'iconFinish',
  'iconError',
  'iconAttrs',
  'ariaLabel',
  'textNavigation',
  'isSkeleton',
  'direction',
  'labelPlacement',
  'clickable',
  'dot',
  'disabled',
  'readonly'
] as const

/** Allowed direction values / Допустимые значения direction */
const directionValues = ['horizontal', 'vertical'] as const
/** Allowed labelPlacement values / Допустимые значения labelPlacement */
const labelPlacementValues = ['horizontal', 'vertical'] as const

/** Test wrapper around StepsDesign mirroring D1Steps / Тестовая обёртка вокруг StepsDesign, повторяющая D1Steps */
export const TestSteps = defineComponent({
  name: 'TestSteps',
  inheritAttrs: false,
  props: [...stepsPropNames],
  emits: [
    'update:value',
    'update:modelValue',
    'change',
    'click'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsSteps as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-steps': true,
        [`d1-steps--direction--${String(merged.direction)}`]: directionValues.includes(merged.direction as typeof directionValues[number]),
        [`d1-steps--labelPlacement--${String(merged.labelPlacement)}`]: labelPlacementValues.includes(merged.labelPlacement as typeof labelPlacementValues[number]),
        'd1-steps--clickable': Boolean(merged.clickable),
        'd1-steps--dot': Boolean(merged.dot),
        'd1-steps--disabled': Boolean(merged.disabled),
        'd1-steps--readonly': Boolean(merged.readonly)
      }
    }))

    const design = new StepsDesign('d1.steps', merged, {
      components: {
        icon: MockIcon
      },
      classes,
      emits: (event: string, ...values: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...values)
      }
    })

    expose(design.expose())

    return design.render()
  }
})

/** Test wrapper around StepsDesign without icon component / Тестовая обёртка вокруг StepsDesign без компонента icon */
export const TestStepsWithoutIcon = defineComponent({
  name: 'TestStepsWithoutIcon',
  inheritAttrs: false,
  props: [...stepsPropNames],
  emits: [
    'update:value',
    'update:modelValue',
    'change',
    'click'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsSteps as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-steps': true
      }
    }))

    const design = new StepsDesign('d1.steps', merged, {
      classes,
      emits: (event: string, ...values: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...values)
      }
    })

    expose(design.expose())

    return design.render()
  }
})
