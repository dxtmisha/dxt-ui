import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CardMediaDesign } from '../../CardMedia/CardMediaDesign'
import { FormattedNumberDesign } from '../../FormattedNumber/FormattedNumberDesign'
import { PriceDesign } from '../../Price/PriceDesign'
import { RatingDesign } from '../../Rating/RatingDesign'
import { defaultsRating } from '../../Rating/props'
import { ProductCardDesign } from '../ProductCardDesign'
import { defaultsProductCard } from '../props'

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

export const MockImage = defineComponent({
  props: ['value'],
  setup: props => () => h('img', { src: props.value })
})

export const MockIcon = defineComponent({
  props: ['icon'],
  setup: props => () => h('i', props.icon)
})

export const MockBadge = defineComponent({
  props: ['label', 'overlap'],
  setup: props => () => h('b', { 'data-overlap': props.overlap }, props.label)
})

export const MockActions = defineComponent({
  props: ['list'],
  emits: ['click'],
  setup: (props, { emit }) => () => h('div', (props.list as { label: string, isSkeleton?: boolean }[] | undefined)?.map(item => h(
    'button',
    {
      'data-skeleton': item.isSkeleton ? 'true' : undefined,
      'onClick': (event: MouseEvent) => emit('click', event, { type: 'click', value: item.label })
    },
    item.label
  )))
})

export const MockCarousel = defineComponent({
  props: ['autoplay', 'loop', 'pauseOnHover'],
  setup: props => () => h('div', { 'data-carousel': String(props.autoplay ?? ''), 'data-loop': String(props.loop ?? '') })
})

export const TestFormattedNumber = toComponent(
  FormattedNumberDesign,
  'formattedNumber',
  ['value', 'currency', 'language']
)

export const TestPrice = toComponent(
  PriceDesign,
  'price',
  ['value', 'valueOld', 'currency', 'language', 'prefix', 'suffix', 'discountHide', 'isSkeleton', 'schema'],
  { formattedNumber: TestFormattedNumber }
)

export const TestRating = toComponent(
  RatingDesign,
  'rating',
  ['value', 'max', 'count', 'valueHide', 'isSkeleton', 'schema'],
  { icon: MockIcon },
  defaultsRating
)

export const TestCardMedia = toComponent(
  CardMediaDesign,
  'cardMedia',
  ['image', 'carouselAttrs', 'badges', 'badgesDirection', 'actionsList', 'actionsInert', 'autoplayOnHover', 'isSkeleton'],
  { image: MockImage, carousel: MockCarousel, badge: MockBadge, actions: MockActions }
)

export const TestProductCard = toComponent(
  ProductCardDesign,
  'productCard',
  [
    'label',
    'brand',
    'stock',
    'brandHide',
    'ratingHide',
    'stockHide',
    'ratingAttrs',
    'description',
    'href',
    'image',
    'autoplayOnHover',
    'carouselAttrs',
    'stretched',
    'badges',
    'badgesDirection',
    'mediaActionsList',
    'price',
    'priceOld',
    'currency',
    'priceAttrs',
    'rating',
    'ratingCount',
    'actionsList',
    'unavailable',
    'schema',
    'isSkeleton'
  ],
  {
    cardMedia: TestCardMedia,
    price: TestPrice,
    rating: TestRating,
    actions: MockActions
  },
  defaultsProductCard
)
