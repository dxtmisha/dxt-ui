import { MapZoomLevel, type MapZoom } from '../types/mapsTypes'

/** Default Web Mercator zoom presets / Стандартные значения масштаба Web Mercator */
export const DEFAULT_MAP_ZOOM_SCALE: Record<MapZoomLevel, number> = {
  [MapZoomLevel.world]: 1,
  [MapZoomLevel.continent]: 3,
  [MapZoomLevel.country]: 5,
  [MapZoomLevel.region]: 8,
  [MapZoomLevel.city]: 11,
  [MapZoomLevel.district]: 13,
  [MapZoomLevel.street]: 15,
  [MapZoomLevel.building]: 18
}

/** Minimum supported numeric zoom / Минимальный числовой масштаб */
const MIN_MAP_ZOOM = 0

/** Maximum supported numeric zoom / Максимальный числовой масштаб */
const MAX_MAP_ZOOM = 22

/** Clamps a numeric zoom value into [MIN_MAP_ZOOM, MAX_MAP_ZOOM] / Ограничивает масштаб в допустимом диапазоне */
function clampZoom(value: number): number {
  return Math.min(MAX_MAP_ZOOM, Math.max(MIN_MAP_ZOOM, value))
}

/**
 * Converts a semantic zoom level or numeric zoom value into a clamped numeric zoom.
 *
 * Преобразует семантический уровень масштаба или число в ограниченное числовое значение.
 * @param zoom zoom level preset or number / уровень масштаба или число
 * @param scale optional provider-specific zoom scale / необязательная таблица масштабов провайдера
 * @returns numeric zoom level / числовой уровень масштаба
 */
export function resolveMapZoom(
  zoom: MapZoom,
  scale: Record<MapZoomLevel, number> = DEFAULT_MAP_ZOOM_SCALE
): number {
  if (typeof zoom === 'number') {
    const numeric = Number.isFinite(zoom)
      ? zoom
      : (scale[MapZoomLevel.city] ?? DEFAULT_MAP_ZOOM_SCALE[MapZoomLevel.city])
    return clampZoom(numeric)
  }

  const preset = scale[zoom] ?? DEFAULT_MAP_ZOOM_SCALE[zoom] ?? DEFAULT_MAP_ZOOM_SCALE[MapZoomLevel.city]
  return clampZoom(preset)
}
