// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { AreaDesign } from '../../Area/AreaDesign'
import type { AreaPropsBasic } from '../../Area/props'
import type { AreaClasses, AreaComponents, AreaExpose } from '../../Area/types'
import { HeaderDesign } from '../../Header/HeaderDesign'
import { defaultsHeader, type HeaderProps, type HeaderPropsBasic } from '../../Header/props'
import type { HeaderClasses, HeaderComponents, HeaderExpose } from '../../Header/types'
import { PageDesign } from '../PageDesign'
import { defaultsPage, type PageProps, type PagePropsBasic } from '../props'
import type { PageClasses, PageComponents, PageExpose, PageSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    turn: Boolean,
    hide: Boolean,
    dir: Boolean,
    asPalette: Boolean
  },
  setup(props, { attrs }) {
    return () => h('span', {
      'class': ['mock-icon', attrs.class],
      'data-icon': typeof props.icon === 'string' ? props.icon : 'obj',
      'data-turn': String(Boolean(props.turn)),
      'data-hide': String(Boolean(props.hide)),
      'data-dir': String(Boolean(props.dir)),
      'data-palette': String(Boolean(props.asPalette)),
      'data-marker': attrs['data-marker']
    })
  }
})

const RealHeaderComponent = defineComponent({
  name: 'RealHeaderComponent',
  props: {
    label: [String, Number],
    labelId: String,
    caption: [String, Number],
    captionDecorative: Boolean,
    icon: [String, Object],
    iconTurn: Boolean,
    iconHide: Boolean,
    iconDir: Boolean,
    iconPalette: Boolean,
    iconAttrs: Object,
    selected: Boolean,
    area: { type: String, default: defaultsHeader.area },
    tag: { type: String, default: defaultsHeader.tag }
  },
  setup(props) {
    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-header': true,
        [`d1-header--tag--${props.tag}`]: Boolean(props.tag)
      }
    }))
    const design = new HeaderDesign<HeaderComponents, HeaderExpose, HeaderClasses, HeaderPropsBasic>(
      'd1.header',
      props as Readonly<HeaderProps>,
      {
        classes,
        components: { icon: MockIcon }
      }
    )
    return design.render()
  }
})

const RealAreaComponent = defineComponent({
  name: 'RealAreaComponent',
  setup() {
    const classes = computed<ConstrClasses>(() => ({ main: { 'd1-area': true } }))
    const design = new AreaDesign<AreaComponents, AreaExpose, AreaClasses, AreaPropsBasic>(
      'd1.area',
      {},
      { classes }
    )
    return design.render()
  }
})

function mountPage(state: PageProps, slots?: PageSlots): HTMLElement {
  const InnerPage = defineComponent({
    setup() {
      const classes = computed<ConstrClasses>(() => ({ main: { 'd1-page': true } }))
      const design = new PageDesign<PageComponents, PageExpose, PageClasses, PagePropsBasic>(
        'd1.page',
        state,
        {
          classes,
          components: {
            header: RealHeaderComponent
          }
        }
      )
      return design.render()
    }
  })

  const Host = defineComponent({
    setup() {
      return () => h(InnerPage, null, slots as Record<string, () => unknown>)
    }
  })

  const container = document.createElement('div')
  const app = createApp(Host)
  app.mount(container)
  cleanups.push(() => app.unmount())

  return container
}

describe('Page (integrated component)', () => {
  it('should integrate PageDesign, Page, HeaderInclude + real HeaderDesign, DescriptionInclude, and AreaDesign', async () => {
    const state = reactive<PageProps>({
      ...defaultsPage,
      headline: 'ADMINISTRATION',
      label: 'User Management',
      caption: 'Organization Scope',
      description: 'Configure roles, permissions, and security policies.',
      icon: 'shield',
      iconTurn: true,
      iconHide: true,
      iconDir: true,
      iconPalette: true,
      iconAttrs: { 'data-marker': 'page-icon-marker' }
    })

    const container = mountPage(state, {
      trailing: () => [
        h(RealAreaComponent, null, {
          header: () => [h('span', { class: 'in-header-area' }, 'Header Context')],
          page: () => [h('span', { class: 'in-page-area' }, 'Page Context')]
        })
      ],
      default: () => [
        h(RealAreaComponent, null, {
          page: () => [h('div', { class: 'body-page-area' }, 'Page Body Area')],
          compact: () => [h('div', { class: 'body-compact-area' }, 'Compact Body Area')]
        })
      ]
    })

    const root = container.querySelector('.d1-page')!
    expect(root.tagName).toBe('MAIN')

    const labelledBy = root.getAttribute('aria-labelledby')!
    const describedBy = root.getAttribute('aria-describedby')!
    const headingElement = root.querySelector(`#${labelledBy}`)!
    const descriptionElement = root.querySelector(`#${describedBy}`)!

    expect(headingElement.tagName).toBe('H1')
    expect(headingElement.textContent).toBe('User Management')
    expect(descriptionElement.textContent).toBe('Configure roles, permissions, and security policies.')

    expect(root.querySelector('.d1-page__headline')?.textContent).toBe('ADMINISTRATION')
    expect(root.querySelector('.d1-header__caption')?.textContent).toBe('Organization Scope')

    const icon = root.querySelector('.d1-header__icon')
    expect(icon?.getAttribute('data-icon')).toBe('shield')
    expect(icon?.getAttribute('data-turn')).toBe('true')
    expect(icon?.getAttribute('data-hide')).toBe('true')
    expect(icon?.getAttribute('data-dir')).toBe('true')
    expect(icon?.getAttribute('data-palette')).toBe('true')
    expect(icon?.getAttribute('data-marker')).toBe('page-icon-marker')

    // Nested Header provides area="header" inside #trailing, while Page provides area="page" in #default
    expect(root.querySelector('.in-header-area')?.textContent).toBe('Header Context')
    expect(root.querySelector('.body-page-area')?.textContent).toBe('Page Body Area')

    state.area = 'compact'
    state.tag = 'article'
    state.tagHeader = 'h2'
    state.headline = '<script>alert(1)</script>'
    state.label = '<img src=x onerror=alert(2)>'
    state.description = '<svg onload=alert(3)>'
    await nextTick()

    const updatedRoot = container.querySelector('.d1-page')!
    expect(updatedRoot.tagName).toBe('ARTICLE')
    expect(updatedRoot.querySelector('.body-compact-area')?.textContent).toBe('Compact Body Area')
    expect(updatedRoot.querySelector('.d1-page__headline')?.textContent).toBe('<script>alert(1)</script>')
    expect(updatedRoot.querySelector(`#${labelledBy}`)?.tagName).toBe('H2')
    expect(updatedRoot.querySelector(`#${labelledBy}`)?.textContent).toBe('<img src=x onerror=alert(2)>')
    expect(updatedRoot.querySelector(`#${describedBy}`)?.textContent).toBe('<svg onload=alert(3)>')
    expect(updatedRoot.querySelector('script')).toBeNull()
    expect(updatedRoot.querySelector('img')).toBeNull()
    expect(updatedRoot.querySelector('svg')).toBeNull()
  })

  it('should render numeric 0 values, captionDecorative, and explicit ARIA IDs accurately', () => {
    const state = reactive<PageProps>({
      ...defaultsPage,
      headline: 0,
      label: 0,
      labelId: 'zero-page-label',
      caption: 0,
      captionDecorative: true,
      description: 0,
      descriptionId: 'zero-page-description'
    })

    const container = mountPage(state)
    const root = container.querySelector('.d1-page')!

    expect(root.getAttribute('aria-labelledby')).toBe('zero-page-label')
    expect(root.getAttribute('aria-describedby')).toBe('zero-page-description')
    expect(root.querySelector('.d1-page__headline')?.textContent).toBe('0')
    expect(root.querySelector('#zero-page-label')?.textContent).toBe('0')
    expect(root.querySelector('.d1-header__caption')?.textContent).toBe('0')
    expect(root.querySelector('.d1-header__caption')?.getAttribute('aria-hidden')).toBe('true')
    expect(root.querySelector('#zero-page-description')?.textContent).toBe('0')
  })

  it('should omit body wrapper and ARIA linkage for minimal content and whitespace-only strings', () => {
    const state = reactive<PageProps>({
      ...defaultsPage,
      headline: '   ',
      label: '\t',
      description: '\n'
    })

    const container = mountPage(state, {
      default: () => [h('p', { class: 'plain-content' }, 'Only default slot')]
    })
    const root = container.querySelector('.d1-page')!

    expect(root.tagName).toBe('MAIN')
    expect(root.querySelector('.d1-page__body')).toBeNull()
    expect(root.querySelector('.plain-content')?.textContent).toBe('Only default slot')
    expect(root.hasAttribute('aria-labelledby')).toBe(false)
    expect(root.hasAttribute('aria-describedby')).toBe(false)
  })

  it('should project all slots including headline, label, caption, description, trailing, and default', () => {
    const state = reactive<PageProps>({ ...defaultsPage })

    const container = mountPage(state, {
      headline: () => [h('span', { class: 'slot-headline' }, 'Slot Headline')],
      label: () => [h('span', { class: 'slot-label' }, 'Slot Label')],
      caption: () => [h('span', { class: 'slot-caption' }, 'Slot Caption')],
      trailing: () => [h('span', { class: 'slot-trailing' }, 'Slot Trailing')],
      description: () => [h('span', { class: 'slot-description' }, 'Slot Description')],
      default: () => [h('div', { class: 'slot-default' }, 'Slot Default')]
    })
    const root = container.querySelector('.d1-page')!

    expect(root.querySelector('.d1-page__headline .slot-headline')?.textContent).toBe('Slot Headline')
    expect(root.querySelector('.d1-header__label .slot-label')?.textContent).toBe('Slot Label')
    expect(root.querySelector('.d1-header__caption .slot-caption')?.textContent).toBe('Slot Caption')
    expect(root.querySelector('.d1-header__space')).not.toBeNull()
    expect(root.querySelector('.d1-header .slot-trailing')?.textContent).toBe('Slot Trailing')
    expect(root.querySelector('.d1-page__description .slot-description')?.textContent).toBe('Slot Description')
    expect(root.querySelector('.slot-default')?.textContent).toBe('Slot Default')
    expect(root.getAttribute('aria-labelledby')).toBeTruthy()
    expect(root.getAttribute('aria-describedby')).toBeTruthy()
  })
})
