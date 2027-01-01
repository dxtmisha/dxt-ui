// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestArticleCard } from '../../ArticleCard/__tests__/testComponents'

let mounted: Awaited<ReturnType<typeof mount>> | undefined
let warn: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  warn = vi.spyOn(console, 'warn')
})

afterEach(() => {
  mounted?.unmount()
  mounted = undefined
  expect(warn).not.toHaveBeenCalled()
  vi.restoreAllMocks()
})

describe('ArticleCard', () => {
  it('renders the media, category, linked title, announcement and metadata', async () => {
    mounted = await mount(TestArticleCard, {
      label: 'Headline',
      rubric: 'World',
      description: 'Announcement',
      image: 'cover.png',
      href: '/news/1',
      author: 'Anna'
    })
    const { element } = mounted
    const title = element.querySelector('h3')

    expect(element.tagName).toBe('ARTICLE')
    expect(element.getAttribute('aria-labelledby')).toBe(title?.id)
    expect(title?.querySelector('a')?.getAttribute('href')).toBe('/news/1')
    expect(element.querySelector('.d1-articleCard__rubric')?.textContent).toBe('World')
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Headline')
    expect(element.textContent).toContain('Announcement')
    expect(element.querySelector('.d1-articleCard__articleMeta')?.textContent).toBe('Anna')
    expect(element.querySelector('[itemscope]')).toBeNull()
  })

  it('omits empty parts and adds microdata on request', async () => {
    mounted = await mount(TestArticleCard, { label: 'Headline', date: '2026-12-31', schema: true })
    const { element } = mounted

    expect(element.querySelector('.d1-articleCard__media')).toBeNull()
    expect(element.querySelector('.d1-articleCard__rubric')).toBeNull()
    expect(element.getAttribute('itemtype')).toBe('https://schema.org/Article')
    expect(element.querySelector('[itemprop="datePublished"]')?.getAttribute('content')).toBe('2026-12-31')
  })
})
