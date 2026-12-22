import {
  isEmpty,
  isString
} from '@dxtmisha/functional-basic'
import { CmsProviderAbstract } from './abstract/CmsProviderAbstract'
import { CmsVerification } from './CmsVerification'

import type {
  CmsFileAddListener,
  CmsFileGetListener,
  CmsFileProvider,
  CmsFileRemoveListener,
  CmsFileValue
} from '../types/cmsFileTypes'

/**
 * Static utility class for managing file operations (add/upload, get, remove) with pluggable external providers (such as S3, R2, or local disk storage).
 * Unlike CmsPassword, it has no built-in storage backend: when listeners are not configured via `init()`, methods perform no side effects and return empty values (`undefined` or `false`).
 *
 * Статический класс для работы с файлами (добавление, получение, удаление) с возможностью подключения внешних провайдеров (например, S3, R2 или локальное хранилище).
 * При отсутствии подключённых обработчиков через `init()` методы не выполняют никаких действий и возвращают пустые значения (`undefined` или `false`).
 */
export class CmsFile {
  /** Active file storage provider instance (bypasses facade double-normalization) / Активный экземпляр провайдера файлов (без повторной нормализации) */
  protected static provider?: CmsFileProvider

  /** Custom listener for reading or resolving a file URL / Пользовательский обработчик получения файла или его ссылки */
  protected static getListener?: CmsFileGetListener

  /** Custom listener for adding or uploading a file / Пользовательский обработчик добавления или загрузки файла */
  protected static addListener?: CmsFileAddListener

  /** Custom listener for removing a file / Пользовательский обработчик удаления файла */
  protected static removeListener?: CmsFileRemoveListener

  /**
   * Resolves a file URL or identifier via the configured `getListener`.
   * Returns `undefined` when no listener is configured or the file reference is empty.
   *
   * Получает ссылку или идентификатор файла через подключённый `getListener`.
   * Возвращает `undefined`, если обработчик не задан или передано пустое значение файла.
   * @param file File identifier, path, or descriptor / Идентификатор, путь или дескриптор файла
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns Resolved file URL/identifier or undefined / Ссылка или идентификатор файла либо undefined
   */
  static async get(
    file?: unknown,
    group?: string | null
  ): Promise<string | undefined> {
    if (this.provider) {
      return await this.provider.get(file, group ?? undefined) ?? undefined
    }

    if (
      !this.getListener
      || isEmpty(file)
    ) {
      return undefined
    }

    const result = await this.getListener(file, this.normalizeGroup(group))

    return isString(result) && result.length > 0 ? result : undefined
  }

  /**
   * Uploads or saves a file via the configured `addListener` with an optional group identifier (e.g. `'user:avatar'`).
   * Does nothing and returns `undefined` when no listener is configured or the file input is empty.
   *
   * Добавляет или загружает файл через подключённый `addListener` с необязательным идентификатором группы (например, `'user:avatar'`).
   * Если обработчик не задан или файл пуст, ничего не делает и возвращает `undefined`.
   * @param file File payload (`File`, `Blob`, binary buffer, path/base64, or object) / Данные файла (`File`, `Blob`, бинарный буфер, строка или объект)
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns Stored file URL/identifier or undefined / Сохранённый URL/идентификатор файла или undefined
   */
  static async add(
    file?: CmsFileValue | null,
    group?: string | null
  ): Promise<string | undefined> {
    if (this.provider) {
      if (isEmpty(file)) {
        return undefined
      }

      return await this.provider.add(file, group ?? undefined) ?? undefined
    }

    if (
      !this.addListener
      || isEmpty(file)
    ) {
      return undefined
    }

    const result = await this.addListener(file, this.normalizeGroup(group))

    return isString(result) && result.length > 0 ? result : undefined
  }

  /**
   * Removes a stored file via the configured `removeListener`.
   * Does nothing and returns `false` when no listener is configured or the file reference is empty.
   *
   * Удаляет сохранённый файл через подключённый `removeListener`.
   * Если обработчик не задан или ссылка на файл пуста, ничего не делает и возвращает `false`.
   * @param file File identifier, path, or descriptor / Идентификатор, путь или дескриптор файла
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns True if removal succeeded, otherwise false / True, если файл удалён, иначе false
   */
  static async remove(
    file?: unknown,
    group?: string | null
  ): Promise<boolean> {
    if (this.provider) {
      return Boolean(await this.provider.remove(file, group ?? undefined))
    }

    if (
      !this.removeListener
      || isEmpty(file)
    ) {
      return false
    }

    const result = await this.removeListener(file, this.normalizeGroup(group))

    return result === undefined ? true : Boolean(result)
  }

  /**
   * Resets all custom file providers and listeners back to the inactive no-op state.
   *
   * Сбрасывает все пользовательские провайдеры и обработчики файлов в неактивное состояние.
   */
  static reset(): void {
    this.provider = undefined
    this.getListener = undefined
    this.addListener = undefined
    this.removeListener = undefined
  }

  /**
   * Registers a file storage provider instance directly (single validation/normalization pass).
   *
   * Регистрирует экземпляр провайдера файлового хранилища напрямую (один проход валидации и нормализации).
   * @param provider File storage provider instance / Экземпляр провайдера файлового хранилища
   * @returns CmsFile class reference / Ссылка на класс CmsFile
   */
  static init(provider: CmsFileProvider): typeof CmsFile
  /**
   * Registers optional external listeners for adding, removing, and resolving files.
   * Passing `undefined` for any listener leaves that operation inactive (no-op).
   *
   * Регистрирует необязательные внешние обработчики для добавления, удаления и получения файлов.
   * Если для какой-либо операции передано `undefined`, она не выполняет действий и возвращает пустой результат.
   * @param addListener Custom handler for adding/uploading files / Пользовательский обработчик добавления/загрузки файлов
   * @param removeListener Custom handler for removing files / Пользовательский обработчик удаления файлов
   * @param getListener Custom handler for getting file URLs/data / Пользовательский обработчик получения файлов или ссылок
   * @returns CmsFile class reference / Ссылка на класс CmsFile
   */
  static init(
    addListener?: CmsFileAddListener,
    removeListener?: CmsFileRemoveListener,
    getListener?: CmsFileGetListener
  ): typeof CmsFile
  static init(
    providerOrAddListener?: CmsFileProvider | CmsFileAddListener,
    removeListener?: CmsFileRemoveListener,
    getListener?: CmsFileGetListener
  ): typeof CmsFile {
    if (CmsProviderAbstract.isProvider<CmsFileProvider>(providerOrAddListener)) {
      this.provider = providerOrAddListener
      this.addListener = undefined
      this.removeListener = undefined
      this.getListener = undefined

      return this
    }

    this.provider = undefined
    this.addListener = providerOrAddListener
    this.removeListener = removeListener
    this.getListener = getListener

    return this
  }

  /**
   * Normalizes an optional logical file group name, trimming whitespace and converting empty strings to undefined.
   *
   * Нормализует необязательное имя логической группы файла, обрезая пробелы и преобразуя пустую строку в undefined.
   * @param group Raw optional group identifier / Исходный необязательный идентификатор группы
   * @returns Normalized non-empty group name or undefined / Нормализованное непустое имя группы или undefined
   */
  protected static normalizeGroup(group?: string | null): string | undefined {
    return CmsVerification.normalizeOptionalText(group) ?? undefined
  }
}
