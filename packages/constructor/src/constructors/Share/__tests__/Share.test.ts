// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mount, TestShare } from '../../ArticleCard/__tests__/testComponents'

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

describe('Share', () => {
  it('builds encoded links of the networks', async () => {
    mounted = await mount(TestShare, {
      url: 'https://example.com/?a=1&b=2',
      title: 'Big news',
      networks: ['facebook', 'email']
    })
    const links = [...mounted.element.querySelectorAll('a')].map(link => link.getAttribute('href'))

    expect(mounted.element.getAttribute('role')).toBe('group')
    expect(links).toEqual([
      'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fexample.com%2F%3Fa%3D1%26b%3D2',
      'mailto:?subject=Big%20news&body=https%3A%2F%2Fexample.com%2F%3Fa%3D1%26b%3D2'
    ])
  })

  it('copies the address and announces it', async () => {
    const writeText = vi.fn(async () => undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })

    mounted = await mount(TestShare, { url: 'https://example.com/', networks: [] })
    mounted.element.querySelector<HTMLElement>('button')?.click()

    await vi.waitFor(() => {
      expect(mounted?.element.querySelector('[role="status"]')?.textContent).not.toBe('')
    })
    expect(writeText).toHaveBeenCalledWith('https://example.com/')
  })

  it('uses the address of the page when no address is set', async () => {
    mounted = await mount(TestShare, { networks: ['telegram'], copyHide: true })

    expect(mounted.element.querySelector('a')?.getAttribute('href'))
      .toContain(encodeURIComponent(window.location.href))
  })

  it('reports the opening of a network link', async () => {
    const onShare = vi.fn()
    mounted = await mount(TestShare, { url: 'https://example.com/', networks: ['telegram'], copyHide: true, onShare })
    const link = mounted.element.querySelector('a')!

    link.addEventListener('click', event => event.preventDefault())
    link.click()
    mounted.element.querySelector('li')!.click()

    expect(onShare).toHaveBeenCalledTimes(1)
    expect(onShare).toHaveBeenCalledWith('telegram', 'https://example.com/')
  })

  it('skips unknown networks and completes a relative address', async () => {
    mounted = await mount(TestShare, { url: '/news/1', networks: ['twitter', 'telegram'], copyHide: true })
    const links = mounted.element.querySelectorAll('a')

    expect(links).toHaveLength(1)
    expect(links[0]!.getAttribute('href'))
      .toContain(encodeURIComponent(new URL('/news/1', window.location.href).href))
  })
})
