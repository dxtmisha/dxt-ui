import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CellDesign } from '../../Cell/CellDesign'
import { defaultsCell } from '../../Cell/props'
import { PriceDesign } from '../../Price/PriceDesign'
import { QuantityDesign } from '../../Quantity/QuantityDesign'
import { defaultsQuantity } from '../../Quantity/props'
import { CartItemDesign } from '../CartItemDesign'
import { defaultsCartItem } from '../props'

/** Mock Button preserving icon, ariaLabel, ariaPressed, selected, disabled, isSkeleton and click */
export const MockButton = defineComponent({
  name: 'MockButton',
  props: {
    label: [String, Number],
    icon: [String, Object],
    ariaLabel: String,
    disabled: Boolean,
    selected: Boolean,
    isSkeleton: Boolean
  },
  emits: ['click'],
  setup(props, { attrs, emit }) {
    return () => h(
      'button',
      {
        'type': 'button',
        'disabled': props.disabled,
        'aria-label': props.ariaLabel,
        'aria-pressed': attrs['aria-pressed'],
        'data-icon': typeof props.icon === 'string' ? props.icon : undefined,
        'data-selected': props.selected ? 'true' : undefined,
        'data-skeleton': props.isSkeleton ? 'true' : undefined,
        'onClick': (event: MouseEvent) => emit('click', event)
      },
      props.label !== undefined ? String(props.label) : ''
    )
  }
})

/** Mock Checkbox preserving modelValue, disabled, readonly, inputAttrs and update:modelValue */
export const MockCheckbox = defineComponent({
  name: 'MockCheckbox',
  props: {
    modelValue: Boolean,
    block: Boolean,
    disabled: Boolean,
    readonly: Boolean,
    isSkeleton: Boolean,
    inputAttrs: Object
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () => h('input', {
      'type': 'checkbox',
      'checked': props.modelValue,
      'disabled': props.disabled,
      'readonly': props.readonly,
      'data-skeleton': props.isSkeleton ? 'true' : undefined,
      ...(props.inputAttrs ?? {}),
      'onChange': (event: Event) => {
        const target = event.target as HTMLInputElement
        emit('update:modelValue', target.checked)
      }
    })
  }
})

/** Mock Image preserving value, alt and size */
export const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: [String, Object],
    alt: String,
    size: String
  },
  setup(props) {
    return () => h('img', {
      'src': typeof props.value === 'string' ? props.value : '',
      'alt': props.alt ?? '',
      'data-size': props.size
    })
  }
})

/** Test wrapper around CellDesign exercising the new #leading slot */
export const TestCell = defineComponent({
  name: 'TestCell',
  inheritAttrs: false,
  props: [
    'label',
    'description',
    'caption',
    'divider',
    'iconTop',
    'selected',
    'disabled',
    'readonly',
    'isSkeleton'
  ],
  setup(properties) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsCell as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-cell': true,
        'd1-cell--selected': Boolean(merged.selected),
        'd1-cell--disabled': Boolean(merged.disabled),
        'd1-cell--readonly': Boolean(merged.readonly),
        'd1-cell--iconTop': Boolean(merged.iconTop)
      }
    }))

    return new CellDesign('d1.cell', merged, { classes }).render()
  }
})

/** Test wrapper around PriceDesign */
export const TestPrice = defineComponent({
  name: 'TestPrice',
  inheritAttrs: false,
  props: ['value', 'valueOld', 'currency', 'language', 'isSkeleton'],
  setup(properties) {
    const classes = computed<ConstrClasses>(() => ({ main: { 'd1-price': true } }))

    return new PriceDesign('d1.price', properties, { classes }).render()
  }
})

/** Test wrapper around QuantityDesign */
export const TestQuantity = defineComponent({
  name: 'TestQuantity',
  inheritAttrs: false,
  props: [
    'value',
    'modelValue',
    'min',
    'max',
    'step',
    'alwaysOpen',
    'removable',
    'editable',
    'disabled',
    'readonly',
    'language',
    'isSkeleton'
  ],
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
        'd1-quantity--alwaysOpen': Boolean(merged.alwaysOpen),
        'd1-quantity--disabled': Boolean(merged.disabled),
        'd1-quantity--readonly': Boolean(merged.readonly)
      }
    }))

    const design = new QuantityDesign('d1.quantity', merged, {
      components: {
        button: MockButton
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

/** All declared prop names for TestCartItem */
const cartItemPropNames = [
  'value',
  'detail',
  'label',
  'description',
  'meta',
  'status',
  'unit',
  'language',
  'image',
  'imageAttrs',
  'price',
  'priceOld',
  'currency',
  'priceAttrs',
  'quantity',
  'quantityAttrs',
  'selectable',
  'selected',
  'removable',
  'favoriteShow',
  'favorite',
  'divider',
  'compact',
  'unavailable',
  'disabled',
  'readonly',
  'href',
  'to',
  'target',
  'iconDelete',
  'iconFavorite',
  'iconFavoriteActive',
  'tag',
  'cellAttrs',
  'checkboxAttrs',
  'buttonFavoriteAttrs',
  'buttonRemoveAttrs',
  'ariaLabel',
  'textDelete',
  'textFavorite',
  'textQuantity',
  'textSelectItem',
  'textUnavailable',
  'isSkeleton'
] as const

/** Test wrapper around CartItemDesign using real CellDesign (#leading), PriceDesign and QuantityDesign */
export const TestCartItem = defineComponent({
  name: 'TestCartItem',
  inheritAttrs: false,
  props: [...cartItemPropNames],
  emits: [
    'click',
    'clickLite',
    'update:quantity',
    'update:selected',
    'update:favorite',
    'quantityChange',
    'select',
    'favorite',
    'remove'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsCartItem as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-cartItem': true,
        'd1-cartItem--compact': Boolean(merged.compact),
        'd1-cartItem--disabled': Boolean(merged.disabled),
        'd1-cartItem--readonly': Boolean(merged.readonly),
        'd1-cartItem--selected': Boolean(merged.selected),
        'd1-cartItem--unavailable': Boolean(merged.unavailable)
      }
    }))

    const design = new CartItemDesign('d1.cartItem', merged, {
      components: {
        button: MockButton,
        cell: TestCell,
        checkbox: MockCheckbox,
        image: MockImage,
        price: TestPrice,
        quantity: TestQuantity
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
