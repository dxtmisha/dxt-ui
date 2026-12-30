import type { MapCoordinates } from '../types/mapsTypes'

/**
 * Checks whether a point is located inside a polygon using the ray-casting algorithm.
 * Returns false if the polygon has fewer than three vertices.
 *
 * Проверяет, находится ли точка внутри многоугольника методом трассировки луча.
 * Возвращает false, если у многоугольника меньше трёх вершин.
 * @param point point to test / проверяемая точка
 * @param polygon vertices of the polygon / вершины многоугольника
 * @returns true if the point is inside the polygon / true, если точка внутри многоугольника
 */
export function isPointInPolygon(
  point: MapCoordinates,
  polygon: readonly MapCoordinates[]
): boolean {
  const count = polygon.length

  if (count < 3) {
    return false
  }

  let inside = false

  for (let currentIndex = 0, previousIndex = count - 1; currentIndex < count; previousIndex = currentIndex++) {
    const current = polygon[currentIndex]
    const previous = polygon[previousIndex]

    const crossesLatitude = (current.latitude > point.latitude) !== (previous.latitude > point.latitude)

    if (!crossesLatitude) {
      continue
    }

    const intersectLongitude = (
      (previous.longitude - current.longitude) * (point.latitude - current.latitude)
    ) / (previous.latitude - current.latitude) + current.longitude

    if (point.longitude < intersectLongitude) {
      inside = !inside
    }
  }

  return inside
}
