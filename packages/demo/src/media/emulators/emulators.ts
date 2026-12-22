import {
  ApiResponseEmulator,
  type ApiResponseEmulatorList
} from '@dxtmisha/functional-basic'

import { cmsEmulators } from './cms/cmsEmulators'

/** Master list of API response emulators for demo pages / Главный список эмуляторов ответов API для демо-страниц */
export const emulatorsList: ApiResponseEmulatorList = [
  ...cmsEmulators
]

/**
 * Registers all demo API response emulators and exposes window controls.
 *
 * Регистрирует все демо-эмуляторы ответов API и включает управление через `window.__apiResponseEmulator`.
 */
export function registerEmulators(): void {
  ApiResponseEmulator.add(emulatorsList)
  ApiResponseEmulator.registerWindow()
}
