// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestArticleMeta } from '../../ArticleCard/__tests__/testComponents'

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

describe('ArticleMeta', () => {
  it('renders the author, date, reading time and views', async () => {
    mounted = await mount(TestArticleMeta, {
      author: 'Anna',
      authorHref: '/anna',
      image: 'anna.png',
      date: '2026-12-31',
      readingTime: 5,
      views: 1200,
      language: 'en-US'
    })
    const { element } = mounted

    expect(element.querySelector('a.d1-articleMeta__author')?.getAttribute('href')).toBe('/anna')
    expect(element.querySelector('img')).not.toBeNull()
    expect(element.querySelector('.d1-articleMeta__date')?.textContent).toBe('2026-12-31')
    expect(element.textContent).toContain('5 min read')
    expect(element.textContent).toContain('Views: 1,200')
  })

  it('renders nothing for empty values and rejects a dangerous address', async () => {
    mounted = await mount(TestArticleMeta, { author: 'Anna', authorHref: 'javascript:alert(1)' })

    expect(mounted.element.querySelector('a')).toBeNull()
    expect(mounted.element.querySelector('.d1-articleMeta__date')).toBeNull()
    expect(mounted.element.textContent).toBe('Anna')
  })

  it('shows zero views', async () => {
    mounted = await mount(TestArticleMeta, { views: 0, language: 'en-US' })

    expect(mounted.element.textContent).toBe('Views: 0')
  })
})
