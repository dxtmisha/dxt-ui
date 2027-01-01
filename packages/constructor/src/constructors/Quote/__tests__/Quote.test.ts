// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestQuote } from '../../ArticleCard/__tests__/testComponents'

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

describe('Quote', () => {
  it('renders the quote with its author', async () => {
    mounted = await mount(TestQuote, {
      text: 'Words',
      author: 'Anna',
      role: 'Editor',
      cite: 'https://example.com/'
    })
    const { element } = mounted

    expect(element.querySelector('blockquote')?.textContent).toBe('Words')
    expect(element.querySelector('blockquote')?.getAttribute('cite')).toBe('https://example.com/')
    expect(element.querySelector('figcaption')?.textContent).toBe('AnnaEditor')
  })

  it('omits the footer without an author', async () => {
    mounted = await mount(TestQuote, { text: 'Words', cite: 'javascript:x()' })

    expect(mounted.element.querySelector('figcaption')).toBeNull()
    expect(mounted.element.querySelector('blockquote')?.getAttribute('cite')).toBeNull()
  })
})
