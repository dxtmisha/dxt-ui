import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { MapGeolocation } from '../abstract/MapGeolocation'
import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'
import type { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'

describe('MapGeolocation', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    ErrorCenter.reset()
  })

  it('deduplicates concurrent getCoordinates calls, resolves places and watches updates', async () => {
    const getCurrentPosition = vi.fn((success: PositionCallback) => {
      setTimeout(() => {
        success({ coords: { latitude: 16.0544, longitude: 108.2022 } } as GeolocationPosition)
      }, 10)
    })

    let watchCallback: PositionCallback | undefined
    const watchPosition = vi.fn((success: PositionCallback) => {
      watchCallback = success
      return 77
    })
    const clearWatch = vi.fn()

    const fakeDocument = { getElementById: () => null }
    vi.stubGlobal('window', { document: fakeDocument })
    vi.stubGlobal('document', fakeDocument)
    vi.stubGlobal('location', { href: 'https://localhost/' })
    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition, watchPosition, clearWatch }
    })

    const mockService = {
      reverseGeocode: vi.fn(async () => new OpenStreetMapPlace({
        osm_type: 'node',
        osm_id: 99,
        address: { city: 'Da Nang', country_code: 'vn' }
      }, 'en'))
    } as unknown as PlacesServiceAbstract<unknown, OpenStreetMapPlace>

    const geolocation = new MapGeolocation(mockService, ErrorCenter.getItem())
    expect(geolocation.isSupported()).toBe(true)

    const [first, second] = await Promise.all([
      geolocation.getCoordinates(),
      geolocation.getCoordinates()
    ])
    expect(first).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(second).toEqual(first)
    expect(getCurrentPosition).toHaveBeenCalledTimes(1)

    const place = await geolocation.getPlace()
    expect(place?.getCity()).toBe('Da Nang')

    const updates: unknown[] = []
    const stop = geolocation.watchPosition(coordinates => updates.push(coordinates))
    watchCallback?.({ coords: { latitude: 21.0285, longitude: 105.8542 } } as GeolocationPosition)
    expect(updates).toEqual([{ latitude: 21.0285, longitude: 105.8542 }])

    stop()
    expect(clearWatch).toHaveBeenCalledWith(77)

    geolocation.reset()
  })
})
