import { describe, expect, it } from 'vitest'

import { calculateBounds } from '../calculateBounds'
import { calculateDistance } from '../calculateDistance'
import { createCirclePolygon } from '../createCirclePolygon'
import { formatCoordinates } from '../formatCoordinates'
import { getBoundsCenter } from '../getBoundsCenter'
import { isPointInBounds } from '../isPointInBounds'
import { isPointInPolygon } from '../isPointInPolygon'
import { isSafeMapUrl } from '../isSafeMapUrl'
import { isValidCoordinates } from '../isValidCoordinates'
import { resolveMapZoom } from '../resolveMapZoom'
import { MapZoomLevel } from '../../types/mapsTypes'

describe('geometry and utility functions', () => {
  it('calculates Haversine distance accurately', () => {
    const daNang = { latitude: 16.0544, longitude: 108.2022 }
    const hoChiMinh = { latitude: 10.8231, longitude: 106.6297 }

    expect(calculateDistance(daNang, daNang)).toBe(0)
    const distance = calculateDistance(daNang, hoChiMinh)
    expect(distance).toBeGreaterThan(600_000)
    expect(distance).toBeLessThan(615_000)
  })

  it('computes bounds and center including antimeridian crossings', () => {
    expect(calculateBounds([])).toBeUndefined()

    const bounds = calculateBounds([
      { latitude: 10, longitude: 106 },
      { latitude: 21, longitude: 108 },
      { latitude: 16, longitude: 105 }
    ])

    expect(bounds).toEqual({
      northeast: { latitude: 21, longitude: 108 },
      southwest: { latitude: 10, longitude: 105 }
    })
    expect(getBoundsCenter(bounds!)).toEqual({ latitude: 15.5, longitude: 106.5 })

    const antimeridian = {
      southwest: { latitude: -10, longitude: 170 },
      northeast: { latitude: 10, longitude: -170 }
    }
    expect(getBoundsCenter(antimeridian)).toEqual({ latitude: 0, longitude: 180 })
    expect(isPointInBounds({ latitude: 0, longitude: 175 }, antimeridian)).toBe(true)
    expect(isPointInBounds({ latitude: 0, longitude: -175 }, antimeridian)).toBe(true)
    expect(isPointInBounds({ latitude: 0, longitude: 0 }, antimeridian)).toBe(false)
  })

  it('evaluates point-in-polygon using ray casting', () => {
    const square = [
      { latitude: 0, longitude: 0 },
      { latitude: 0, longitude: 10 },
      { latitude: 10, longitude: 10 },
      { latitude: 10, longitude: 0 }
    ]

    expect(isPointInPolygon({ latitude: 5, longitude: 5 }, square)).toBe(true)
    expect(isPointInPolygon({ latitude: 15, longitude: 5 }, square)).toBe(false)
    expect(isPointInPolygon({ latitude: 5, longitude: 5 }, square.slice(0, 2))).toBe(false)
  })

  it('validates coordinates and safe map URLs', () => {
    expect(isValidCoordinates({ latitude: 16.05, longitude: 108.2 })).toBe(true)
    expect(isValidCoordinates({ latitude: 91, longitude: 0 })).toBe(false)
    expect(isValidCoordinates({ latitude: 0, longitude: 181 })).toBe(false)
    expect(isValidCoordinates({ latitude: Number.NaN, longitude: 0 })).toBe(false)
    expect(isValidCoordinates(null)).toBe(false)

    expect(isSafeMapUrl('https://example.com/icon.png')).toBe(true)
    expect(isSafeMapUrl('http://example.com/icon.png')).toBe(true)
    expect(isSafeMapUrl('/assets/pin.svg')).toBe(true)
    expect(isSafeMapUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(true)
    expect(isSafeMapUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeMapUrl('//evil.example.com/pin.png')).toBe(false)
    expect(isSafeMapUrl('')).toBe(false)
  })

  it('formats coordinates, resolves zoom and builds circle polygons', () => {
    expect(formatCoordinates({ latitude: 16.05441234, longitude: 108.20229876 }, 4))
      .toBe('16.0544, 108.2023')
    expect(resolveMapZoom(MapZoomLevel.city)).toBe(11)
    expect(resolveMapZoom(MapZoomLevel.district)).toBe(13)
    expect(resolveMapZoom(25)).toBe(22)
    expect(resolveMapZoom(-3)).toBe(0)
    expect(resolveMapZoom(Number.NaN)).toBe(11)

    const center = { latitude: 16.0544, longitude: 108.2022 }
    const ring = createCirclePolygon(center, 1000, 16)
    expect(ring).toHaveLength(17)
    expect(ring[0].latitude).toBeCloseTo(ring[16].latitude, 6)
    expect(calculateDistance(center, ring[0])).toBeCloseTo(1000, 0)
  })
})
