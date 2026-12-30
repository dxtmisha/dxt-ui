import type { MapCoordinates, MapCoordinateSystem } from '../types/mapsTypes'

/** Krasovsky ellipsoid semi-major axis used by GCJ-02 / Большая полуось эллипсоида Красовского для GCJ-02 */
const KRASOVSKY_AXIS = 6_378_245

/** Krasovsky ellipsoid eccentricity squared / Квадрат эксцентриситета эллипсоида Красовского */
const KRASOVSKY_ECCENTRICITY = 0.006693421622965943

/** Baidu coordinate offset constant / Константа смещения координат Baidu */
const BAIDU_PI = (Math.PI * 3000) / 180

/** Iterations used for high-precision GCJ-02 to WGS-84 inversion / Число итераций точного обратного преобразования GCJ-02 -> WGS-84 */
const GCJ_INVERSE_ITERATIONS = 3

/** Checks whether coordinates are non-finite or lie outside mainland China / Проверяет, выходят ли координаты за пределы материкового Китая */
function isOutsideChina(coordinates: MapCoordinates): boolean {
  if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) {
    return true
  }

  return coordinates.longitude < 72.004
    || coordinates.longitude > 137.8347
    || coordinates.latitude < 0.8293
    || coordinates.latitude > 55.8271
}

/** Transforms relative latitude offset for GCJ-02 / Вычисляет смещение широты для GCJ-02 */
function transformLatitude(longitudeOffset: number, latitudeOffset: number): number {
  let result = -100 + 2 * longitudeOffset + 3 * latitudeOffset
    + 0.2 * latitudeOffset * latitudeOffset
    + 0.1 * longitudeOffset * latitudeOffset
    + 0.2 * Math.sqrt(Math.abs(longitudeOffset))
  result += ((20 * Math.sin(6 * longitudeOffset * Math.PI) + 20 * Math.sin(2 * longitudeOffset * Math.PI)) * 2) / 3
  result += ((20 * Math.sin(latitudeOffset * Math.PI) + 40 * Math.sin((latitudeOffset / 3) * Math.PI)) * 2) / 3
  result += ((160 * Math.sin((latitudeOffset / 12) * Math.PI) + 320 * Math.sin((latitudeOffset * Math.PI) / 30)) * 2) / 3
  return result
}

/** Transforms relative longitude offset for GCJ-02 / Вычисляет смещение долготы для GCJ-02 */
function transformLongitude(longitudeOffset: number, latitudeOffset: number): number {
  let result = 300 + longitudeOffset + 2 * latitudeOffset
    + 0.1 * longitudeOffset * longitudeOffset
    + 0.1 * longitudeOffset * latitudeOffset
    + 0.1 * Math.sqrt(Math.abs(longitudeOffset))
  result += ((20 * Math.sin(6 * longitudeOffset * Math.PI) + 20 * Math.sin(2 * longitudeOffset * Math.PI)) * 2) / 3
  result += ((20 * Math.sin(longitudeOffset * Math.PI) + 40 * Math.sin((longitudeOffset / 3) * Math.PI)) * 2) / 3
  result += ((150 * Math.sin((longitudeOffset / 12) * Math.PI) + 300 * Math.sin((longitudeOffset / 30) * Math.PI)) * 2) / 3
  return result
}

/** Computes GCJ-02 delta vector relative to WGS-84 / Вычисляет вектор смещения GCJ-02 относительно WGS-84 */
function calculateGcjDelta(coordinates: MapCoordinates): MapCoordinates {
  const latitudeOffset = coordinates.latitude - 35
  const longitudeOffset = coordinates.longitude - 105
  let deltaLatitude = transformLatitude(longitudeOffset, latitudeOffset)
  let deltaLongitude = transformLongitude(longitudeOffset, latitudeOffset)
  const radianLatitude = (coordinates.latitude / 180) * Math.PI
  let magic = Math.sin(radianLatitude)
  magic = 1 - KRASOVSKY_ECCENTRICITY * magic * magic
  const sqrtMagic = Math.sqrt(magic)

  deltaLatitude = (deltaLatitude * 180)
    / (((KRASOVSKY_AXIS * (1 - KRASOVSKY_ECCENTRICITY)) / (magic * sqrtMagic)) * Math.PI)
  deltaLongitude = (deltaLongitude * 180)
    / ((KRASOVSKY_AXIS / sqrtMagic) * Math.cos(radianLatitude) * Math.PI)

  return { latitude: deltaLatitude, longitude: deltaLongitude }
}

/**
 * Converts WGS-84 coordinates to GCJ-02 (used by AMap / Gaode in China).
 * Coordinates outside mainland China are returned unchanged.
 *
 * Преобразует координаты WGS-84 в GCJ-02 (используется в AMap / Gaode в Китае).
 * Координаты за пределами материкового Китая возвращаются без изменений.
 * @param coordinates WGS-84 coordinates / координаты WGS-84
 * @returns GCJ-02 coordinates / координаты GCJ-02
 */
export function convertWgs84ToGcj02(coordinates: MapCoordinates): MapCoordinates {
  if (isOutsideChina(coordinates)) {
    return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }

  const delta = calculateGcjDelta(coordinates)
  return {
    latitude: coordinates.latitude + delta.latitude,
    longitude: coordinates.longitude + delta.longitude
  }
}

/**
 * Converts GCJ-02 coordinates back to WGS-84 using iterative fixed-point refinement (sub-millimeter precision).
 * Coordinates outside mainland China are returned unchanged.
 *
 * Преобразует координаты GCJ-02 обратно в WGS-84 методом итерационного уточнения (точность выше миллиметра).
 * Координаты за пределами материкового Китая возвращаются без изменений.
 * @param coordinates GCJ-02 coordinates / координаты GCJ-02
 * @returns WGS-84 coordinates / координаты WGS-84
 */
export function convertGcj02ToWgs84(coordinates: MapCoordinates): MapCoordinates {
  if (isOutsideChina(coordinates)) {
    return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }

  let estimated: MapCoordinates = {
    latitude: coordinates.latitude,
    longitude: coordinates.longitude
  }

  for (let iteration = 0; iteration < GCJ_INVERSE_ITERATIONS; iteration++) {
    const projected = convertWgs84ToGcj02(estimated)
    estimated = {
      latitude: estimated.latitude + (coordinates.latitude - projected.latitude),
      longitude: estimated.longitude + (coordinates.longitude - projected.longitude)
    }
  }

  return estimated
}

/**
 * Converts GCJ-02 coordinates to BD-09 (used by Baidu Maps).
 *
 * Преобразует координаты GCJ-02 в BD-09 (используется в Baidu Maps).
 * @param coordinates GCJ-02 coordinates / координаты GCJ-02
 * @returns BD-09 coordinates / координаты BD-09
 */
export function convertGcj02ToBd09(coordinates: MapCoordinates): MapCoordinates {
  if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) {
    return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }

  const longitude = coordinates.longitude
  const latitude = coordinates.latitude
  const radius = Math.sqrt(longitude * longitude + latitude * latitude)
    + 0.00002 * Math.sin(latitude * BAIDU_PI)
  const theta = Math.atan2(latitude, longitude)
    + 0.000003 * Math.cos(longitude * BAIDU_PI)

  return {
    latitude: radius * Math.sin(theta) + 0.006,
    longitude: radius * Math.cos(theta) + 0.0065
  }
}

/**
 * Converts BD-09 coordinates back to GCJ-02.
 *
 * Преобразует координаты BD-09 обратно в GCJ-02.
 * @param coordinates BD-09 coordinates / координаты BD-09
 * @returns GCJ-02 coordinates / координаты GCJ-02
 */
export function convertBd09ToGcj02(coordinates: MapCoordinates): MapCoordinates {
  if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) {
    return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }

  const shiftedLongitude = coordinates.longitude - 0.0065
  const shiftedLatitude = coordinates.latitude - 0.006
  const radius = Math.sqrt(shiftedLongitude * shiftedLongitude + shiftedLatitude * shiftedLatitude)
    - 0.00002 * Math.sin(shiftedLatitude * BAIDU_PI)
  const theta = Math.atan2(shiftedLatitude, shiftedLongitude)
    - 0.000003 * Math.cos(shiftedLongitude * BAIDU_PI)

  return {
    latitude: radius * Math.sin(theta),
    longitude: radius * Math.cos(theta)
  }
}

/**
 * Converts WGS-84 coordinates to BD-09.
 *
 * Преобразует координаты WGS-84 в BD-09.
 * @param coordinates WGS-84 coordinates / координаты WGS-84
 * @returns BD-09 coordinates / координаты BD-09
 */
export function convertWgs84ToBd09(coordinates: MapCoordinates): MapCoordinates {
  return convertGcj02ToBd09(convertWgs84ToGcj02(coordinates))
}

/**
 * Converts BD-09 coordinates to WGS-84.
 *
 * Преобразует координаты BD-09 в WGS-84.
 * @param coordinates BD-09 coordinates / координаты BD-09
 * @returns WGS-84 coordinates / координаты WGS-84
 */
export function convertBd09ToWgs84(coordinates: MapCoordinates): MapCoordinates {
  return convertGcj02ToWgs84(convertBd09ToGcj02(coordinates))
}

/**
 * Converts coordinates between any supported coordinate reference systems.
 *
 * Преобразует координаты между любыми поддерживаемыми системами координат.
 * @param coordinates input coordinates / входные координаты
 * @param from source coordinate system / исходная система координат
 * @param to target coordinate system / целевая система координат
 * @returns converted coordinates / преобразованные координаты
 */
export function convertCoordinates(
  coordinates: MapCoordinates,
  from: MapCoordinateSystem,
  to: MapCoordinateSystem
): MapCoordinates {
  if (from === to) {
    return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }

  switch (`${from}:${to}` as const) {
    case 'wgs84:gcj02':
      return convertWgs84ToGcj02(coordinates)
    case 'gcj02:wgs84':
      return convertGcj02ToWgs84(coordinates)
    case 'gcj02:bd09':
      return convertGcj02ToBd09(coordinates)
    case 'bd09:gcj02':
      return convertBd09ToGcj02(coordinates)
    case 'wgs84:bd09':
      return convertWgs84ToBd09(coordinates)
    case 'bd09:wgs84':
      return convertBd09ToWgs84(coordinates)
    default:
      return { latitude: coordinates.latitude, longitude: coordinates.longitude }
  }
}
