import {
  ErrorCenterThrow,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import type { CmsProviderBaseOptions } from '../../types/cmsProviderTypes'

/**
 * Shared abstract base class for external CMS storage and file providers (`CmsStorageAbstract`, `CmsFileAbstract`).
 * Provides unified prefix normalization, path-traversal-safe segment encoding, SDK 404 detection, required configuration validation, lazy optional SDK loading, and `ErrorCenterThrow` error routing.
 *
 * Общий абстрактный базовый класс для внешних провайдеров хранилища и файлов CMS (`CmsStorageAbstract`, `CmsFileAbstract`).
 * Обеспечивает единую нормализацию префикса, безопасное кодирование сегментов пути без path traversal, определение ошибок 404 SDK, валидацию обязательной конфигурации, ленивую загрузку опциональных SDK и маршрутизацию ошибок через `ErrorCenterThrow`.
 */
export abstract class CmsProviderAbstract {
  /** ErrorCenter group name for provider errors / Имя группы ошибок ErrorCenter для провайдера */
  protected abstract readonly errorGroup: string

  /** Normalized key or folder prefix isolating entries owned by this provider / Нормализованный префикс ключей или папок для изоляции записей провайдера */
  protected readonly prefix: string

  /**
   * Initializes the base provider with a normalized optional key/folder prefix.
   *
   * Инициализирует базовый провайдер с нормализованным необязательным префиксом ключей/папок.
   * @param options Base provider configuration / Базовая конфигурация провайдера
   */
  constructor(options: CmsProviderBaseOptions = {}) {
    this.prefix = this.normalizePrefix(options.prefix)
  }

  /**
   * Checks whether a value implements the provider contract exposing `toInitOptions()`.
   *
   * Проверяет, реализует ли значение контракт провайдера с методом `toInitOptions()`.
   * @param value Candidate provider or init options object / Проверяемый объект провайдера или параметров инициализации
   * @returns True if the value is a provider instance / True, если значение является экземпляром провайдера
   */
  static isProvider<TProvider extends { toInitOptions(): unknown }>(
    value: unknown
  ): value is TProvider {
    return isObjectNotArray(value)
      && typeof value.toInitOptions === 'function'
  }

  /**
   * Checks whether an error thrown by an underlying storage SDK represents a missing resource (`404` / `NoSuchKey` / `NotFound`).
   *
   * Проверяет, соответствует ли исключение SDK отсутствующему ресурсу (`404` / `NoSuchKey` / `NotFound`).
   * @param error Caught error instance / Перехваченное исключение
   * @returns True if the error indicates a missing object, key, or file / True, если ошибка означает отсутствие объекта, ключа или файла
   */
  protected isNotFoundError(error: unknown): boolean {
    if (!isObjectNotArray(error)) {
      return false
    }

    const metadata = isObjectNotArray(error.$metadata)
      ? error.$metadata
      : undefined

    return error.status === 404
      || error.statusCode === 404
      || error.code === 404
      || error.code === 'NoSuchKey'
      || error.code === 'NotFound'
      || error.name === 'NoSuchKey'
      || error.name === 'NotFound'
      || error.name === 'NotFoundError'
      || metadata?.httpStatusCode === 404
  }

  /**
   * Returns the normalized provider prefix with a trailing slash when non-empty, or an empty string otherwise.
   *
   * Возвращает нормализованный префикс провайдера с завершающим слэшем при его наличии, иначе пустую строку.
   * @returns Base key prefix ready for concatenation / Базовый префикс ключа для склейки пути
   */
  protected getBasePrefix(): string {
    return this.prefix.length > 0 ? `${this.prefix}/` : ''
  }

  /**
   * Validates that a required string configuration option is non-empty and returns its trimmed value.
   * Routes missing/empty values through `ErrorCenterThrow` with code `'config'`.
   *
   * Проверяет, что обязательный строковый параметр конфигурации не пуст, и возвращает обрезанную строку.
   * При отсутствии или пустом значении выбрасывает ошибку через `ErrorCenterThrow` с кодом `'config'`.
   * @param value Raw configuration value / Исходное значение параметра конфигурации
   * @param message Descriptive validation failure message / Сообщение об ошибке валидации
   * @returns Trimmed non-empty string / Обрезанная непустая строка
   */
  protected getRequiredConfigValue(
    value: unknown,
    message: string
  ): string {
    if (isString(value)) {
      const trimmed = value.trim()

      if (trimmed.length > 0) {
        return trimmed
      }
    }

    return ErrorCenterThrow.on({
      group: this.errorGroup,
      code: 'config',
      message
    })
  }

  /**
   * Builds a collision-safe, path-traversal-safe scoped key combining the provider prefix, optional group, and item segment.
   *
   * Формирует безопасный ключ с учётом префикса провайдера, необязательной группы и сегмента элемента.
   * @param item Already encoded or safe item name / Закодированное или безопасное имя элемента
   * @param group Optional normalized logical group / Необязательная нормализованная логическая группа
   * @returns Full scoped key under `g/<group>/` or `root/` / Полный ключ в пространстве `g/<group>/` или `root/`
   */
  protected buildScopedKey(
    item: string,
    group?: string | null
  ): string {
    const basePrefix = this.getBasePrefix()

    if (isString(group) && group.length > 0) {
      return `${basePrefix}g/${this.encodeSegment(group)}/${item}`
    }

    return `${basePrefix}root/${item}`
  }

  /**
   * Encodes a single path segment, additionally percent-encoding exact dot segments (`'.'`, `'..'`) to prevent path traversal.
   *
   * Кодирует отдельный сегмент пути, дополнительно экранируя точечные сегменты (`'.'`, `'..'`) для предотвращения path traversal.
   * @param segment Normalized path segment / Нормализованный сегмент пути
   * @returns Collision-safe encoded path segment / Безопасный закодированный сегмент пути
   */
  protected encodeSegment(segment: string): string {
    if (segment === '.') {
      return '%2E'
    }

    if (segment === '..') {
      return '%2E%2E'
    }

    return encodeURIComponent(segment)
  }

  /**
   * Routes operational errors through `ErrorCenterThrow.handle` using `this.errorGroup`.
   *
   * Маршрутизирует операционные ошибки через `ErrorCenterThrow.handle` с группой `this.errorGroup`.
   * @param code Provider error code / Код ошибки провайдера
   * @param error Caught error instance / Перехваченное исключение
   * @returns Never returns (always throws) / Не возвращает управление (всегда выбрасывает ошибку)
   */
  protected handleError(code: string, error: unknown): never {
    return ErrorCenterThrow.handle(
      {
        group: this.errorGroup,
        code
      },
      error
    )
  }

  /**
   * Lazily imports an optional SDK or Node.js built-in module and routes missing-package errors through `ErrorCenterThrow` with code `'config'`.
   *
   * Лениво импортирует опциональный SDK или встроенный модуль Node.js и маршрутизирует ошибку отсутствия пакета через `ErrorCenterThrow` с кодом `'config'`.
   * For an optional package the factory must attach `.catch()` to `import()` itself: bundlers such as esbuild only then build without the package.
   *
   * Для опционального пакета фабрика должна вешать `.catch()` прямо на `import()`: только тогда сборщики вроде esbuild собирают проект без этого пакета.
   * @param importer Dynamic import factory / Фабрика динамического импорта
   * @param packageName Package name for error diagnostics / Имя пакета для диагностики ошибки
   * @returns Imported module namespace / Импортированный модуль
   */
  protected async loadSdk<TModule>(
    importer: () => Promise<TModule>,
    packageName: string
  ): Promise<TModule> {
    try {
      return await importer()
    } catch (error) {
      return this.handleSdkError(packageName, error)
    }
  }

  /**
   * Reports a failed import of an optional package through `ErrorCenterThrow` with code `'config'`.
   *
   * Регистрирует неудачный импорт опционального пакета через `ErrorCenterThrow` с кодом `'config'`.
   * @param packageName Package name for error diagnostics / Имя пакета для диагностики ошибки
   * @param error Caught import error / Перехваченная ошибка импорта
   * @returns Never returns (always throws) / Не возвращает управление (всегда выбрасывает ошибку)
   */
  protected handleSdkError(packageName: string, error: unknown): never {
    return ErrorCenterThrow.handle(
      {
        group: this.errorGroup,
        code: 'config',
        message: `Optional package "${packageName}" is required for this provider.`
      },
      error
    )
  }

  /**
   * Normalizes the optional provider prefix by stripping leading, trailing, duplicate slashes (POSIX and Windows), dot segments, and NUL bytes.
   *
   * Нормализует необязательный префикс провайдера, удаляя лишние и крайние слэши (POSIX и Windows), точечные сегменты и NUL-байты.
   * @param prefix Raw prefix option / Исходный параметр префикса
   * @returns Normalized prefix without surrounding slashes or unsafe segments / Нормализованный префикс без крайних слэшей и небезопасных сегментов
   */
  protected normalizePrefix(prefix?: unknown): string {
    if (!isString(prefix)) {
      return ''
    }

    const parts = prefix.split(/[/\\]/)
    const normalized: string[] = []

    for (let index = 0, length = parts.length; index < length; index++) {
      const segment = parts[index]?.trim()

      if (
        segment
        && segment !== '.'
        && segment !== '..'
        && !segment.includes('\0')
      ) {
        normalized.push(segment)
      }
    }

    return normalized.join('/')
  }
}
