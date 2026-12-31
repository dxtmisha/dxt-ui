// @vitest-environment jsdom
import { createApp, defineComponent, h } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Geo, GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsAuthorizationBackground } from '../useCmsAuthorizationBackground'

const cleanups: Array<() => void> = []

function mountConsumer() {
  let result!: ReturnType<typeof useCmsAuthorizationBackground>
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp(defineComponent({
    setup() {
      result = useCmsAuthorizationBackground()
      return () => h('div')
    }
  }))

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return result
}

describe('useCmsAuthorizationBackground', () => {
  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('uses a static background URL immediately and updates time of day on mount', () => {
    vi.spyOn(GlobalServer, 'get').mockReturnValue('/static-bg.svg')
    vi.spyOn(Geo, 'getTimeOfDay').mockReturnValue('evening')

    const {
      authorizationBackgroundImage,
      authorizationBackgroundTimeOfDay
    } = mountConsumer()

    expect(authorizationBackgroundImage.value).toBe('/static-bg.svg')
    expect(authorizationBackgroundTimeOfDay.value).toBe('evening')
  })

  it('resolves an async background resolver function on mount', async () => {
    const resolver = vi.fn().mockResolvedValue('/resolved-bg.svg')
    vi.spyOn(GlobalServer, 'get').mockReturnValue(resolver)
    vi.spyOn(Geo, 'getTimeOfDay').mockReturnValue('night')

    const {
      authorizationBackgroundImage,
      authorizationBackgroundTimeOfDay
    } = mountConsumer()

    await vi.waitFor(() => {
      expect(authorizationBackgroundImage.value).toBe('/resolved-bg.svg')
    })

    expect(resolver).toHaveBeenCalledTimes(1)
    expect(authorizationBackgroundTimeOfDay.value).toBe('night')
  })
})
