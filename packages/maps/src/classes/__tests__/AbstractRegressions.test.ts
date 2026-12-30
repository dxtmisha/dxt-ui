import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter, Geo } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { PlaceRules } from '../abstract/PlaceRules'
import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'
import { MapProvider, type MapCoordinates, type MapMarkerOptions } from '../../types/mapsTypes'

class DeferredLoader extends MapLoaderAbstract<string> {
  public resolveSdk?: (value: string) => void

  protected getProviderName(): MapProvider {
    return MapProvider.google
  }

  protected initSdk(): Promise<string> {
    return new Promise((resolve) => {
      this.resolveSdk = resolve
    })
  }
}

class DeferredMarker extends MapMarkerAbstract<object, { position: MapCoordinates, draggable: boolean, removed: boolean }> {
  public resolveNative?: () => void
  public nativeRef = { position: { latitude: 0, longitude: 0 }, draggable: false, removed: false }

  protected updateDraggable(marker: { draggable: boolean }, draggable: boolean): void {
    marker.draggable = draggable
  }

  protected updateMarker(marker: { position: MapCoordinates }, position: MapCoordinates): void {
    marker.position = position
  }

  protected createMarker(
    _map: object,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<{ position: MapCoordinates, draggable: boolean, removed: boolean }> {
    this.nativeRef = { position, draggable: Boolean(options.draggable), removed: false }
    return new Promise((resolve) => {
      this.resolveNative = () => resolve(this.nativeRef)
    })
  }

  protected destroyMarker(marker: { removed: boolean }): void {
    marker.removed = true
  }
}

class DeferredMarkerCollection extends MapMarkerCollectionAbstract<object, DeferredMarker> {
  public createdItems: DeferredMarker[] = []

  protected createItem(
    id: string,
    map: object,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): DeferredMarker {
    const marker = new DeferredMarker(id, map, position, options)
    this.createdItems.push(marker)
    return marker
  }
}

describe('concurrency and edge-case regressions (abstract classes)', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('prevents stale in-flight MapLoaderAbstract.load() from resurrecting SDK after reset()', async () => {
    const fakeDocument = { getElementById: () => null }
    vi.stubGlobal('window', { document: fakeDocument })
    vi.stubGlobal('document', fakeDocument)

    const loader = new DeferredLoader({ apiKey: 'valid-key' })
    const firstLoad = loader.load()
    loader.reset()
    loader.resolveSdk?.('stale-sdk')
    await firstLoad

    expect(loader.isLoaded()).toBe(false)
  })

  it('cancels pending marker addition when collection reset() runs before create() finishes', async () => {
    const collection = new DeferredMarkerCollection({})
    const addPromise = collection.add({ latitude: 16, longitude: 108 }, { id: 'pin-1' })

    collection.reset()
    collection.createdItems[0].resolveNative?.()
    const id = await addPromise

    expect(id).toBeUndefined()
    expect(collection.getSize()).toBe(0)
    expect(collection.createdItems[0].nativeRef.removed).toBe(true)
  })

  it('syncs setDraggable() called while native marker creation is still pending', async () => {
    const marker = new DeferredMarker('m-1', {}, { latitude: 16, longitude: 108 }, { draggable: false })
    const createPromise = marker.create()
    marker.setDraggable(true)
    marker.resolveNative?.()
    await createPromise

    expect(marker.nativeRef.draggable).toBe(true)
  })

  it('matches countryCode case-insensitively and deduplicates secondary country codes in PlaceRules', async () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('vn')

    const rules = new PlaceRules<unknown, OpenStreetMapPlace>([
      {
        userCountryCode: 'VN',
        secondaryCountries: [
          { countryCode: 'vn', secondaryCountryCodes: ['vn', 'la', 'LA'] }
        ],
        rules: [
          {
            countryCode: 'vn',
            override: { city: 'Normalized' }
          }
        ]
      }
    ])

    expect(rules.getSecondaryCountryCodes('vn')).toEqual(['VN', 'LA'])

    const place = new OpenStreetMapPlace({
      osm_type: 'node',
      osm_id: 1,
      address: { country_code: 'vn', city: 'Old' }
    }, 'en')

    await rules.apply(place)
    expect(place.getCity()).toBe('Normalized')
  })
})
