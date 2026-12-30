import { GeoIntl } from '@dxtmisha/functional'

import type { MapScaleBarResult, MapScaleUnit } from '../../types/mapTypes'

/** Default maximum scale bar width in CSS pixels / Максимальная ширина линейки масштаба по умолчанию в пикселях CSS */
const DEFAULT_MAX_WIDTH_PIXELS = 100

/** Fallback zoom level when non-finite zoom is provided / Резервный уровень масштаба при передаче некорректного значения */
const DEFAULT_ZOOM = 12

/** Equatorial ground resolution in meters per CSS pixel at Web Mercator zoom level 0 / Разрешение на экваторе в метрах на пиксель при масштабе Web Mercator 0 */
const EQUATORIAL_METERS_PER_PIXEL = 156543.03392

/** Conversion factor from meters to international feet / Коэффициент перевода метров в футы */
const FEET_PER_METER = 3.280839895

/** Conversion factor from feet to international statute miles / Количество футов в одной сухопутной миле */
const FEET_PER_MILE = 5280

/** Maximum latitude clamped to avoid degenerate zero cosine near poles / Максимальная широта для предотвращения вырожденного косинуса у полюсов */
const MAX_MERCATOR_LATITUDE = 85.05112878

/** Maximum clamped Web Mercator zoom level / Максимальный уровень масштаба Web Mercator */
const MAX_ZOOM = 24

/** Number of meters in one kilometer / Количество метров в одном километре */
const METERS_PER_KILOMETER = 1000

/**
 * Geodesic scale bar calculation utilities for Web Mercator map projections.
 *
 * Утилиты геодезического расчёта линейки масштаба для проекции Web Mercator.
 */
export class MapScaleMath {
  /**
   * Returns ground resolution in meters per CSS pixel at the specified latitude and zoom level.
   *
   * Возвращает разрешение на местности в метрах на пиксель CSS для указанной широты и масштаба.
   * @param latitude latitude in degrees / широта в градусах
   * @param zoom numeric zoom level / числовой уровень масштаба
   * @returns meters per pixel / метров на пиксель
   */
  static getMetersPerPixel(latitude: number, zoom: number): number {
    const safeLatitude = Number.isFinite(latitude)
      ? Math.max(-MAX_MERCATOR_LATITUDE, Math.min(MAX_MERCATOR_LATITUDE, latitude))
      : 0
    const safeZoom = Number.isFinite(zoom)
      ? Math.max(0, Math.min(MAX_ZOOM, zoom))
      : DEFAULT_ZOOM

    return (EQUATORIAL_METERS_PER_PIXEL * Math.cos((safeLatitude * Math.PI) / 180)) / Math.pow(2, safeZoom)
  }

  /**
   * Rounds a positive distance down to the nearest cartographic step (1, 2, or 5 times a power of 10).
   *
   * Округляет положительное расстояние вниз до ближайшего картографического шага (1, 2 или 5 × 10^n).
   * @param value positive distance / положительное расстояние
   * @returns rounded distance / округлённое расстояние
   */
  static getRoundNumber(value: number): number {
    if (!Number.isFinite(value) || value <= 0) {
      return 1
    }

    const powerOfTen = Math.pow(10, Math.floor(Math.log10(value)))
    const ratio = value / powerOfTen

    if (ratio >= 5) {
      return 5 * powerOfTen
    }

    if (ratio >= 2) {
      return 2 * powerOfTen
    }

    return powerOfTen
  }

  /**
   * Calculates nice rounded ground distance, bar width in pixels, and localized label
   * for a given latitude, zoom level, maximum bar width, and measurement system.
   *
   * Вычисляет округлённое расстояние на местности, ширину шкалы в пикселях и локализованную подпись
   * для указанной широты, уровня масштаба, максимальной ширины шкалы и системы единиц измерения.
   * @param latitude center latitude in degrees / широта центра в градусах
   * @param zoom numeric Web Mercator zoom level / числовой уровень масштаба Web Mercator
   * @param maxWidthPixels maximum bar width in CSS pixels / максимальная ширина линейки в пикселях CSS
   * @param unit measurement system ('metric' or 'imperial') / система единиц измерения ('metric' или 'imperial')
   * @returns calculated scale bar dimensions and formatted label / вычисленные размеры и подпись линейки масштаба
   */
  static calculate(
    latitude: number,
    zoom: number,
    maxWidthPixels: number = DEFAULT_MAX_WIDTH_PIXELS,
    unit: MapScaleUnit = 'metric'
  ): MapScaleBarResult {
    const safeMaxWidth = Number.isFinite(maxWidthPixels) && maxWidthPixels > 0
      ? maxWidthPixels
      : DEFAULT_MAX_WIDTH_PIXELS
    const metersPerPixel = this.getMetersPerPixel(latitude, zoom)
    const maxMeters = metersPerPixel * safeMaxWidth

    if (unit === 'imperial') {
      return this.calculateImperial(maxMeters, metersPerPixel)
    }

    return this.calculateMetric(maxMeters, metersPerPixel)
  }

  /**
   * Calculates imperial scale bar (feet or miles).
   *
   * Вычисляет имперскую линейку масштаба (футы или мили).
   * @param maxMeters maximum representable meters / максимальное отображаемое расстояние в метрах
   * @param metersPerPixel ground resolution in meters per pixel / разрешение в метрах на пиксель
   * @returns scale bar result / результат расчёта линейки масштаба
   */
  protected static calculateImperial(
    maxMeters: number,
    metersPerPixel: number
  ): MapScaleBarResult {
    const maxFeet = maxMeters * FEET_PER_METER
    const geoIntl = GeoIntl.getInstance()

    if (maxFeet >= FEET_PER_MILE) {
      const roundedMiles = this.getRoundNumber(maxFeet / FEET_PER_MILE)
      const meters = (roundedMiles * FEET_PER_MILE) / FEET_PER_METER

      return {
        meters,
        widthPixels: Math.max(1, Math.round(meters / metersPerPixel)),
        label: geoIntl.unit(roundedMiles, 'mile')
      }
    }

    const roundedFeet = this.getRoundNumber(maxFeet)
    const meters = roundedFeet / FEET_PER_METER

    return {
      meters,
      widthPixels: Math.max(1, Math.round(meters / metersPerPixel)),
      label: geoIntl.unit(roundedFeet, 'foot')
    }
  }

  /**
   * Calculates metric scale bar (meters or kilometers).
   *
   * Вычисляет метрическую линейку масштаба (метры или километры).
   * @param maxMeters maximum representable meters / максимальное отображаемое расстояние в метрах
   * @param metersPerPixel ground resolution in meters per pixel / разрешение в метрах на пиксель
   * @returns scale bar result / результат расчёта линейки масштаба
   */
  protected static calculateMetric(
    maxMeters: number,
    metersPerPixel: number
  ): MapScaleBarResult {
    const roundedMeters = this.getRoundNumber(maxMeters)
    const widthPixels = Math.max(1, Math.round(roundedMeters / metersPerPixel))
    const geoIntl = GeoIntl.getInstance()
    const label = roundedMeters >= METERS_PER_KILOMETER
      ? geoIntl.unit(roundedMeters / METERS_PER_KILOMETER, 'kilometer')
      : geoIntl.unit(roundedMeters, 'meter')

    return {
      meters: roundedMeters,
      widthPixels,
      label
    }
  }
}
