import { computed, defineComponent, h, type PropType } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SocialItemDesign } from '../SocialItemDesign'
import { defaultsSocialItem, type SocialItemProps } from '../props'
import type { SocialItemClasses, SocialItemComponents, SocialItemExpose } from '../types'

/** Icon stub / Заглушка иконки */
export const TestIcon = defineComponent({
  name: 'TestIcon',
  props: { icon: String, isSkeleton: Boolean },
  setup(props) {
    return () => h('i', props.icon)
  }
})

/** SocialItem wrapper built on the design class / Обёртка SocialItem на классе дизайна */
export const TestSocialItem = defineComponent({
  name: 'TestSocialItem',
  props: {
    type: String as PropType<SocialItemProps['type']>,
    value: String,
    href: String,
    target: { type: String, default: defaultsSocialItem.target },
    label: String,
    icon: String,
    isSkeleton: Boolean
  },
  setup(props, { expose }) {
    const design = new SocialItemDesign<
      SocialItemComponents,
      SocialItemExpose,
      SocialItemClasses,
      SocialItemProps
    >('d1.socialItem', props as SocialItemProps, {
      classes: computed<ConstrClasses>(() => ({ main: { 'd1-socialItem': true } })),
      components: { icon: TestIcon }
    })

    expose(design.expose())

    return design.render()
  }
})
