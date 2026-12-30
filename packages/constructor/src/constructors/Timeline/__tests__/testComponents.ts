import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { TimelineDesign } from '../TimelineDesign'
import { defaultsTimeline } from '../props'

/** Mock Icon preserving icon value, modifiers, and forwarded attributes */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  inheritAttrs: false,
  props: {
    icon: [String, Object],
    turn: Boolean,
    size: String,
    disabled: Boolean
  },
  setup(props, { attrs }) {
    return () => h('span', {
      ...attrs,
      'class': ['mock-icon', attrs.class],
      'data-icon': typeof props.icon === 'string' ? props.icon : JSON.stringify(props.icon),
      'data-turn': props.turn ? 'true' : undefined,
      'data-size': props.size,
      'data-disabled': props.disabled ? 'true' : undefined
    })
  }
})

/** All declared prop names for TestTimeline */
const timelinePropNames = [
  'items',
  'reverse',
  'pending',
  'iconAttrs',
  'ariaLabel',
  'isSkeleton',
  'direction',
  'align',
  'compact'
] as const

/** Test wrapper around TimelineDesign mirroring a UI library component */
export const TestTimeline = defineComponent({
  name: 'TestTimeline',
  inheritAttrs: false,
  props: [...timelinePropNames],
  setup(properties, { expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsTimeline as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-timeline': true,
        [`d1-timeline--direction--${String(merged.direction)}`]: Boolean(merged.direction),
        [`d1-timeline--align--${String(merged.align)}`]: Boolean(merged.align),
        'd1-timeline--compact': Boolean(merged.compact)
      }
    }))

    const design = new TimelineDesign('d1.timeline', merged, {
      components: {
        icon: MockIcon
      },
      classes
    })

    expose(design.expose())

    return design.render()
  }
})
