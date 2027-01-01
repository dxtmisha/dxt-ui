import { computed, defineComponent, type PropType } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { TestSocialItem } from '../../SocialItem/__tests__/socialTestComponents'
import { SocialListDesign } from '../SocialListDesign'
import { defaultsSocialList, type SocialListProps } from '../props'
import type { SocialListClasses, SocialListComponents, SocialListExpose } from '../types'

/** SocialList wrapper built on the design class / Обёртка SocialList на классе дизайна */
export const TestSocialList = defineComponent({
  name: 'TestSocialList',
  props: {
    list: Array as PropType<SocialListProps['list']>,
    ariaLabel: String,
    role: { type: String as PropType<SocialListProps['role']>, default: defaultsSocialList.role }
  },
  setup(props, { expose }) {
    const design = new SocialListDesign<
      SocialListComponents,
      SocialListExpose,
      SocialListClasses,
      SocialListProps
    >('d1.socialList', props as SocialListProps, {
      classes: computed<ConstrClasses>(() => ({ main: { 'd1-socialList': true } })),
      components: { socialItem: TestSocialItem }
    })

    expose(design.expose())

    return design.render()
  }
})
