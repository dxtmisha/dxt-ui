import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SelectionCardDesign } from '../SelectionCardDesign'
import { defaultsSelectionCard } from '../props'

/** Mock Icon preserving icon, active, turn, hide, asPalette and dir props */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    active: Boolean,
    turn: Boolean,
    hide: Boolean,
    asPalette: Boolean,
    dir: Boolean
  },
  setup(props) {
    return () => h('span', {
      'data-mock': 'icon',
      'data-icon': typeof props.icon === 'string' ? props.icon : 'object',
      'data-active': props.active ? 'true' : 'false',
      'data-turn': props.turn ? 'true' : undefined,
      'data-hide': props.hide ? 'true' : undefined,
      'data-palette': props.asPalette ? 'true' : undefined,
      'data-dir': props.dir ? 'true' : undefined
    })
  }
})

/** Mock Image preserving value prop */
export const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: [String, Object]
  },
  emits: ['load'],
  setup(props) {
    return () => h('img', {
      'data-mock': 'image',
      'src': typeof props.value === 'string' ? props.value : '',
      'alt': ''
    })
  }
})

/** Mock Badge preserving label, dot, overlap, size, palette and isSkeleton props */
export const MockBadge = defineComponent({
  name: 'MockBadge',
  props: {
    label: [String, Number],
    dot: Boolean,
    overlap: String,
    size: String,
    palette: String,
    isSkeleton: Boolean
  },
  setup(props) {
    return () => h(
      'span',
      {
        'data-mock': 'badge',
        'data-dot': props.dot ? 'true' : undefined,
        'data-overlap': props.overlap,
        'data-size': props.size,
        'data-palette': props.palette,
        'data-skeleton': props.isSkeleton ? 'true' : undefined
      },
      props.label !== undefined ? String(props.label) : ''
    )
  }
})

/** Prop definitions mirroring D1SelectionCard (including Vue Boolean default guards) */
const selectionCardPropsDefinition = {
  ariaLabel: String,
  badge: [String, Number, Object],
  badgeAttrs: Object,
  block: Boolean,
  caption: String,
  compact: Boolean,
  description: [String, Number],
  descriptionId: String,
  disabled: Boolean,
  horizontal: Boolean,
  icon: [String, Object],
  iconAttrs: Object,
  iconDir: Boolean,
  iconHide: Boolean,
  iconPalette: Boolean,
  iconTurn: Boolean,
  image: [String, Object],
  imageAttrs: Object,
  indicatorHide: Boolean,
  indicatorPosition: String,
  invalid: Boolean,
  isSkeleton: { type: Boolean, default: undefined },
  label: [String, Number],
  labelId: String,
  meta: String,
  modelSelected: [String, Number, Array],
  modelValue: { type: Boolean, default: undefined },
  multiple: Boolean,
  name: String,
  readonly: Boolean,
  selected: [String, Number, Array],
  value: { type: Boolean, default: undefined },
  valueVariant: [String, Number]
}

/** Emits list for SelectionCard test wrappers */
const selectionCardEmits = [
  'update:value',
  'update:modelValue',
  'update:selected',
  'update:modelSelected',
  'change'
]

/** Builds reactive token classes matching D1SelectionCard */
const createSelectionCardClasses = (merged: Record<string, unknown>) => computed<ConstrClasses>(() => ({
  main: {
    'd1-selectionCard': true,
    [`d1-selectionCard--indicatorPosition--${String(merged.indicatorPosition)}`]:
      merged.indicatorPosition === 'start' || merged.indicatorPosition === 'end',
    'd1-selectionCard--horizontal': Boolean(merged.horizontal),
    'd1-selectionCard--compact': Boolean(merged.compact),
    'd1-selectionCard--block': Boolean(merged.block),
    'd1-selectionCard--disabled': Boolean(merged.disabled),
    'd1-selectionCard--readonly': Boolean(merged.readonly),
    'd1-selectionCard--invalid': Boolean(merged.invalid)
  }
}))

/** Merges explicit properties with constructor defaults */
const createMergedProps = (properties: Record<string, unknown>): Record<string, unknown> => new Proxy(properties, {
  get: (target, key: string) => target[key] !== undefined
    ? target[key]
    : (defaultsSelectionCard as Record<string, unknown>)[key]
})

/** Test wrapper around SelectionCardDesign mirroring D1SelectionCard */
export const TestSelectionCard = defineComponent({
  name: 'TestSelectionCard',
  inheritAttrs: false,
  props: selectionCardPropsDefinition,
  emits: selectionCardEmits,
  setup(properties, { emit, expose }) {
    const merged = createMergedProps(properties as Record<string, unknown>)
    const classes = createSelectionCardClasses(merged)

    const design = new SelectionCardDesign('d1.selectionCard', merged, {
      components: {
        icon: MockIcon,
        image: MockImage,
        badge: MockBadge
      },
      compMod: {
        badge: {
          overlap: 'static',
          size: 'sm'
        }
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

/** Test wrapper around SelectionCardDesign without Badge to verify fallback span rendering */
export const TestSelectionCardWithoutBadge = defineComponent({
  name: 'TestSelectionCardWithoutBadge',
  inheritAttrs: false,
  props: selectionCardPropsDefinition,
  emits: selectionCardEmits,
  setup(properties, { emit, expose }) {
    const merged = createMergedProps(properties as Record<string, unknown>)
    const classes = createSelectionCardClasses(merged)

    const design = new SelectionCardDesign('d1.selectionCard', merged, {
      components: {
        icon: MockIcon,
        image: MockImage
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
