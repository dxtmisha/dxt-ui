import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { defaultsMotionAxis, MotionAxisDesign, type MotionAxisProps } from '../../MotionAxis'
import { MotionFadeDesign, type MotionFadeProps } from '../../MotionFade'
import { defaultsNavigationList, NavigationListDesign, type NavigationListProps } from '../../NavigationList'
import { defaultsNavigationRail, NavigationRailDesign, type NavigationRailProps } from '../../NavigationRail'

const MockItem = defineComponent({
  name: 'MockItem',
  inheritAttrs: false,
  props: {
    label: { type: [String, Number], default: undefined },
    value: { type: [String, Number], default: undefined }
  },
  setup(props, { attrs }) {
    return () => h('a', {
      'class': 'mock-item',
      'aria-label': attrs['aria-label'],
      'title': attrs.title,
      'data-short': attrs.labelShort,
      'onClick': (event: MouseEvent) => (attrs.onClick as ((...values: unknown[]) => void) | undefined)?.(
        event,
        { value: props.value }
      )
    }, String(props.label))
  }
})

const classes = (name: string) => ({
  classes: computed<ConstrClasses>(() => ({ main: { [name]: true } }))
})

const listProps = {
  list: { type: [Array, Object], default: undefined },
  selected: { type: [String, Number], default: undefined },
  disabled: { type: Boolean, default: false },
  keyLabel: { type: String, default: 'label' },
  keyValue: { type: String, default: 'value' }
}

export const RealNavigationList = defineComponent({
  name: 'RealNavigationList',
  inheritAttrs: false,
  props: listProps,
  emits: ['click', 'clickLite', 'clickTo', 'close'],
  setup(props, context) {
    const design = new NavigationListDesign(
      'd1.navigationList',
      { ...defaultsNavigationList, ...context.attrs, ...toGetters(props) } as NavigationListProps,
      {
        ...classes('d1-navigationList'),
        emits: context.emit as never,
        components: { listItem: MockItem }
      }
    )

    return design.render()
  }
})

export const RealNavigationRail = defineComponent({
  name: 'RealNavigationRail',
  inheritAttrs: false,
  props: listProps,
  emits: ['click', 'clickLite', 'clickTo', 'close'],
  setup(props, context) {
    const design = new NavigationRailDesign(
      'd1.navigationRail',
      { ...defaultsNavigationRail, ...context.attrs, ...toGetters(props) } as NavigationRailProps,
      {
        ...classes('d1-navigationRail'),
        emits: context.emit as never,
        components: { navigationRailItem: MockItem }
      }
    )

    return design.render()
  }
})

export const RealMotionAxis = defineComponent({
  name: 'RealMotionAxis',
  inheritAttrs: false,
  props: {
    selected: { type: String, default: undefined },
    axis: { type: String, default: defaultsMotionAxis.axis },
    direction: { type: String, default: defaultsMotionAxis.direction }
  },
  setup(props) {
    const design = new MotionAxisDesign(
      'd1.motionAxis',
      props as Readonly<MotionAxisProps>,
      classes('d1-motionAxis')
    )

    return design.render()
  }
})

export const RealMotionFade = defineComponent({
  name: 'RealMotionFade',
  inheritAttrs: false,
  props: {
    selected: { type: String, default: undefined }
  },
  emits: ['update:selected', 'update:modelSelected', 'start', 'end'],
  setup(props, { emit }) {
    const design = new MotionFadeDesign(
      'd1.motionFade',
      props as Readonly<MotionFadeProps>,
      {
        ...classes('d1-motionFade'),
        emits: emit as never
      }
    )

    return design.render()
  }
})

/** Keeps the component props reactive inside a merged object / Сохраняет реактивность свойств в объединённом объекте */
function toGetters<T extends object>(props: T): T {
  const result = {} as T

  Object.keys(props).forEach((key) => {
    Object.defineProperty(result, key, {
      enumerable: true,
      get: () => (props as Record<string, unknown>)[key]
    })
  })

  return result
}

export const components = {
  motionAxis: RealMotionAxis,
  motionFade: RealMotionFade,
  navigationList: RealNavigationList,
  navigationRail: RealNavigationRail
}
