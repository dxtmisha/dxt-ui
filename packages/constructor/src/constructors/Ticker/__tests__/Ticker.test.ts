// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { mount, TestTicker } from '../../ArticleCard/__tests__/testComponents'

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

describe('Ticker', () => {
  const list = [
    { label: 'One', href: '/one' },
    { label: 'Two', href: 'javascript:x()' }
  ]

  it('renders the news once for readers and a hidden copy for the movement', async () => {
    mounted = await mount(TestTicker, { list, label: 'Breaking' })
    const lists = mounted.element.querySelectorAll('ul')

    expect(mounted.element.getAttribute('role')).toBe('region')
    expect(lists).toHaveLength(2)
    expect(lists[1]!.getAttribute('aria-hidden')).toBe('true')
    expect(lists[1]!.hasAttribute('inert')).toBe(false)
    expect(lists[1]!.querySelector('a')!.getAttribute('tabindex')).toBe('-1')
    expect(lists[0]!.querySelectorAll('a')).toHaveLength(1)
    expect(mounted.element.style.getPropertyValue('--sys-duration')).toBe('16s')
  })

  it('stops and resumes by the button', async () => {
    const onUpdate = vi.fn()
    mounted = await mount(TestTicker, { list, 'onUpdate:paused': onUpdate })
    const button = mounted.element.querySelector<HTMLElement>('button')!

    button.click()
    await nextTick()

    expect(mounted.element.className).toContain('--paused')
    expect(mounted.element.querySelector('button')?.textContent).toBe('play_arrow')
    expect(onUpdate).toHaveBeenCalledWith(true)
  })

  it('has no button when the control is hidden', async () => {
    mounted = await mount(TestTicker, { list, controlHide: true })

    expect(mounted.element.querySelector('button')).toBeNull()
  })

  it('reports clicks of the visible copy and returns the line after focus', async () => {
    const onClick = vi.fn()
    mounted = await mount(TestTicker, { list, onClick })
    const viewport = mounted.element.querySelector<HTMLElement>('.d1-ticker__viewport')!
    const link = mounted.element.querySelectorAll('ul')[1]!.querySelector('a')!

    link.addEventListener('click', event => event.preventDefault())
    link.click()

    viewport.scrollLeft = 40
    viewport.querySelector('a')!.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))

    expect(onClick).toHaveBeenCalledWith(expect.any(MouseEvent), list[0])
    expect(viewport.scrollLeft).toBe(0)
  })
})
