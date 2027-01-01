// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { mount, TestTableOfContents } from '../../ArticleCard/__tests__/testComponents'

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

describe('TableOfContents', () => {
  const list = [
    { id: 'first', label: 'First' },
    { id: 'second', label: 'Second', level: 2 }
  ]

  it('renders links to the headings and marks the clicked one', async () => {
    const onClick = vi.fn()
    mounted = await mount(TestTableOfContents, { list, observeHide: true, onClick })
    const links = mounted.element.querySelectorAll('a')

    expect(mounted.element.tagName).toBe('NAV')
    expect(mounted.element.getAttribute('aria-label')).toBe('Table of contents')
    expect([...links].map(link => link.getAttribute('href'))).toEqual(['#first', '#second'])

    links[1]!.click()
    await nextTick()

    expect(links[1]!.getAttribute('aria-current')).toBe('location')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is named by its title', async () => {
    mounted = await mount(TestTableOfContents, { list, label: 'Contents', observeHide: true })
    const title = mounted.element.querySelector('.d1-tableOfContents__title')

    expect(mounted.element.getAttribute('aria-labelledby')).toBe(title?.id)
  })

  it('follows the page scroll', async () => {
    const first = document.createElement('h2')
    const second = document.createElement('h2')
    first.id = 'first'
    second.id = 'second'
    document.body.append(first, second)
    first.getBoundingClientRect = () => ({ top: -500 }) as DOMRect
    second.getBoundingClientRect = () => ({ top: 10 }) as DOMRect

    mounted = await mount(TestTableOfContents, { list })

    await vi.waitFor(() => {
      expect(mounted?.element.querySelectorAll('a')[1]?.getAttribute('aria-current')).toBe('location')
    })

    first.remove()
    second.remove()
  })
})

describe('TableOfContents inside a scrolled article', () => {
  it('counts from the top of the container and takes the last heading at the end', async () => {
    const article = document.createElement('div')
    article.style.overflowY = 'auto'
    article.innerHTML = '<h2 id="first">1</h2><h2 id="second">2</h2>'
    document.body.append(article)

    let scrollTop = 0
    Object.defineProperties(article, {
      clientHeight: { get: () => 200 },
      scrollHeight: { get: () => 600 },
      scrollTop: { get: () => scrollTop }
    })
    article.getBoundingClientRect = () => ({ top: 300 }) as DOMRect
    article.children[0]!.getBoundingClientRect = () => ({ top: 320 }) as DOMRect
    article.children[1]!.getBoundingClientRect = () => ({ top: 450 }) as DOMRect

    mounted = await mount(TestTableOfContents, {
      list: [{ id: 'first', label: 'First' }, { id: 'second', label: 'Second' }]
    })
    const current = () => mounted?.element.querySelector('[aria-current]')?.textContent

    await vi.waitFor(() => expect(current()).toBe('First'))

    scrollTop = 400
    article.dispatchEvent(new Event('scroll'))

    await vi.waitFor(() => expect(current()).toBe('Second'))

    article.remove()
  })
})
