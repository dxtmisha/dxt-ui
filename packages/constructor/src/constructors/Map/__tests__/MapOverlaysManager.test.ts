// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import { ErrorCenter } from '@dxtmisha/functional'
import type { MapOverlayHandle, MapViewContract } from '@dxtmisha/maps'

import { MapOverlaysManager } from '../MapOverlaysManager'
import type { MapPropsBasic } from '../props'

afterEach(() => {
  ErrorCenter.reset()
  ErrorCenter.setIsConsole(true)
})

describe('MapOverlaysManager', () => {
  it('tracks handles by composite type:id so matching ids across geometry types never leak on cleanup', () => {
    const polylineRemove = vi.fn()
    const circleRemove = vi.fn()

    const view = {
      isReady: () => true,
      addPolyline: vi.fn((_points, options): MapOverlayHandle => ({
        id: options?.id ?? 'poly',
        remove: polylineRemove
      })),
      addPolygon: vi.fn(),
      addCircle: vi.fn((_center, _radius, options): MapOverlayHandle => ({
        id: options?.id ?? 'circle',
        remove: circleRemove
      }))
    } as unknown as MapViewContract

    const props = reactive<MapPropsBasic>({
      polylines: [
        {
          id: 'zone-1',
          points: [
            { latitude: 16.0, longitude: 108.0 },
            { latitude: 16.1, longitude: 108.1 }
          ]
        }
      ],
      circles: [
        {
          id: 'zone-1',
          center: { latitude: 16.05, longitude: 108.05 },
          radius: 500
        }
      ]
    })

    const manager = new MapOverlaysManager(props, () => view)
    manager.sync()
    manager.clearRendered()

    expect(polylineRemove).toHaveBeenCalledTimes(1)
    expect(circleRemove).toHaveBeenCalledTimes(1)
  })

  it('filters invalid coordinates and non-finite circle radius, and isolates provider errors via ErrorCenter', () => {
    const errorSpy = vi.fn()
    ErrorCenter.setIsConsole(false)
    ErrorCenter.addCallback(errorSpy)

    const validCircleRemove = vi.fn()
    const view = {
      isReady: () => true,
      addPolyline: vi.fn(() => {
        throw new Error('Polyline failed')
      }),
      addPolygon: vi.fn(),
      addCircle: vi.fn((_center, _radius, options): MapOverlayHandle => ({
        id: options?.id ?? 'circle',
        remove: validCircleRemove
      }))
    } as unknown as MapViewContract

    const props = reactive<MapPropsBasic>({
      polylines: [
        {
          id: 'throwing-line',
          points: [
            { latitude: 16.0, longitude: 108.0 },
            { latitude: 16.1, longitude: 108.1 }
          ]
        },
        {
          id: 'nan-line',
          points: [
            { latitude: Number.NaN, longitude: 108.0 },
            { latitude: 16.1, longitude: 108.1 }
          ]
        }
      ],
      polygons: [
        {
          id: 'invalid-poly',
          points: [
            { latitude: 16.0, longitude: 108.0 },
            { latitude: 16.1, longitude: Number.POSITIVE_INFINITY },
            { latitude: 16.2, longitude: 108.2 }
          ]
        }
      ],
      circles: [
        {
          id: 'inf-circle',
          center: { latitude: 16.0, longitude: 108.0 },
          radius: Number.POSITIVE_INFINITY
        },
        {
          id: 'valid-circle',
          center: { latitude: 16.05, longitude: 108.05 },
          radius: 300
        }
      ]
    })

    const manager = new MapOverlaysManager(props, () => view)
    manager.sync()

    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'maps',
      code: 'mapOverlaySync'
    }))
    expect(view.addPolyline).toHaveBeenCalledTimes(1)
    expect(view.addPolygon).not.toHaveBeenCalled()
    expect(view.addCircle).toHaveBeenCalledTimes(1)

    manager.clearRendered()
    expect(validCircleRemove).toHaveBeenCalledTimes(1)
  })
})
