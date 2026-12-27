import { computed, createApp, defineComponent, h, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SnippetDesign } from '../SnippetDesign'
import { defaultsSnippet, type SnippetProps } from '../props'
import type { SnippetClasses, SnippetComponents, SnippetExpose } from '../types'

/** Active DOM and app cleanup callbacks / Колбэки очистки DOM и приложений */
export const cleanups: Array<() => void> = []

/** Mock button component / Заглушка компонента кнопки */
export const MockButton = defineComponent({
  name: 'MockButton',
  props: {
    icon: { type: String, default: undefined },
    type: { type: String, default: undefined },
    isSkeleton: { type: Boolean, default: false }
  },
  setup(props) {
    return () => h('button', {
      'type': props.type,
      'data-icon': props.icon,
      'data-skeleton': String(props.isSkeleton)
    })
  }
})

/**
 * Mounts the assembled Snippet design with a mock button.
 *
 * Монтирует собранный дизайн Snippet с заглушкой кнопки.
 */
export function mountSnippet(
  initialProps: SnippetProps = {},
  slots: Record<string, (...values: any[]) => any> = {},
  attrs: Record<string, unknown> = {}
) {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const props = reactive<SnippetProps>({ ...defaultsSnippet, ...initialProps })
  let exposed!: SnippetExpose

  const SnippetComponent = defineComponent({
    name: 'TestSnippet',
    inheritAttrs: false,
    emits: ['copy'],
    setup(_, { emit, expose }) {
      const design = new SnippetDesign<SnippetComponents, SnippetExpose, SnippetClasses, SnippetProps>(
        'd1.snippet',
        props,
        {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-snippet': true } })),
          components: { button: MockButton },
          emits: emit
        }
      )

      exposed = design.expose()
      expose(exposed)

      return design.render()
    }
  })

  const app = createApp(defineComponent({
    setup: () => () => h(SnippetComponent, attrs, slots)
  }))
  app.mount(container)

  const unmount = () => {
    app.unmount()
    container.remove()
  }
  cleanups.push(unmount)

  return {
    container,
    props,
    exposed,
    root: () => container.querySelector('.d1-snippet') as HTMLElement,
    content: () => container.querySelector('.d1-snippet__content') as HTMLElement,
    button: () => container.querySelector('button') as HTMLButtonElement | null,
    status: () => container.querySelector('[role="status"]') as HTMLElement
  }
}
