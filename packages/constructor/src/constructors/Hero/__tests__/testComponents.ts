import { computed, defineComponent, h, type PropType } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { HeroDesign } from '../HeroDesign'
import { defaultsHero, type HeroProps } from '../props'
import type { HeroClasses, HeroComponents, HeroExpose } from '../types'

/** Mock Actions keeping the lists, alignment and click events / Мок Actions, сохраняющий списки, выравнивание и события клика */
export const MockActions = defineComponent({
  name: 'MockActions',
  props: {
    align: String,
    wrap: Boolean,
    list: Array as PropType<Record<string, unknown>[]>,
    listSecondary: Array as PropType<Record<string, unknown>[]>,
    buttonAttrs: Object as PropType<Record<string, unknown>>,
    buttonSecondaryAttrs: Object as PropType<Record<string, unknown>>
  },
  emits: ['click', 'clickTo'],
  setup(props, { emit }) {
    const renderButton = (
      item: Record<string, unknown>,
      shared: Record<string, unknown> | undefined
    ) => h(
      'button',
      {
        'type': 'button',
        'data-skeleton': item.isSkeleton ?? shared?.isSkeleton ? 'true' : undefined,
        'onClick': (event: MouseEvent) => {
          const payload = { type: 'click', value: item.label, detail: undefined }

          emit('click', event, payload)

          if (item.to) {
            emit('clickTo', payload)
          }
        }
      },
      String(item.label)
    )

    return () => h(
      'div',
      {
        'class': 'd1-actions',
        'data-align': props.align,
        'data-wrap': String(props.wrap)
      },
      [
        ...(props.list ?? []).map(item => renderButton(item, props.buttonAttrs)),
        ...(props.listSecondary ?? []).map(item => renderButton(item, props.buttonSecondaryAttrs))
      ]
    )
  }
})

/** Mock Image keeping the value and the load event / Мок Image, сохраняющий значение и событие load */
export const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: String,
    tagImg: Boolean
  },
  emits: ['load'],
  setup(props, { emit }) {
    return () => h('span', {
      'class': 'd1-image',
      'data-value': props.value,
      'data-tag-img': String(props.tagImg),
      'onLoad': () => emit('load', { type: 'image', image: props.value })
    })
  }
})

/** Hero wrapper built on the design class / Обёртка Hero на классе дизайна */
export const TestHero = defineComponent({
  name: 'TestHero',
  inheritAttrs: false,
  props: {
    actionsAttrs: Object as PropType<HeroProps['actionsAttrs']>,
    actionsHide: Boolean,
    actionsList: Array as PropType<HeroProps['actionsList']>,
    actionsSecondary: Array as PropType<HeroProps['actionsSecondary']>,
    align: { type: String as PropType<HeroProps['align']>, default: defaultsHero.align },
    description: String,
    descriptionId: String,
    headline: String,
    image: String,
    imageAttrs: Object as PropType<HeroProps['imageAttrs']>,
    isSkeleton: Boolean,
    label: String,
    labelId: String,
    mediaPosition: { type: String as PropType<HeroProps['mediaPosition']>, default: defaultsHero.mediaPosition },
    tag: { type: String, default: defaultsHero.tag },
    tagHeader: { type: String, default: defaultsHero.tagHeader }
  },
  emits: ['actions', 'actionsLite', 'actionsTo', 'load'],
  setup(props, { emit, expose }) {
    const design = new HeroDesign<
      HeroComponents,
      HeroExpose,
      HeroClasses,
      HeroProps
    >('d1.hero', props, {
      components: {
        actions: MockActions,
        image: MockImage
      },
      classes: computed<ConstrClasses>(() => ({ main: { 'd1-hero': true } })),
      emits: (event: string, ...values: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...values)
      }
    })

    expose(design.expose())

    return design.render()
  }
})
