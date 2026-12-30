import {
  ErrorCenter,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { MapCoordinates } from '../types/mapsTypes'

/**
 * Asks the browser geolocation for the coordinates of the user.
 *
 * Запрашивает у геолокации браузера координаты пользователя.
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @param options optional browser position options / необязательные параметры геолокации браузера
 * @returns coordinates, if the browser provides them / координаты, если браузер их отдаёт
 */
export async function requestBrowserCoordinates(
  errorCenter: ErrorCenterInstance = ErrorCenter.getItem(),
  options?: PositionOptions
): Promise<MapCoordinates | undefined> {
  if (!isDomRuntime() || !navigator.geolocation) {
    return undefined
  }

  return new Promise((resolve) => {
    try {
      navigator.geolocation.getCurrentPosition(
        position => resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }),
        (error) => {
          errorCenter.on({ group: 'maps', code: 'geolocation', details: error })
          resolve(undefined)
        },
        options
      )
    } catch (error) {
      errorCenter.on({ group: 'maps', code: 'geolocation', details: error })
      resolve(undefined)
    }
  })
}
