// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestArticleContent } from '../../ArticleCard/__tests__/testComponents'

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

describe('ArticleContent', () => {
  const html = '<p onclick="x()">Text</p><script>x()</script><a href="javascript:x()">link</a>'

  it('sanitizes the HTML by default', async () => {
    mounted = await mount(TestArticleContent, { html })

    expect(mounted.element.querySelector('script')).toBeNull()
    expect(mounted.element.querySelector('p')?.getAttribute('onclick')).toBeNull()
    expect(mounted.element.querySelector('a')?.getAttribute('href')).toBeNull()
    expect(mounted.element.querySelector('p')?.textContent).toBe('Text')
  })

  it('uses an own sanitizer when given', async () => {
    mounted = await mount(TestArticleContent, { html, sanitizer: () => '<p>Clean</p>' })

    expect(mounted.element.innerHTML).toBe('<p>Clean</p>')
  })

  it('keeps trusted HTML when sanitizing is turned off', async () => {
    mounted = await mount(TestArticleContent, { html: '<p data-x="1">Raw</p>', sanitizeHtml: false })

    expect(mounted.element.querySelector('p')?.getAttribute('data-x')).toBe('1')
  })
})
