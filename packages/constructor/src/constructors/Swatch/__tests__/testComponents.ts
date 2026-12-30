import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SwatchDesign } from '../SwatchDesign'
import { defaultsSwatch } from '../props'

/** Mock Icon component preserving icon value, turn, size and custom attributes */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    turn: Boolean,
    size: String
  },
  setup(props, { attrs }) {
    return () => h('span', {
      ...attrs,
      'class': ['mock-icon', attrs.class],
      'data-icon': typeof props.icon === 'string' ? props.icon : '',
      'data-turn': props.turn ? 'true' : undefined,
      'data-size': props.size
    })
  }
})

/** Mock Image component preserving value, alt, lazy and custom attributes */
export const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: [String, Object],
    alt: String,
    lazy: Boolean
  },
  setup(props, { attrs }) {
    return () => h('img', {
      ...attrs,
      'class': ['mock-image', attrs.class],
      'src': typeof props.value === 'string' ? props.value : '',
      'alt': props.alt ?? '',
      'data-lazy': props.lazy ? 'true' : undefined
    })
  }
})

/** All declared prop names for TestSwatch */
const swatchPropNames = [
  'value',
  'modelValue',
  'items',
  'multiple',
  'allowEmpty',
  'selectedLabelShow',
  'allowOutOfStockClick',
  'iconCheck',
  'imageAttrs',
  'iconAttrs',
  'shape',
  'wrap',
  'disabled',
  'readonly',
  'label',
  'labelId',
  'ariaLabel',
  'textUnavailable',
  'isSkeleton'
] as const

/** Creates a Swatch test wrapper with configurable sub-components */
const createTestSwatch = (name: string, components: Record<string, object>) => defineComponent({
  name,
  inheritAttrs: false,
  props: [...swatchPropNames],
  emits: [
    'update:value',
    'update:modelValue',
    'change'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsSwatch as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-swatch': true,
        [`d1-swatch--shape--${String(merged.shape)}`]: Boolean(merged.shape),
        'd1-swatch--wrap': Boolean(merged.wrap),
        'd1-swatch--disabled': Boolean(merged.disabled),
        'd1-swatch--readonly': Boolean(merged.readonly)
      }
    }))

    const design = new SwatchDesign('d1.swatch', merged, {
      components,
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (eventName: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})

/** Test wrapper around SwatchDesign mirroring a UI library component */
export const TestSwatch = createTestSwatch('TestSwatch', {
  icon: MockIcon,
  image: MockImage
})

/** Test wrapper around SwatchDesign without an icon component registered */
export const TestSwatchWithoutIcon = createTestSwatch('TestSwatchWithoutIcon', {
  image: MockImage
})
