import { DEFAULT_CMS_BASE_PATH } from '../types/cmsUserTypes'

/**
 * Global configuration for the CMS API base path prefix.
 * Allows reading, updating, and resetting the base URL used by CMS composables.
 *
 * Глобальная конфигурация базового префикса пути CMS API.
 * Позволяет получать, изменять и сбрасывать базовый URL, используемый в composables CMS.
 */
export class CmsApiPath {
  /** CMS API base path / Базовый путь CMS API */
  protected static path: string = DEFAULT_CMS_BASE_PATH

  /**
   * Returns the current CMS API base path.
   *
   * Возвращает текущий базовый путь CMS API.
   * @returns Current base path / Текущий базовый путь
   */
  static get(): string {
    return this.path
  }

  /**
   * Builds a full CMS API endpoint path using the current base path.
   *
   * Формирует полный путь точки CMS API с учётом текущего базового пути.
   * @param endpoint Endpoint path starting with `/` / Путь конечной точки, начинающийся с `/`
   * @returns Full API path / Полный путь API
   */
  static getUrl(endpoint: string): string {
    return `${this.path}${endpoint}`
  }

  /**
   * Updates the CMS API base path.
   *
   * Обновляет базовый путь CMS API.
   * @param path New base path / Новый базовый путь
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static set(path: string): typeof CmsApiPath {
    this.path = path

    return this
  }

  /**
   * Resets the CMS API base path to `DEFAULT_CMS_BASE_PATH`.
   *
   * Сбрасывает базовый путь CMS API к `DEFAULT_CMS_BASE_PATH`.
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static reset(): typeof CmsApiPath {
    this.path = DEFAULT_CMS_BASE_PATH

    return this
  }
}
