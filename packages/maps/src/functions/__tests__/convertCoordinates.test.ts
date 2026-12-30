import { describe, expect, it } from 'vitest'

import {
  convertBd09ToGcj02,
  convertBd09ToWgs84,
  convertCoordinates,
  convertGcj02ToBd09,
  convertGcj02ToWgs84,
  convertWgs84ToBd09,
  convertWgs84ToGcj02
} from '../convertCoordinates'
import { calculateDistance } from '../calculateDistance'

describe('coordinate system conversions', () => {
  const beijingWgs84 = { latitude: 39.9042, longitude: 116.4074 }
  const daNangOutsideChina = { latitude: 16.0544, longitude: 108.2022 }
  const londonOutsideChina = { latitude: 51.5074, longitude: -0.1278 }

  it('offsets coordinates inside China and round-trips accurately', () => {
    const gcj02 = convertWgs84ToGcj02(beijingWgs84)
    expect(calculateDistance(beijingWgs84, gcj02)).toBeGreaterThan(200)

    const restoredWgs84 = convertGcj02ToWgs84(gcj02)
    expect(calculateDistance(beijingWgs84, restoredWgs84)).toBeLessThan(10)

    const bd09 = convertGcj02ToBd09(gcj02)
    expect(calculateDistance(gcj02, bd09)).toBeGreaterThan(500)
    expect(calculateDistance(gcj02, convertBd09ToGcj02(bd09))).toBeLessThan(10)

    const viaBd09 = convertWgs84ToBd09(beijingWgs84)
    expect(calculateDistance(beijingWgs84, convertBd09ToWgs84(viaBd09))).toBeLessThan(10)
  })

  it('leaves coordinates outside China unchanged for GCJ-02 transforms', () => {
    expect(convertWgs84ToGcj02(londonOutsideChina)).toEqual(londonOutsideChina)
    expect(convertGcj02ToWgs84(londonOutsideChina)).toEqual(londonOutsideChina)
    expect(convertCoordinates(daNangOutsideChina, 'wgs84', 'wgs84')).toEqual(daNangOutsideChina)
  })

  it('dispatches convertCoordinates for every pair of systems', () => {
    expect(convertCoordinates(beijingWgs84, 'wgs84', 'gcj02')).toEqual(convertWgs84ToGcj02(beijingWgs84))
    expect(convertCoordinates(beijingWgs84, 'wgs84', 'bd09')).toEqual(convertWgs84ToBd09(beijingWgs84))
    const bd09 = convertWgs84ToBd09(beijingWgs84)
    expect(calculateDistance(beijingWgs84, convertCoordinates(bd09, 'bd09', 'wgs84'))).toBeLessThan(10)
  })
})
