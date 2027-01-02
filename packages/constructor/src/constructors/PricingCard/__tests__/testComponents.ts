import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FormattedNumberDesign } from '../../FormattedNumber/FormattedNumberDesign'
import { PriceDesign } from '../../Price/PriceDesign'
import { PricingCardDesign } from '../PricingCardDesign'
import { defaultsPricingCard } from '../props'

export const MockIcon = defineComponent({
  props: ['icon'],
  setup: props => () => h('i', props.icon)
})

export const MockBadge = defineComponent({
  props: ['label'],
  setup: props => () => h('b', props.label)
})

export const MockActions = defineComponent({
  props: ['list'],
  emits: ['click'],
  setup: (props, { emit }) => () => h('div', (props.list as { label: string }[] | undefined)?.map(item => h(
    'button',
    { onClick: (event: MouseEvent) => emit('click', event, { type: 'click', value: item.label }) },
    item.label
  )))
})

/** Wraps a Design class into a component, the way a UI library does */
const toComponent = (
  Design: any,
  name: string,
  props: string[],
  components: Record<string, object> = {},
  defaults: Record<string, unknown> = {}
) => defineComponent({
  name,
  inheritAttrs: false,
  props,
  setup(properties, { emit }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] ?? defaults[key]
    })
    const classes = computed<ConstrClasses>(() => ({ main: { [`d1-${name}`]: true } }))

    return new Design(`d1.${name}`, merged, {
      components,
      classes,
      emits: (event: string, ...args: unknown[]) => emit(event, ...args)
    }).render()
  }
})

export const TestFormattedNumber = toComponent(
  FormattedNumberDesign,
  'formattedNumber',
  ['value', 'currency', 'language']
)

export const TestPrice = toComponent(
  PriceDesign,
  'price',
  ['value', 'valueOld', 'currency', 'language', 'suffix', 'isSkeleton'],
  { formattedNumber: TestFormattedNumber }
)

export const TestPricingCard = toComponent(
  PricingCardDesign,
  'pricingCard',
  ['label', 'description', 'price', 'priceOld', 'currency', 'period', 'features', 'badge', 'actionsList', 'tag', 'isSkeleton'],
  { actions: MockActions, badge: MockBadge, icon: MockIcon, price: TestPrice },
  defaultsPricingCard
)
