// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { type App, createApp, h, nextTick, reactive } from 'vue'

import { TestFeatureCard } from './testComponents'

let app: App | undefined

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  app = createApp({ render: () => h(TestFeatureCard, { ...props }, slots) })
  app.mount(element)

  return element
}

const find = (element: Element, name: string) => element.querySelector(`.d1-featureCard__${name}`)

describe('FeatureCard', () => {
  afterEach(() => {
    app?.unmount()
    app = undefined
    vi.restoreAllMocks()
  })

  it('renders the icon, the title and the description, and names the article', () => {
    const element = mount({ icon: 'bolt', label: 'Fast', description: 'One day' })

    expect(find(element, 'media')?.textContent).toBe('bolt')
    expect(find(element, 'label')?.textContent).toBe('Fast')
    expect(find(element, 'label')?.tagName).toBe('H3')
    expect(find(element, 'description')?.textContent).toBe('One day')
    expect(element.querySelector('article')?.getAttribute('aria-labelledby')).toBe(find(element, 'label')?.id)
    expect(element.querySelector('a')).toBeNull()
  })

  it('marks a card with an illustration so that its box gets a size', () => {
    expect(mount({ image: 'a.png' }).querySelector('article')?.className).toContain('image')
    expect(mount({ image: 'a.png' }, { media: () => 'own' }).querySelector('article')?.className).not.toContain('image')
  })

  it('fills the media with a skeleton background', () => {
    expect(mount({ icon: 'home', isSkeleton: true }).querySelector('[class*="media"]')?.className).toContain('skeleton')
    expect(mount({ icon: 'home' }).querySelector('[class*="media"]')?.className).not.toContain('skeleton')
  })

  it('omits empty parts and does not name a generic div', () => {
    const element = mount({ tag: 'div', label: 'Fast' })

    for (const name of ['media', 'description', 'extra', 'actions']) {
      expect(find(element, name)).toBeNull()
    }

    expect(element.querySelector('[aria-labelledby]')).toBeNull()
  })

  it('makes the title a link', () => {
    const element = mount({ label: 'Fast', href: '/delivery' })

    expect(element.querySelector('h3 a')?.getAttribute('href')).toBe('/delivery')
    expect(element.querySelector('article')?.className).toContain('link')
  })

  it('keeps footer clicks working and emits them', () => {
    const onActions = vi.fn()
    const element = mount({ label: 'Fast', actionsList: [{ label: 'More' }], onActions })

    element.querySelector('button')?.click()
    expect(onActions).toHaveBeenCalledOnce()
  })

  it('fills the parts from slots and skips slots that render nothing', () => {
    const element = mount({}, {
      media: () => 'picture',
      label: () => 'Own title',
      default: () => 'more',
      actions: () => []
    })

    expect(find(element, 'media')?.textContent).toBe('picture')
    expect(find(element, 'label')?.textContent).toBe('Own title')
    expect(find(element, 'extra')?.textContent).toBe('more')
    expect(find(element, 'actions')).toBeNull()
  })

  it('reacts to property changes and marks its parts as skeleton', async () => {
    const state = reactive<Record<string, unknown>>({ label: 'Fast', icon: 'bolt', isSkeleton: true })
    const element = document.createElement('div')
    app = createApp({ render: () => h(TestFeatureCard, { ...state }) })
    app.mount(element)

    expect(find(element, 'label')?.className).toContain('skeleton')
    expect(find(element, 'media')?.className).toContain('skeleton')

    state.label = 'Safe'
    await nextTick()
    expect(find(element, 'label')?.textContent).toBe('Safe')
  })
})
