// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h } from 'vue'

import { TestCardMedia, TestProductCard } from '../../ProductCard/__tests__/testComponents'

let application: ReturnType<typeof createApp> | undefined

const mount = (component: object, props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')

  application = createApp({ render: () => h(component, props, slots) })
  application.mount(element)

  return element
}

afterEach(() => application?.unmount())

// The modifier class itself is added by the UI library wrapper
describe('CardMedia badges direction', () => {
  const slot = ({ badgesDirection }: { badgesDirection: string }) => badgesDirection

  it('passes a column by default to the badges slot', () => {
    const element = mount(TestCardMedia, { badges: ['a'] }, { badges: slot })

    expect(element.querySelector('.d1-cardMedia__badges')?.textContent).toBe('vertical')
  })

  it('passes the direction through ProductCard to the badges slot', () => {
    const element = mount(TestProductCard, { badges: ['a'], badgesDirection: 'horizontal' }, { badges: slot })

    expect(element.querySelector('.d1-cardMedia__badges')?.textContent).toBe('horizontal')
  })
})
