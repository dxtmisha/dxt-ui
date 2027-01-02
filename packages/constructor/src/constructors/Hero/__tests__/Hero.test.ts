// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { type App, createApp, h, nextTick, reactive } from 'vue'

import './testWarnings'
import { TestHero } from './testComponents'

describe('Hero', () => {
  let app: App | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
  })

  /** Mounts the Hero and returns its root element / Монтирует Hero и возвращает корневой элемент */
  const mount = (
    props: Record<string, unknown> = {},
    slots: Record<string, () => unknown> = {}
  ): HTMLElement => {
    const container = document.createElement('div')

    app = createApp({ render: () => h(TestHero, { ...props }, slots) })
    app.mount(container)

    return container.firstElementChild as HTMLElement
  }

  /** Class names of the direct children / Имена классов прямых потомков */
  const childClasses = (element: Element | null): string[] =>
    Array.from(element?.children ?? []).map(child => child.className)

  it('renders the content before the media in reading order', () => {
    const root = mount({
      headline: 'New',
      label: 'Title',
      description: 'Text',
      actionsList: [{ label: 'Buy' }],
      image: '/photo.jpg'
    })

    expect(root.tagName).toBe('SECTION')
    expect(root.classList.contains('d1-hero--media')).toBe(true)
    expect(childClasses(root)).toEqual(['d1-hero__body', 'd1-hero__media'])
    expect(childClasses(root.querySelector('.d1-hero__body'))).toEqual([
      'd1-hero__headline',
      'd1-hero__label',
      'd1-hero__description',
      'd1-actions d1-hero__actions'
    ])
    expect(root.querySelector('.d1-hero__media .d1-image')?.getAttribute('data-value')).toBe('/photo.jpg')
  })

  it.each([
    ['start', ['d1-hero__media', 'd1-hero__body']],
    ['top', ['d1-hero__media', 'd1-hero__body']],
    ['end', ['d1-hero__body', 'd1-hero__media']],
    ['bottom', ['d1-hero__body', 'd1-hero__media']],
    ['background', ['d1-hero__body', 'd1-hero__media']]
  ])('orders the parts for mediaPosition %s', (mediaPosition, expected) => {
    const root = mount({ mediaPosition, label: 'Title', image: '/photo.jpg' })

    expect(childClasses(root)).toEqual(expected)
  })

  it('renders the picture as a real image tag unless imageAttrs says otherwise', () => {
    const root = mount({ image: '/photo.jpg' })

    expect(root.querySelector('.d1-image')?.getAttribute('data-tag-img')).toBe('true')
    app?.unmount()

    const span = mount({ image: '/photo.jpg', imageAttrs: { tagImg: false } })

    expect(span.querySelector('.d1-image')?.getAttribute('data-tag-img')).toBe('false')
  })

  it('keeps the default slot out of the title', () => {
    const root = mount({ label: 'Title' }, { default: () => 'extra' })

    expect(root.querySelector('h1')?.textContent).toBe('Title')
    expect(root.querySelector('.d1-hero__extra')?.textContent).toBe('extra')
  })

  it('renders an empty section without wrappers when there is no content', () => {
    const root = mount()

    expect(root.tagName).toBe('SECTION')
    expect(root.children).toHaveLength(0)
    expect(root.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('renders the title as h1 and links it to the section', () => {
    const root = mount({ label: 'Title', description: 'Text' })
    const title = root.querySelector('h1')

    expect(title?.textContent).toBe('Title')
    expect(root.getAttribute('aria-labelledby')).toBe(title?.id)
    expect(root.getAttribute('aria-describedby')).toBe(root.querySelector('.d1-hero__description')?.id)
  })

  it('does not name a div root, but keeps its description', () => {
    const root = mount({
      tag: 'div',
      label: 'Title',
      description: 'Text'
    })

    expect(root.hasAttribute('aria-labelledby')).toBe(false)
    expect(root.getAttribute('aria-describedby')).toBe(root.querySelector('.d1-hero__description')?.id)
  })

  it('takes the title tag from tagHeader', () => {
    const root = mount({ label: 'Title', tagHeader: 'h2' })

    expect(root.querySelector('.d1-hero__label')?.tagName).toBe('H2')
  })

  it('renders slot content, with #media and #actions replacing the props', () => {
    const root = mount(
      {
        headline: 'prop headline',
        image: '/photo.jpg',
        actionsList: [{ label: 'Buy' }]
      },
      {
        headline: () => 'slot headline',
        label: () => 'slot title',
        description: () => 'slot text',
        default: () => h('input', { type: 'email' }),
        actions: () => h('a', { href: '/catalog' }, 'Catalog'),
        media: () => h('video')
      }
    )

    expect(root.querySelector('.d1-hero__headline')?.textContent).toBe('slot headline')
    expect(root.querySelector('h1')?.textContent).toContain('slot title')
    expect(root.querySelector('.d1-hero__description')?.textContent).toBe('slot text')
    expect(root.querySelector('.d1-hero__extra input')).not.toBeNull()
    expect(root.querySelector('.d1-hero__actions a')?.textContent).toBe('Catalog')
    expect(root.querySelector('.d1-hero__actions button')).toBeNull()
    expect(root.querySelector('.d1-hero__media video')).not.toBeNull()
    expect(root.querySelector('.d1-image')).toBeNull()
  })

  it.each([
    ['start', false, 'left'],
    ['start', true, 'left'],
    ['center', false, 'center'],
    ['center', true, 'left'],
    ['end', false, 'right'],
    ['end', true, 'right']
  ])('aligns the buttons for align %s, secondary list %s', (align, secondary, expected) => {
    const root = mount({
      align,
      actionsList: [{ label: 'Buy' }],
      actionsSecondary: secondary ? [{ label: 'Later' }] : undefined
    })
    const actions = root.querySelector('.d1-actions')

    expect(actions?.getAttribute('data-align')).toBe(expected)
    expect(actions?.getAttribute('data-wrap')).toBe('true')
    expect(actions?.querySelectorAll('button')).toHaveLength(secondary ? 2 : 1)
  })

  it('does not render the buttons when actionsHide is set', () => {
    const root = mount({ actionsList: [{ label: 'Buy' }], actionsHide: true })

    expect(root.querySelector('.d1-actions')).toBeNull()
  })

  it('emits the button and image events', () => {
    const onActions = vi.fn()
    const onActionsTo = vi.fn()
    const onLoad = vi.fn()
    const root = mount({
      actionsList: [{ label: 'Buy', to: '/buy' }],
      image: '/photo.jpg',
      onActions,
      onActionsTo,
      onLoad
    })

    root.querySelector('button')?.click()
    root.querySelector('.d1-image')?.dispatchEvent(new Event('load'))

    expect(onActions).toHaveBeenCalledTimes(1)
    expect(onActionsTo).toHaveBeenCalledTimes(1)
    expect(onLoad).toHaveBeenCalledTimes(1)
  })

  it('adds and removes the parts when props change', async () => {
    const props = reactive<Record<string, unknown>>({ label: 'Title' })
    const container = document.createElement('div')

    app = createApp({ render: () => h(TestHero, { ...props }) })
    app.mount(container)

    expect(container.querySelector('.d1-hero__media')).toBeNull()

    props.image = '/photo.jpg'
    props.headline = 'New'
    await nextTick()

    expect(container.querySelector('.d1-hero__media')).not.toBeNull()
    expect(container.querySelector('.d1-hero__headline')?.textContent).toBe('New')

    props.image = undefined
    props.headline = undefined
    await nextTick()

    expect(container.querySelector('.d1-hero__media')).toBeNull()
    expect(container.querySelector('.d1-hero__headline')).toBeNull()
  })

  it('marks the content and the buttons as skeleton', () => {
    const root = mount({
      isSkeleton: true,
      headline: 'New',
      label: 'Title',
      image: '/photo.jpg',
      actionsList: [{ label: 'Buy' }]
    })

    expect(root.querySelector('.d1-hero__headline')?.className).toContain('d1-skeleton__text')
    expect(root.querySelector('.d1-hero__media')?.className).toContain('d1-skeleton__background')
    expect(root.querySelector('button')?.getAttribute('data-skeleton')).toBe('true')
  })

  it('marks the buttons of actionsAttrs as skeleton without replacing the shared attributes', () => {
    const root = mount({
      isSkeleton: true,
      actionsAttrs: { list: [{ label: 'Buy' }], listSecondary: [{ label: 'Later' }] }
    })
    const buttons = Array.from(root.querySelectorAll('button'))

    expect(buttons.map(button => button.getAttribute('data-skeleton'))).toEqual(['true', 'true'])
  })

  it('forwards attributes to the root element', () => {
    const root = mount({ 'id': 'landing', 'class': 'landing', 'data-test': 'hero' })

    expect(root.id).toBe('landing')
    expect(root.classList.contains('landing')).toBe(true)
    expect(root.getAttribute('data-test')).toBe('hero')
  })
})
