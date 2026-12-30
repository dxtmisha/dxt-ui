// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import type { MapGeolocationContract } from '../../../types/mapTypes'

import { MapControlGeolocationDesign } from '../MapControlGeolocationDesign'
import type { MapControlGeolocationProps } from '../props'
import type {
  MapControlGeolocationClasses,
  MapControlGeolocationComponents,
  MapControlGeolocationExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('MapControlGeolocation (Integration)', () => {
  it('invokes geolocation service and emits locate payload on button click', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const coordinates = { latitude: 10.7769, longitude: 106.7009 }
    let resolveCoordinates!: (value: typeof coordinates) => void
    const coordinatesPromise = new Promise<typeof coordinates>((resolvePromise) => {
      resolveCoordinates = resolvePromise
    })
    const geolocation: MapGeolocationContract = {
      getCoordinates: vi.fn(() => coordinatesPromise),
      getPlace: vi.fn(async () => undefined)
    }

    const emits = vi.fn()
    const props = reactive<MapControlGeolocationProps>({ geolocation })

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlGeolocationDesign<
          MapControlGeolocationComponents,
          MapControlGeolocationExpose,
          MapControlGeolocationClasses,
          MapControlGeolocationProps
        >('d1.mapControlGeolocation', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlGeolocation': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const button = host.querySelector('button') as HTMLButtonElement
    expect(button).not.toBeNull()
    expect(button.getAttribute('aria-label')).toBe('My location')
    expect(button.hasAttribute('icon')).toBe(false)
    expect(button.hasAttribute('loading')).toBe(false)
    expect(button.hasAttribute('aria-busy')).toBe(false)

    button.click()
    await nextTick()
    expect(button.getAttribute('aria-busy')).toBe('true')
    expect(button.disabled).toBe(true)

    resolveCoordinates(coordinates)
    await coordinatesPromise
    await Promise.resolve()
    await nextTick()

    expect(geolocation.getCoordinates).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('locate', { coordinates })
    expect(button.hasAttribute('aria-busy')).toBe(false)
    expect(button.disabled).toBe(false)
  })
})
