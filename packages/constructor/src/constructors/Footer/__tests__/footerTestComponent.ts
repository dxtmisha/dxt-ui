import { computed, defineComponent } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { FooterDesign } from '../FooterDesign'
import { defaultsFooter, type FooterProps } from '../props'
import type { FooterClasses, FooterComponents, FooterExpose } from '../types'

/** Footer wrapper built on the design class / Обёртка Footer на классе дизайна */
export const TestFooter = defineComponent({
  name: 'TestFooter',
  props: {
    area: { type: String, default: defaultsFooter.area },
    tag: { type: String, default: defaultsFooter.tag }
  },
  setup(props, { expose }) {
    const design = new FooterDesign<
      FooterComponents,
      FooterExpose,
      FooterClasses,
      FooterProps
    >('d1.footer', props, {
      classes: computed<ConstrClasses>(() => ({ main: { 'd1-footer': true } }))
    })

    expose(design.expose())

    return design.render()
  }
})
