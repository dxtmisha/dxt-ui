import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { GoogleMapLoader } from '../google/GoogleMapLoader'
import { OpenStreetMapLoader } from '../osm/OpenStreetMapLoader'
import { MapProvider } from '../../types/mapsTypes'

vi.mock('@googlemaps/js-api-loader', () => {
  throw new Error('Cannot find package')
})

class InspectableGoogleMapLoader extends GoogleMapLoader {
  exposeInitSdk() {
    return this.initSdk()
  }
}

describe('MapLoaderAbstract and provider loaders', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.unstubAllGlobals()
  })

  it('rejects GoogleMapLoader when optional peer package is unavailable', async () => {
    const loader = new InspectableGoogleMapLoader({ apiKey: 'test' })

    expect(loader.getProvider()).toBe(MapProvider.google)
    await expect(loader.exposeInitSdk()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Failed to load "@googlemaps/js-api-loader". Make sure it is installed: npm install @googlemaps/js-api-loader'
    })
  })

  it('rejects loading outside a browser runtime', async () => {
    const loader = new OpenStreetMapLoader()
    expect(loader.getProvider()).toBe(MapProvider.openStreetMap)

    await expect(loader.load()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Maps SDK can only be loaded in a browser'
    })
  })

  it('rejects loading when a required API key is missing in browser runtime', async () => {
    const fakeDocument = { querySelectorAll: () => [], head: { appendChild: vi.fn() } }
    vi.stubGlobal('window', { document: fakeDocument })
    vi.stubGlobal('document', fakeDocument)

    const loader = new GoogleMapLoader({ apiKey: '' })
    await expect(loader.load()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'API key is required for map provider "google"'
    })
  })

  it('allows OpenStreetMapLoader without API key and reuses window.L', async () => {
    const fakeLeaflet = { map: vi.fn() }
    const fakeDocument = { querySelectorAll: () => [], head: { appendChild: vi.fn() } }
    vi.stubGlobal('window', { L: fakeLeaflet, document: fakeDocument })
    vi.stubGlobal('document', fakeDocument)

    const loader = new OpenStreetMapLoader()
    const sdk = await loader.load()

    expect(sdk).toBe(fakeLeaflet)
    expect(loader.isLoaded()).toBe(true)

    loader.reset()
    expect(loader.isLoaded()).toBe(false)
  })
})
