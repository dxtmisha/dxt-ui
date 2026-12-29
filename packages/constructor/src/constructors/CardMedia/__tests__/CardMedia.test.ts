// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { createApp, h } from 'vue'

import { TestCardMedia } from '../../ProductCard/__tests__/testComponents'

const mount = (props: Record<string, unknown>, slots?: Record<string, any>) => {
  const element = document.createElement('div')
  createApp({ render: () => h(TestCardMedia, props, slots) }).mount(element)

  return element
}

describe('CardMedia', () => {
  it('renders the image, static badges and action buttons', () => {
    const onClick = vi.fn()
    const element = mount({
      image: 'photo.png',
      badges: ['New', 'Sale'],
      actionsList: [{ label: 'Like' }],
      onActions: onClick
    })

    expect(element.querySelector('.d1-cardMedia__body img')?.getAttribute('src')).toBe('photo.png')
    expect([...element.querySelectorAll('.d1-cardMedia__badges b')].map(item => item.textContent)).toEqual(['New', 'Sale'])
    expect(element.querySelector('.d1-cardMedia__badges b')?.getAttribute('data-overlap')).toBe('static')

    element.querySelector<HTMLButtonElement>('.d1-cardMedia__actions button')?.click()
    expect(onClick).toHaveBeenCalled()
  })

  it('omits empty areas and lets slots replace them', () => {
    expect(mount({}).querySelector('div > div > div')).toBeNull()

    const element = mount({ image: 'photo.png' }, { default: () => 'video', overlay: () => 'timer' })

    expect(element.querySelector('.d1-cardMedia__body')?.textContent).toBe('video')
    expect(element.querySelector('.d1-cardMedia__body img')).toBeNull()
    expect(element.querySelector('.d1-cardMedia__overlay')?.textContent).toBe('timer')
  })
})
