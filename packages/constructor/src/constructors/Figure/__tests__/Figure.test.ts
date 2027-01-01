// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestFigure } from '../../ArticleCard/__tests__/testComponents'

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

describe('Figure', () => {
  it('renders the image with a caption and a source', async () => {
    mounted = await mount(TestFigure, {
      image: 'photo.png',
      caption: 'Old town',
      source: 'Reuters',
      sourceHref: 'https://example.com/'
    })
    const { element } = mounted

    expect(element.tagName).toBe('FIGURE')
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Old town')
    expect(element.querySelector('figcaption')?.textContent).toBe('Old townSource: Reuters')
    expect(element.querySelector('a')?.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('omits the caption when there is nothing to tell', async () => {
    mounted = await mount(TestFigure, { image: 'photo.png' })

    expect(mounted.element.querySelector('figcaption')).toBeNull()
  })
})
