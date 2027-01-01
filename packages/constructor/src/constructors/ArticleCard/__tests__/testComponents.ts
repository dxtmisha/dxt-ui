import { computed, createApp, defineComponent, h, nextTick } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ArticleCardDesign } from '../ArticleCardDesign'
import { defaultsArticleCard } from '../props'
import { ArticleContentDesign } from '../../ArticleContent/ArticleContentDesign'
import { defaultsArticleContent } from '../../ArticleContent/props'
import { ArticleMetaDesign } from '../../ArticleMeta/ArticleMetaDesign'
import { CardMediaDesign } from '../../CardMedia/CardMediaDesign'
import { FigureDesign } from '../../Figure/FigureDesign'
import { QuoteDesign } from '../../Quote/QuoteDesign'
import { ShareDesign } from '../../Share/ShareDesign'
import { defaultsShare } from '../../Share/props'
import { TableOfContentsDesign } from '../../TableOfContents/TableOfContentsDesign'
import { defaultsTableOfContents } from '../../TableOfContents/props'
import { TickerDesign } from '../../Ticker/TickerDesign'
import { defaultsTicker } from '../../Ticker/props'

/** Wraps a Design class into a component, the way a UI library does */
const toComponent = (
  Design: any,
  name: string,
  props: string[],
  components: Record<string, object> = {},
  defaults: Record<string, unknown> = {},
  emits: string[] = []
) => defineComponent({
  name: `D1-${name}`,
  emits,
  inheritAttrs: false,
  props,
  setup(properties, { emit }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] ?? defaults[key]
    })
    const classes = computed<ConstrClasses>(() => ({ main: { [`d1-${name}`]: true } }))

    return new Design(`d1.${name}`, merged, {
      components,
      classes,
      emits: (event: string, ...args: unknown[]) => emit(event, ...args)
    }).render()
  }
})

export const MockImage = defineComponent({
  props: ['value', 'alt'],
  setup: props => () => h('img', { src: props.value, alt: props.alt })
})

export const MockFormattedDate = defineComponent({
  props: ['value'],
  setup: props => () => h('span', String(props.value))
})

export const MockButton = defineComponent({
  props: ['icon', 'label', 'tag', 'href'],
  setup: props => () => h(props.tag ?? 'button', { href: props.href }, props.label ?? props.icon)
})

export const TestCardMedia = toComponent(
  CardMediaDesign,
  'cardMedia',
  ['image', 'imageAttrs', 'isSkeleton'],
  { image: MockImage }
)

export const TestArticleMeta = toComponent(
  ArticleMetaDesign,
  'articleMeta',
  ['author', 'authorHref', 'image', 'date', 'readingTime', 'views', 'language', 'isSkeleton'],
  { formattedDate: MockFormattedDate, image: MockImage }
)

export const TestArticleCard = toComponent(
  ArticleCardDesign,
  'articleCard',
  ['label', 'rubric', 'description', 'image', 'href', 'author', 'date', 'readingTime', 'views', 'schema', 'isSkeleton'],
  { articleMeta: TestArticleMeta, cardMedia: TestCardMedia },
  defaultsArticleCard
)

export const TestArticleContent = toComponent(
  ArticleContentDesign,
  'articleContent',
  ['html', 'sanitizeHtml', 'sanitizer', 'tag', 'isSkeleton'],
  {},
  defaultsArticleContent
)

export const TestFigure = toComponent(
  FigureDesign,
  'figure',
  ['image', 'caption', 'source', 'sourceHref', 'isSkeleton'],
  { image: MockImage }
)

export const TestQuote = toComponent(
  QuoteDesign,
  'quote',
  ['text', 'author', 'role', 'cite', 'image', 'isSkeleton'],
  { image: MockImage }
)

export const TestShare = toComponent(
  ShareDesign,
  'share',
  ['url', 'title', 'networks', 'nativeHide', 'copyHide', 'isSkeleton'],
  { button: MockButton },
  defaultsShare,
  ['share', 'copy']
)

export const TestTableOfContents = toComponent(
  TableOfContentsDesign,
  'tableOfContents',
  ['list', 'selected', 'label', 'offset', 'observeHide', 'isSkeleton'],
  {},
  defaultsTableOfContents,
  ['update:selected', 'click']
)

export const TestTicker = toComponent(
  TickerDesign,
  'ticker',
  ['list', 'label', 'duration', 'paused', 'controlHide', 'isSkeleton'],
  { button: MockButton },
  defaultsTicker,
  ['click', 'update:paused']
)

/** Mounts a component into the document and returns the root element */
export const mount = async (component: object, props: Record<string, unknown> = {}) => {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const app = createApp({ render: () => h(component, props) })

  app.mount(container)
  await nextTick()

  return {
    element: container.firstElementChild as HTMLElement,
    unmount: () => {
      app.unmount()
      container.remove()
    }
  }
}
