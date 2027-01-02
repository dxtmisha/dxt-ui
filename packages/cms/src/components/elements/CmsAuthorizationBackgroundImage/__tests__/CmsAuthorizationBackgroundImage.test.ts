// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import CmsAuthorizationBackgroundImage from '../CmsAuthorizationBackgroundImage.vue'

const cleanups: Array<() => void> = []

function mountBackground(image: string): HTMLDivElement {
  vi.spyOn(GlobalServer, 'get').mockImplementation(() => image as never)

  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render() {
      return h(CmsAuthorizationBackgroundImage)
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('CmsAuthorizationBackgroundImage', () => {
  beforeEach(() => {
    ComponentStorage.addList([
      {
        name: 'image-cover',
        component: defineComponent({
          props: ['value'],
          setup(imageProps) {
            return () => h('div', { 'class': 'test-image-cover', 'data-value': imageProps.value })
          }
        })
      }
    ])
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('renders a hidden image with a time of day modifier', async () => {
    const host = mountBackground('/background.svg')
    await nextTick()

    const background = host.querySelector('.cms-authorization-background-image')

    expect(background?.getAttribute('data-value')).toBe('/background.svg')
    expect(background?.getAttribute('aria-hidden')).toBe('true')
    expect(background?.className).toMatch(/cms-authorization-background-image--(morning|day|evening|night)/)
  })

  it('renders nothing without an image', () => {
    const host = mountBackground('')

    expect(host.querySelector('.cms-authorization-background-image')).toBeNull()
  })
})
