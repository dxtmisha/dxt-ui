import { resolveCmsBasePath } from '../../functions/resolveCmsBasePath'
import type { CmsNitroBasePathConfig } from '../../types/cmsNitroTypes'

/**
 * Abstract base class providing normalized `basePath` and `displayBasePath` state and getters
 * for CMS Nitro builders and plugins.
 *
 * Абстрактный базовый класс, предоставляющий нормализованные поля и геттеры `basePath` и `displayBasePath`
 * для конструкторов роутера и плагинов CMS для Nitro.
 */
export abstract class CmsNitroBasePathAbstract {
  /** Normalized base path prefix without trailing slash / Нормализованный базовый префикс без завершающего слэша */
  protected readonly basePath: string

  /** Display base path (`'/'` for root) / Отображаемый базовый путь (`'/'` для корня) */
  protected readonly displayBasePath: string

  /**
   * Initializes normalized route and display base paths from configuration options.
   *
   * Инициализирует нормализованный префикс маршрута и отображаемый базовый путь из опций конфигурации.
   * @param options Configuration with optional `basePath` / Конфигурация с необязательным `basePath`
   */
  constructor(options: CmsNitroBasePathConfig = {}) {
    this.basePath = resolveCmsBasePath(options.basePath)
    this.displayBasePath = this.basePath.length > 0 ? this.basePath : '/'
  }

  /**
   * Returns the normalized base URL path prefix used for route registration and mounting.
   *
   * Возвращает нормализованный базовый префикс URL для регистрации и монтирования маршрутов.
   * @returns Normalized base path / Нормализованный базовый путь
   */
  getBasePath(): string {
    return this.basePath
  }

  /**
   * Returns the display base URL path (`'/'` for root).
   *
   * Возвращает отображаемый базовый путь URL (`'/'` для корня).
   * @returns Display base path / Отображаемый базовый путь
   */
  getDisplayBasePath(): string {
    return this.displayBasePath
  }
}
