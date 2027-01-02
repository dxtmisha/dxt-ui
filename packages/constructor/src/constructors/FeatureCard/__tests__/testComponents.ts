import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FeatureCardDesign } from '../FeatureCardDesign'
import { defaultsFeatureCard } from '../props'

export const MockIcon = defineComponent({
  props: ['icon'],
  setup: props => () => h('i', props.icon)
})

export const MockImage = defineComponent({
  props: ['value'],
  setup: props => () => h('img', { src: props.value })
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

export const TestFeatureCard = defineComponent({
  name: 'featureCard',
  inheritAttrs: false,
  props: ['label', 'description', 'icon', 'image', 'href', 'actionsList', 'tag', 'tagHeader', 'isSkeleton'],
  setup(properties, { emit }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] ?? (defaultsFeatureCard as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({ main: { 'd1-featureCard': true } }))

    return new FeatureCardDesign('d1.featureCard', merged as any, {
      components: { icon: MockIcon, image: MockImage, actions: MockActions },
      classes,
      emits: (event: string, ...args: unknown[]) => emit(event, ...args)
    }).render()
  }
})
