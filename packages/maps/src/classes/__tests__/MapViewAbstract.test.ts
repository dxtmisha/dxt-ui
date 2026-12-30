import { describe, expect, it, vi } from 'vitest'

import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { MapViewAbstract } from '../abstract/MapViewAbstract'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapMarkerOptions,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapType,
  MapViewportState,
  MapZoom
} from '../../types/mapsTypes'

interface FakeMap {
  center: MapCoordinates
  zoom: MapZoom
  mapType: MapType
  destroyed: boolean
  resized: boolean
  lastBounds?: MapBounds
  click?: (coordinates: MapCoordinates) => void
  moveEnd?: (state: MapViewportState) => void
  zoomChange?: (zoom: number) => void
}

interface FakeNativeMarker {
  position: MapCoordinates
  draggable: boolean
  removed: boolean
}

class FakeMarker extends MapMarkerAbstract<FakeMap, FakeNativeMarker> {
  protected updateDraggable(marker: FakeNativeMarker, draggable: boolean): void {
    marker.draggable = draggable
  }

  protected updateMarker(marker: FakeNativeMarker, position: MapCoordinates): void {
    marker.position = position
  }

  protected async createMarker(
    _map: FakeMap,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<FakeNativeMarker> {
    return { position, draggable: Boolean(options.draggable), removed: false }
  }

  protected destroyMarker(marker: FakeNativeMarker): void {
    marker.removed = true
  }
}

class FakeMarkerCollection extends MapMarkerCollectionAbstract<FakeMap, FakeMarker> {
  protected createItem(
    id: string,
    map: FakeMap,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): FakeMarker {
    return new FakeMarker(id, map, position, options)
  }
}

class FakeMapView extends MapViewAbstract<FakeMap, FakeMarker> {
  public readonly removedOverlays: string[] = []

  protected updateCenter(map: FakeMap, center: MapCoordinates): void {
    map.center = center
  }

  protected updateMapType(map: FakeMap, mapType: MapType): void {
    map.mapType = mapType
  }

  protected updateZoom(map: FakeMap, zoom: MapZoom): void {
    map.zoom = zoom
  }

  protected applyFitBounds(map: FakeMap, bounds: MapBounds, _padding: Required<MapPadding>): void {
    map.lastBounds = bounds
  }

  protected applyResize(map: FakeMap): void {
    map.resized = true
  }

  protected bindClick(map: FakeMap, listener: (coordinates: MapCoordinates) => void): () => void {
    map.click = listener
    return () => {
      map.click = undefined
    }
  }

  protected bindMoveEnd(map: FakeMap, listener: (state: MapViewportState) => void): () => void {
    map.moveEnd = listener
    return () => {
      map.moveEnd = undefined
    }
  }

  protected bindZoomChange(map: FakeMap, listener: (zoom: number) => void): () => void {
    map.zoomChange = listener
    return () => {
      map.zoomChange = undefined
    }
  }

  protected createCircle(
    _map: FakeMap,
    id: string,
    _center: MapCoordinates,
    _radiusMeters: number,
    _options: MapCircleOptions
  ): MapOverlayHandle {
    return {
      id,
      remove: (): void => {
        this.removedOverlays.push(id)
      }
    }
  }

  protected async createMap(_element: HTMLElement, center: MapCoordinates, zoom: MapZoom): Promise<FakeMap> {
    return { center, zoom, mapType: this.mapType, destroyed: false, resized: false }
  }

  protected createMarkers(map: FakeMap): FakeMarkerCollection {
    return new FakeMarkerCollection(map)
  }

  protected createPolygon(
    _map: FakeMap,
    id: string,
    _points: readonly MapCoordinates[],
    _options: MapPolygonOptions
  ): MapOverlayHandle {
    return {
      id,
      remove: (): void => {
        this.removedOverlays.push(id)
      }
    }
  }

  protected createPolyline(
    _map: FakeMap,
    id: string,
    _points: readonly MapCoordinates[],
    _options: MapPolylineOptions
  ): MapOverlayHandle {
    return {
      id,
      remove: (): void => {
        this.removedOverlays.push(id)
      }
    }
  }

  protected destroyMap(map: FakeMap): void {
    map.destroyed = true
  }
}

describe('MapViewAbstract', () => {
  it('supports camera controls, markers, overlays, events and clean destroy', async () => {
    const element = { replaceChildren: vi.fn() } as unknown as HTMLElement
    const view = new FakeMapView(element, {
      center: { latitude: 16.0544, longitude: 108.2022 },
      zoom: 12
    })

    await view.render()
    expect(view.isReady()).toBe(true)
    expect(view.getMainMarker()?.getId()).toBe('main')

    const clickListener = vi.fn()
    const unsubscribeClick = view.onClick(clickListener)
    view.getMap()?.click?.({ latitude: 16.1, longitude: 108.3 })
    expect(clickListener).toHaveBeenCalledWith({ coordinates: { latitude: 16.1, longitude: 108.3 } })
    expect(view.getMainMarker()?.getPosition()).toEqual({ latitude: 16.1, longitude: 108.3 })

    unsubscribeClick()
    view.getMap()?.click?.({ latitude: 16.2, longitude: 108.4 })
    expect(clickListener).toHaveBeenCalledTimes(1)

    const markerId = await view.addMarker({ latitude: 16.06, longitude: 108.22 }, { id: 'pin-1' })
    expect(markerId).toBe('pin-1')
    view.updateMarker('pin-1', { position: { latitude: 16.07, longitude: 108.25 }, draggable: true })
    expect(view.getMarker('pin-1')?.getPosition()).toEqual({ latitude: 16.07, longitude: 108.25 })

    view.zoomIn(2)
    expect(view.getZoomNumber()).toBe(14)
    view.zoomOut(1)
    expect(view.getZoomNumber()).toBe(13)
    view.setMapType('satellite')
    expect(view.getMapType()).toBe('satellite')
    view.resize()
    expect(view.getMap()?.resized).toBe(true)

    view.fitMarkers(20)
    expect(view.getMap()?.lastBounds).toBeDefined()

    const line = view.addPolyline([{ latitude: 16, longitude: 108 }, { latitude: 16.1, longitude: 108.1 }], { id: 'line-1' })
    const polygon = view.addPolygon([{ latitude: 16, longitude: 108 }, { latitude: 16.1, longitude: 108 }, { latitude: 16.1, longitude: 108.1 }], { id: 'poly-1' })
    const circle = view.addCircle({ latitude: 16, longitude: 108 }, 500, { id: 'circle-1' })
    expect(line?.id).toBe('line-1')
    expect(polygon?.id).toBe('poly-1')
    expect(circle?.id).toBe('circle-1')

    view.clearMarkers()
    expect(view.getMarker('pin-1')).toBeUndefined()
    expect(view.getMainMarker()).toBeDefined()

    const mapRef = view.getMap()
    view.destroy()
    expect(mapRef?.destroyed).toBe(true)
    expect(view.removedOverlays).toEqual(['line-1', 'poly-1', 'circle-1'])
    expect(view.isReady()).toBe(false)
  })
})
