import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FormattedNumberDesign } from '../../FormattedNumber/FormattedNumberDesign'
import { MaskDesign } from '../../Mask/MaskDesign'
import { defaultsMask } from '../../Mask/props'
import { QuantityDesign } from '../QuantityDesign'
import { defaultsQuantity } from '../props'

/** Mock Button preserving label, icon, ariaLabel, disabled, isSkeleton and click contract */
export const MockButton = defineComponent({
  name: 'MockButton',
  props: {
    label: [String, Number],
    icon: [String, Object],
    ariaLabel: String,
    disabled: Boolean,
    isSkeleton: Boolean,
    primary: Boolean
  },
  emits: ['click'],
  setup(props, { emit }) {
    return () => h(
      'button',
      {
        'type': 'button',
        'disabled': props.disabled,
        'aria-label': props.ariaLabel,
        'data-icon': typeof props.icon === 'string' ? props.icon : undefined,
        'data-skeleton': props.isSkeleton ? 'true' : undefined,
        'data-primary': props.primary ? 'true' : undefined,
        'onClick': (event: MouseEvent) => emit('click', event)
      },
      props.label !== undefined ? String(props.label) : ''
    )
  }
})

/** Test wrapper around FormattedNumberDesign */
export const TestFormattedNumber = defineComponent({
  name: 'TestFormattedNumber',
  inheritAttrs: false,
  props: ['value', 'currency', 'unit', 'language', 'formatting'],
  setup(properties) {
    const classes = computed<ConstrClasses>(() => ({ main: { 'd1-formattedNumber': true } }))

    return new FormattedNumberDesign('d1.formattedNumber', properties, { classes }).render()
  }
})

/** Test wrapper around MaskDesign preserving Mask defaults, emits and expose contract */
export const TestMask = defineComponent({
  name: 'TestMask',
  inheritAttrs: false,
  props: [
    'name',
    'value',
    'valueDefault',
    'currency',
    'currencyHide',
    'fullOnly',
    'mask',
    'special',
    'match',
    'groupSave',
    'pattern',
    'check',
    'fraction',
    'type',
    'view',
    'outlineNone',
    'inputAttrs',
    'language',
    'visible',
    'visiblePartly',
    'align',
    'dir'
  ],
  emits: [
    'focus',
    'blur',
    'keydown',
    'keyup',
    'beforeinput',
    'input',
    'inputLite',
    'change',
    'changeLite',
    'paste',
    'reset'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsMask as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-mask': true,
        'd1-mask--visible': Boolean(merged.visible),
        'd1-mask--visiblePartly': Boolean(merged.visiblePartly),
        'd1-mask--align--center': merged.align === 'center'
      }
    }))

    const design = new MaskDesign('d1.mask', merged, {
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})

/** All declared prop names for TestQuantity */
const quantityPropNames = [
  'value',
  'modelValue',
  'min',
  'max',
  'step',
  'unit',
  'language',
  'removable',
  'alwaysOpen',
  'editable',
  'inputMode',
  'block',
  'labelHide',
  'disabled',
  'readonly',
  'prefix',
  'suffix',
  'iconAdd',
  'iconDecrement',
  'iconDelete',
  'iconIncrement',
  'buttonAddAttrs',
  'buttonDecrementAttrs',
  'buttonIncrementAttrs',
  'inputAttrs',
  'maskAttrs',
  'formattedNumberAttrs',
  'ariaLabel',
  'textAddToCart',
  'textDecrement',
  'textDelete',
  'textIncrement',
  'textQuantity',
  'isSkeleton'
] as const

/** Test wrapper around QuantityDesign mirroring a UI library component */
export const TestQuantity = defineComponent({
  name: 'TestQuantity',
  inheritAttrs: false,
  props: [...quantityPropNames],
  emits: [
    'update:value',
    'update:modelValue',
    'change',
    'add',
    'increment',
    'decrement',
    'remove'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsQuantity as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-quantity': true,
        'd1-quantity--disabled': Boolean(merged.disabled),
        'd1-quantity--readonly': Boolean(merged.readonly),
        'd1-quantity--alwaysOpen': Boolean(merged.alwaysOpen),
        'd1-quantity--editable': Boolean(merged.editable),
        'd1-quantity--block': Boolean(merged.block)
      }
    }))

    const design = new QuantityDesign('d1.quantity', merged, {
      components: {
        button: MockButton,
        formattedNumber: TestFormattedNumber,
        mask: TestMask
      },
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})

/** Test wrapper around QuantityDesign without Mask to verify native input fallback */
export const TestQuantityNativeInput = defineComponent({
  name: 'TestQuantityNativeInput',
  inheritAttrs: false,
  props: [...quantityPropNames],
  emits: [
    'update:value',
    'update:modelValue',
    'change',
    'add',
    'increment',
    'decrement',
    'remove'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsQuantity as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-quantity': true,
        'd1-quantity--editable': Boolean(merged.editable)
      }
    }))

    const design = new QuantityDesign('d1.quantity', merged, {
      components: {
        button: MockButton,
        formattedNumber: TestFormattedNumber
      },
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})
