import { isPrototypeKey } from '@dxtmisha/functional'

import { cmsApiPathList } from '../media/cmsApiPathList'
import {
  type CmsApiPathList,
  DEFAULT_CMS_BASE_PATH
} from '../types/cmsApiPathTypes'

/**
 * Global configuration for the CMS API base path prefix and endpoint code-to-URL map.
 * Allows reading, overriding, and resetting the base URL and endpoint paths used by CMS composables.
 *
 * Глобальная конфигурация базового префикса пути CMS API и карты соответствия кодов конечных точек их URL.
 * Позволяет получать, переопределять и сбрасывать базовый URL и пути конечных точек, используемые в composables CMS.
 */
export class CmsApiPath {
  /** CMS API base path / Базовый путь CMS API */
  protected static path: string = DEFAULT_CMS_BASE_PATH

  /** Map of endpoint codes to relative URLs / Карта кодов конечных точек к относительным URL */
  protected static list: CmsApiPathList = { ...cmsApiPathList }

  /**
   * Returns the current CMS API base path.
   *
   * Возвращает текущий базовый путь CMS API.
   * @returns Current base path / Текущий базовый путь
   */
  static getBasePath(): string {
    return this.path
  }

  /**
   * Returns the relative endpoint path for the given code, falling back to the input value.
   *
   * Возвращает относительный путь конечной точки по коду или исходное значение, если код не зарегистрирован.
   * @param code Endpoint code or relative path / Код конечной точки или относительный путь
   * @returns Relative endpoint path / Относительный путь конечной точки
   */
  static getPath(code: string): string {
    return Object.hasOwn(this.list, code) ? this.list[code] : code
  }

  /**
   * Builds a full CMS API endpoint URL using the current base path and endpoint map,
   * normalizing boundary slashes and preserving absolute HTTP(S) endpoint URLs.
   *
   * Формирует полный URL конечной точки CMS API с учётом текущего базового пути и карты путей,
   * нормализуя граничные слэши и сохраняя абсолютные HTTP(S) URL без изменений.
   * @param code Endpoint code or relative/absolute path / Код конечной точки либо относительный/абсолютный путь
   * @returns Full API URL / Полный URL API
   */
  static getUrl(code: string): string {
    const endpointPath = this.getPath(code)

    if (/^https?:\/\//i.test(endpointPath)) {
      return endpointPath
    }

    const normalizedBase = this.path.replace(/\/+$/, '')
    const normalizedEndpoint = endpointPath.replace(/^\/+/, '')

    return normalizedEndpoint
      ? `${normalizedBase}/${normalizedEndpoint}`
      : normalizedBase
  }

  /**
   * Updates the CMS API base path.
   *
   * Обновляет базовый путь CMS API.
   * @param path New base path / Новый базовый путь
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static setBasePath(path: string): typeof CmsApiPath {
    this.path = path

    return this
  }

  /**
   * Merges multiple endpoint code-to-URL overrides into the current map.
   *
   * Объединяет несколько переопределений кодов и URL конечных точек с текущей картой.
   * @param list Record of endpoint codes to relative URLs / Объект соответствий кодов и относительных URL
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static setList(list: Readonly<CmsApiPathList>): typeof CmsApiPath {
    const nextList: CmsApiPathList = { ...this.list }

    for (const [code, url] of Object.entries(list)) {
      if (!isPrototypeKey(code)) {
        nextList[code] = url
      }
    }

    this.list = nextList

    return this
  }

  /**
   * Overrides or adds a single endpoint code-to-URL mapping.
   *
   * Переопределяет или добавляет соответствие одного кода конечной точки и её URL.
   * @param code Endpoint code / Код конечной точки
   * @param url Relative endpoint URL / Относительный URL конечной точки
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static setUrl(code: string, url: string): typeof CmsApiPath {
    if (!isPrototypeKey(code)) {
      this.list[code] = url
    }

    return this
  }

  /**
   * Resets the CMS API base path and endpoint map to their defaults.
   *
   * Сбрасывает базовый путь CMS API и карту конечных точек к значениям по умолчанию.
   * @returns `CmsApiPath` class for chaining / Класс `CmsApiPath` для цепочки вызовов
   */
  static reset(): typeof CmsApiPath {
    this.path = DEFAULT_CMS_BASE_PATH
    this.list = { ...cmsApiPathList }

    return this
  }
}
