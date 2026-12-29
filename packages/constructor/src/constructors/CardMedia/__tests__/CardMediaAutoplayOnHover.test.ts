// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'

import { TestCardMedia, TestProductCard } from '../../ProductCard/__tests__/testComponents'

let application: ReturnType<typeof createApp> | undefined

const mount = (component: object, props: Record<string, unknown>) => {
  const element = document.createElement('div')

  application = createApp({ render: () => h(component, props) })
  application.mount(element)

  return element
}

const hover = async (element: Element | null, type: string, pointerType = 'mouse') => {
  const event = new Event(type)

  Object.defineProperty(event, 'pointerType', { value: pointerType })
  element?.dispatchEvent(event)
  await nextTick()
}

const autoplay = (element: Element) => element.querySelector('[data-carousel]')?.getAttribute('data-carousel')

afterEach(() => application?.unmount())

describe.each([
  ['CardMedia', TestCardMedia],
  ['ProductCard', TestProductCard]
])('%s autoplayOnHover', (_name, component) => {
  it('plays only while the mouse is over the root element', async () => {
    const element = mount(component, { carouselAttrs: { list: [] }, autoplayOnHover: true })
    const root = element.firstElementChild

    expect(autoplay(element)).toBe('false')

    await hover(root, 'pointerenter')
    expect(autoplay(element)).toBe('1500')

    await hover(root, 'pointerleave')
    expect(autoplay(element)).toBe('false')
  })

  it('takes the interval from a number and ignores a touch', async () => {
    const element = mount(component, { carouselAttrs: { list: [] }, autoplayOnHover: 800 })
    const root = element.firstElementChild

    await hover(root, 'pointerenter', 'touch')
    expect(autoplay(element)).toBe('false')

    await hover(root, 'pointerenter')
    expect(autoplay(element)).toBe('800')
  })

  it('does not touch the carousel without the property', async () => {
    const element = mount(component, { carouselAttrs: { list: [] } })

    await hover(element.firstElementChild, 'pointerenter')
    expect(autoplay(element)).toBe('')
  })
})
