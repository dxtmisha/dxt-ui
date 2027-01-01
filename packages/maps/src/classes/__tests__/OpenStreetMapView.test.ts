// @vitest-environment jsdom
import { describe, expect, it, onTestFinished, vi } from 'vitest'

import { OpenStreetMapLoader } from '../osm/OpenStreetMapLoader'
import { OpenStreetMapView } from '../osm/OpenStreetMapView'
import type { OpenStreetMapLoaderOptions, OpenStreetMapSdk } from '../../types/openStreetMapTypes'

/**
 * Render the view with a local stand-in for Leaflet's HTML attribution control.
 * @param options tile provider overrides
 * @returns map view and the active layer's credits
 */
async function renderMap(options: OpenStreetMapLoaderOptions = {}): Promise<{
  view: OpenStreetMapView
  credits: HTMLElement
}> {
  const credits = document.createElement('div')
  const loader = new OpenStreetMapLoader(options)
  const sdk = {
    map: () => ({ on: vi.fn(), off: vi.fn(), remove: vi.fn() }),
    tileLayer: (_url: string, settings: Record<string, unknown>) => ({
      addTo() {
        credits.innerHTML = String(settings.attribution)
        return this
      },
      remove(): void {
        credits.replaceChildren()
      }
    })
  } as unknown as OpenStreetMapSdk
  vi.spyOn(loader, 'load').mockResolvedValue(sdk)
  const view = new OpenStreetMapView(loader, document.createElement('div'), {
    center: { latitude: 16.0544, longitude: 108.2022 },
    showMainMarker: false
  })
  onTestFinished(() => {
    view.destroy()
  })
  await view.render()
  return { view, credits }
}

describe('OpenStreetMapView attribution', () => {
  it('switches credits with the active layer and removes them on destroy', async () => {
    const { view, credits } = await renderMap()
    expect(credits.querySelector('a')?.href).toBe('https://www.openstreetmap.org/copyright')
    expect(credits.textContent).toContain('© OpenStreetMap contributors')

    for (const type of ['satellite', 'hybrid'] as const) {
      view.setMapType(type)
      expect(credits.textContent).toContain('Powered by Esri')
      expect(credits.querySelector('a')?.hostname).toBe('www.esri.com')
      expect(credits.textContent).toContain('Esri, Vantor, Earthstar Geographics, and the GIS User Community')
      expect(credits.textContent).not.toContain('OpenStreetMap')
    }

    view.setMapType('terrain')
    expect(credits.textContent).not.toContain('Esri')
    expect(credits.textContent).toContain('SRTM, Sonny')
    expect(credits.querySelector('a[href="https://www.openstreetmap.org/copyright"]')).toBeTruthy()
    expect(credits.querySelector('a[href="https://opentopomap.org/"]')).toBeTruthy()
    expect(credits.querySelector('a[href^="https://creativecommons.org/licenses/by-sa/"]')).toBeTruthy()

    view.setMapType('roadmap')
    expect(credits.textContent).not.toContain('OpenTopoMap')
    view.destroy()
    expect(credits.textContent).toBe('')
  })

  it('escapes custom credits and retains provider links on built-in layers', async () => {
    const attribution = '<img src=x onerror="alert(1)"> & Maps'
    const { view, credits } = await renderMap({
      tileUrl: 'https://example.org/{z}/{x}/{y}.png',
      attribution
    })
    expect(credits.textContent).toBe(attribution)
    expect(credits.children.length).toBe(0)
    view.setMapType('satellite')
    expect(credits.textContent).toContain('Powered by Esri')
    expect(credits.textContent).toContain(attribution)
    expect(credits.querySelector('img')).toBeNull()
  })

  it('keeps the OSM credit when an unsafe custom URL falls back to the default', async () => {
    const { credits } = await renderMap({ tileUrl: 'javascript:invalid', attribution: '  ' })
    expect(credits.querySelector('a')?.href).toBe('https://www.openstreetmap.org/copyright')
  })

  it('uses the actual source when a layer is assigned a different built-in template', async () => {
    const { view, credits } = await renderMap({
      tileUrls: { hybrid: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png' }
    })
    view.setMapType('hybrid')
    expect(credits.textContent).toBe('© OpenStreetMap contributors')
  })
})
