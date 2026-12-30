import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { DescriptionsDesign } from '../DescriptionsDesign'
import { defaultsDescriptions } from '../props'

/** Mock Icon preserving icon prop and forwarding ARIA and custom attributes */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object]
  },
  setup(props, { attrs }) {
    return () => h('span', {
      ...attrs,
      'data-icon': typeof props.icon === 'string' ? props.icon : String(props.icon ?? '')
    })
  }
})

/** All declared prop names for TestDescriptions */
const descriptionsPropNames = [
  'ariaLabel',
  'bordered',
  'colon',
  'columns',
  'compact',
  'description',
  'descriptionId',
  'dotted',
  'iconAttrs',
  'iconCopied',
  'iconCopy',
  'isSkeleton',
  'items',
  'label',
  'labelId',
  'layout',
  'schema',
  'striped',
  'textCopiedClipboard',
  'textCopy'
] as const

/** Test wrapper around DescriptionsDesign mirroring the D1Descriptions UI wrapper */
export const TestDescriptions = defineComponent({
  name: 'TestDescriptions',
  inheritAttrs: false,
  props: [...descriptionsPropNames],
  emits: ['copy'],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsDescriptions as Record<string, unknown>)[key]
    })
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-descriptions': true,
        [`d1-descriptions--layout--${String(merged.layout)}`]: merged.layout === 'horizontal' || merged.layout === 'vertical',
        'd1-descriptions--bordered': Boolean(merged.bordered),
        'd1-descriptions--dotted': Boolean(merged.dotted),
        'd1-descriptions--striped': Boolean(merged.striped),
        'd1-descriptions--compact': Boolean(merged.compact)
      }
    }))

    const design = new DescriptionsDesign('d1.descriptions', merged, {
      components: {
        icon: MockIcon
      },
      classes,
      emits: (event: string, ...payload: unknown[]) => {
        const dispatch = emit as (name: string, ...values: unknown[]) => void
        dispatch(event, ...payload)
      }
    })

    expose(design.expose())

    return design.render()
  }
})
