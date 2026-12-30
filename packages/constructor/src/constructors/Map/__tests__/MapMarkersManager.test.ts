// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive } from 'vue'
import { ErrorCenter } from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapMarkerContract,
  MapMarkerOptions,
  MapViewContract
} from '@dxtmisha/maps'

import { MapMarkersManager } from '../MapMarkersManager'
import type { MapPropsBasic } from '../props'

function createMarkerMockView() {
  const records = new Map<string, {
    position: MapCoordinates
    options: MapMarkerOptions
    openPopup: ReturnType<typeof vi.fn<() => void>>
    closePopup: ReturnType<typeof vi.fn<() => void>>
  }>()

  const addMarker = vi.fn(async (position: MapCoordinates, options: MapMarkerOptions = {}) => {
    const id = options.id ?? `marker-${records.size}`
    records.set(id, {
      position,
      options,
      openPopup: vi.fn(),
      closePopup: vi.fn()
    })
    return id
  })

  const updateMarker = vi.fn((id: string, changes: { position?: MapCoordinates, draggable?: boolean }) => {
    const record = records.get(id)
    if (record) {
      if (changes.position) {
        record.position = changes.position
      }
      if (changes.draggable !== undefined) {
        record.options = { ...record.options, draggable: changes.draggable }
      }
    }
    return view
  })

  const removeMarker = vi.fn((id: string) => {
    records.delete(id)
    return view
  })

  const view = {
    isReady: () => true,
    addMarker,
    updateMarker,
    removeMarker,
    getMarker: (id: string): MapMarkerContract | undefined => {
      const record = records.get(id)
      if (!record) {
        return undefined
      }

      return {
        isCreated: () => true,
        getId: () => id,
        getNativeMarker: () => ({}),
        getOptions: () => record.options,
        getPosition: () => record.position,
        setDraggable: () => view.getMarker(id)!,
        setPosition: (position: MapCoordinates) => {
          record.position = position
          return view.getMarker(id)!
        },
        remove: () => {
          records.delete(id)
          return view.getMarker(id)!
        },
        closePopup: () => {
          record.closePopup()
          return view.getMarker(id)!
        },
        create: async () => ({}),
        onClick: () => () => {},
        onDragEnd: () => () => {},
        openPopup: () => {
          record.openPopup()
          return view.getMarker(id)!
        }
      }
    }
  } as unknown as MapViewContract

  return {
    view,
    records,
    addMarker,
    updateMarker,
    removeMarker
  }
}

afterEach(() => {
  ErrorCenter.reset()
  ErrorCenter.setIsConsole(true)
})

describe('MapMarkersManager', () => {
  it('recreates marker when visual options change, closes popup when openPopup flips false, and invokes latest callbacks after position update', async () => {
    const scope = effectScope()
    const props = reactive<MapPropsBasic>({
      markers: [
        {
          id: 'office',
          coordinates: { latitude: 16.05, longitude: 108.2 },
          title: 'Initial Title',
          openPopup: true
        }
      ]
    })
    const mock = createMarkerMockView()
    const emits = vi.fn()
    let manager!: MapMarkersManager

    scope.run(() => {
      manager = new MapMarkersManager(props, () => mock.view, emits)
    })

    await manager.sync()
    expect(mock.addMarker).toHaveBeenCalledTimes(1)
    expect(mock.records.get('office')?.openPopup).toHaveBeenCalledTimes(1)

    // Update position, callback, and close popup without changing visual options -> in-place update
    const updatedClick = vi.fn()
    const nextCoordinates = { latitude: 16.1, longitude: 108.25 }
    props.markers = [
      {
        id: 'office',
        coordinates: nextCoordinates,
        title: 'Initial Title',
        openPopup: false,
        onClick: updatedClick
      }
    ]

    await manager.sync()
    expect(mock.addMarker).toHaveBeenCalledTimes(1)
    expect(mock.updateMarker).toHaveBeenCalledWith('office', {
      position: nextCoordinates,
      draggable: undefined
    })
    expect(mock.records.get('office')?.closePopup).toHaveBeenCalledTimes(1)

    // Triggering click invokes the latest onClick and emits updated coordinates
    mock.records.get('office')?.options.onClick?.()
    expect(updatedClick).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('markerClick', expect.objectContaining({
      id: 'office',
      coordinates: nextCoordinates
    }))

    // Changing visual title must remove and recreate the marker
    props.markers = [
      {
        id: 'office',
        coordinates: nextCoordinates,
        title: 'Updated Title'
      }
    ]

    await manager.sync()
    expect(mock.removeMarker).toHaveBeenCalledWith('office')
    expect(mock.addMarker).toHaveBeenCalledTimes(2)
    expect(mock.records.get('office')?.options.title).toBe('Updated Title')

    scope.stop()
  })

  it('serializes concurrent sync calls so a superseded addMarker cannot remove the latest live marker', async () => {
    const scope = effectScope()
    const props = reactive<MapPropsBasic>({})
    const mock = createMarkerMockView()
    let resolveFirst!: (id: string) => void

    mock.addMarker.mockImplementationOnce((position: MapCoordinates, options: MapMarkerOptions = {}) => {
      return new Promise<string>((resolve) => {
        resolveFirst = (id: string) => {
          mock.records.set(id, {
            position,
            options,
            openPopup: vi.fn(),
            closePopup: vi.fn()
          })
          resolve(id)
        }
      })
    })

    let manager!: MapMarkersManager

    scope.run(() => {
      manager = new MapMarkersManager(props, () => mock.view)
    })

    manager.register('pin', {
      id: 'pin',
      coordinates: { latitude: 16.0, longitude: 108.0 },
      title: 'First'
    })

    // Queue a second update for the same id while the first addMarker is still pending
    manager.register('pin', {
      id: 'pin',
      coordinates: { latitude: 16.5, longitude: 108.5 },
      title: 'Second'
    })

    resolveFirst('pin')
    await manager.sync()

    expect(mock.records.has('pin')).toBe(true)
    expect(mock.records.get('pin')?.options.title).toBe('Second')
    expect(mock.records.get('pin')?.position).toEqual({ latitude: 16.5, longitude: 108.5 })

    scope.stop()
  })

  it('filters non-finite coordinates, deduplicates overlapping prop/slot ids in count, and routes addMarker errors through ErrorCenter', async () => {
    const scope = effectScope()
    const errorSpy = vi.fn()
    ErrorCenter.setIsConsole(false)
    ErrorCenter.addCallback(errorSpy)

    const props = reactive<MapPropsBasic>({
      markers: [
        { id: 'bad', coordinates: { latitude: Number.NaN, longitude: 108.2 } },
        { id: 'shared', coordinates: { latitude: 16.01, longitude: 108.01 } },
        { id: 'good', coordinates: { latitude: 16.02, longitude: 108.02 } }
      ]
    })
    const mock = createMarkerMockView()
    mock.addMarker.mockRejectedValueOnce(new Error('Provider marker failed'))

    let manager!: MapMarkersManager

    scope.run(() => {
      manager = new MapMarkersManager(props, () => mock.view)
    })

    manager.register('shared', {
      id: 'shared',
      coordinates: { latitude: 16.03, longitude: 108.03 }
    })

    // 'bad' filtered, 'shared' deduplicated -> total 2
    expect(manager.count.value).toBe(2)

    await manager.sync()

    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'maps',
      code: 'mapMarkerSync'
    }))
    // Remaining marker still synced despite first marker failure
    expect(mock.records.has('good')).toBe(true)
    expect(mock.records.has('bad')).toBe(false)

    scope.stop()
  })
})
