import { createApp, defineComponent, h, reactive } from 'vue'
import { vi } from 'vitest'

import { WidgetDesign } from '../../Widget/WidgetDesign'
import { defaultsWidget } from '../../Widget/props'
import { WidgetGridDesign } from '../WidgetGridDesign'
import { defaultsWidgetGrid, type WidgetGridProps } from '../props'
import type { WidgetGridExpose } from '../types'
import type { WidgetGridItem, WidgetGridSlotData } from '../basicTypes'

/** Widget component as a UI library builds it / Компонент виджета, как его собирает UI-библиотека */
export const TestWidget = defineComponent({
  inheritAttrs: false,
  props: [
    'value',
    'x',
    'y',
    'width',
    'height',
    'adaptive',
    'editing',
    'resizable',
    'contentInert',
    'contentActive',
    'textWidgetResize',
    'handleDescribedby',
    'tag'
  ],
  setup(props) {
    const design = new WidgetDesign('test.widget', new Proxy(props, {
      get: (target, name) => (target as Record<string | symbol, unknown>)[name]
        ?? (defaultsWidget as Record<string | symbol, unknown>)[name]
    }))

    return design.render()
  }
})

/**
 * Mounts the widget grid with the parent loop of v-model:list.
 *
 * Монтирует сетку виджетов с родительским циклом v-model:list.
 * @param initial properties of the grid / свойства сетки
 * @returns handles of the mounted grid / элементы управления смонтированной сеткой
 */
export const mount = (initial: WidgetGridProps = {}) => {
  const host = document.body.appendChild(document.createElement('div'))
  const props = reactive({ ...defaultsWidgetGrid, ...initial } as WidgetGridProps)
  const onChange = vi.fn()
  let expose!: WidgetGridExpose

  const Root = defineComponent({
    setup() {
      const design = new WidgetGridDesign('test.widgetGrid', props, {
        components: { widget: TestWidget },
        emits: (name: string, value: unknown) => {
          if (name === 'update:list') {
            props.list = value as WidgetGridItem[]
          }

          if (name === 'change') {
            onChange(value)
          }
        }
      })

      expose = design.expose() as WidgetGridExpose

      return design.render()
    }
  })

  const app = createApp(() => h(Root, null, {
    item: ({ item, index, editable }: WidgetGridSlotData) => h('p', `${index}:${item.value}:${editable}`),
    default: () => h('p', 'static content')
  }))

  app.mount(host)

  const root = host.firstElementChild as HTMLDivElement
  const body = root.querySelector<HTMLDivElement>(':scope > .test-widgetGrid__body')!
  const widgets = () => Array.from(body.querySelectorAll<HTMLElement>(':scope > [data-value]'))

  return {
    app,
    props,
    onChange,
    expose,
    root,
    body,
    widgets,
    order: () => widgets().map(item => item.dataset.value),
    find: (value: string) => body.querySelector<HTMLElement>(`:scope > [data-value="${value}"]`)!
  }
}
