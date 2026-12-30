import {
  ErrorCenterThrow,
  isEmpty,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import { CmsProviderAbstract } from './CmsProviderAbstract'
import { CmsVerification } from '../CmsVerification'
import { CMS_FILE_ERROR_GROUP } from '../../media/errors/cmsFileErrorCauseList'
import type {
  CmsFileBaseOptions,
  CmsFileInitOptions,
  CmsFilePayload,
  CmsFileProvider,
  CmsFileValue
} from '../../types/cmsFileTypes'

/** Default MIME type when binary content type is unknown / MIME-тип по умолчанию при неизвестном типе бинарных данных */
const DEFAULT_CONTENT_TYPE = 'application/octet-stream'

/** Regular expression matching a safe alphanumeric file extension / Регулярное выражение для безопасного буквенно-цифрового расширения файла */
const REGEXP_SAFE_EXTENSION = /\.([a-zA-Z0-9]{1,10})$/

/** Regular expression matching an HTTP(S) URL prefix / Регулярное выражение для проверки префикса HTTP(S) URL */
const REGEXP_HTTP_URL = /^https?:\/\//i

/** Mapping of common MIME types to file extensions / Соответствие распространённых MIME-типов расширениям файлов */
const MIME_EXTENSION_MAP: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
  'image/x-icon': '.ico',
  'application/pdf': '.pdf',
  'application/json': '.json',
  'application/zip': '.zip',
  'text/plain': '.txt',
  'text/csv': '.csv',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'audio/mpeg': '.mp3',
  'audio/wav': '.wav'
}

/**
 * Abstract base class for CMS binary/media file storage providers (local filesystem, Amazon S3, Cloudflare R2, Google Cloud Storage).
 * Extends `CmsProviderAbstract` with unified file payload normalization, collision-safe key generation, public URL resolution, and `CmsFileInitOptions` binding.
 *
 * Абстрактный базовый класс для провайдеров файлового и медиа-хранилища CMS (локальный диск, Amazon S3, Cloudflare R2, Google Cloud Storage).
 * Расширяет `CmsProviderAbstract`, добавляя нормализацию бинарных файлов, безопасную генерацию ключей, формирование публичных URL и привязку к `CmsFileInitOptions`.
 */
export abstract class CmsFileAbstract extends CmsProviderAbstract implements CmsFileProvider {
  /** ErrorCenter group name for file storage errors / Имя группы ошибок ErrorCenter для файлового хранилища */
  protected readonly errorGroup = CMS_FILE_ERROR_GROUP

  /** Normalized optional public base URL without trailing slashes / Нормализованный необязательный публичный базовый URL без завершающих слэшей */
  protected readonly publicUrl: string

  /** Monotonic per-instance counter ensuring unique file names even within the same millisecond / Монотонный счётчик экземпляра для уникальности имён файлов в пределах одной миллисекунды */
  protected fileSequence: number = 0

  /**
   * Initializes the base file storage provider and binds public handlers so they can be passed directly to `CmsFile.init()` or `initCmsApi({ file })`.
   *
   * Инициализирует базовый провайдер файлового хранилища и привязывает публичные методы для прямой передачи в `CmsFile.init()` или `initCmsApi({ file })`.
   * @param options Base file storage configuration / Базовая конфигурация файлового хранилища
   */
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
    this.publicUrl = this.normalizePublicUrl(options.publicUrl)

    this.get = this.get.bind(this)
    this.add = this.add.bind(this)
    this.remove = this.remove.bind(this)
  }

  /**
   * Resolves a stored file identifier into a public URL (when `publicUrl` is configured) or normalized storage key.
   * Preserves external `http://`/`https://` URLs as-is and returns `undefined` for empty or invalid references.
   *
   * Преобразует идентификатор сохранённого файла в публичный URL (при заданном `publicUrl`) или нормализованный ключ хранилища.
   * Внешние `http://`/`https://` URL возвращаются без изменений; для пустых или некорректных значений возвращается `undefined`.
   * @param file File identifier, relative key, or URL / Идентификатор файла, относительный ключ или URL
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns Resolved public URL/key or `undefined` / Итоговый публичный URL/ключ или `undefined`
   */
  async get(
    file?: unknown,
    group?: string | null
  ): Promise<string | undefined> {
    if (!isString(file)) {
      return undefined
    }

    const trimmed = file.trim()
    if (trimmed.length === 0) {
      return undefined
    }

    if (
      REGEXP_HTTP_URL.test(trimmed)
      && (this.publicUrl.length === 0 || !trimmed.startsWith(`${this.publicUrl}/`))
    ) {
      return trimmed
    }

    const fileKey = this.resolveFileKey(trimmed, group)
    if (!fileKey) {
      return undefined
    }

    try {
      return await this.resolveUrl(fileKey)
    } catch (error) {
      return this.handleError('get', error)
    }
  }

  /**
   * Normalizes and uploads a file payload to the backing file store, returning its collision-safe stored key.
   * Returns `undefined` when `file` is empty or nullish.
   *
   * Нормализует и загружает файл в целевое хранилище, возвращая безопасный ключ сохранённого файла.
   * Возвращает `undefined`, если `file` пуст или равен `null`/`undefined`.
   * @param file File payload (`File`, `Blob`, `ArrayBuffer`, `ArrayBufferView`, string/data URL, or descriptor object) / Данные файла (`File`, `Blob`, `ArrayBuffer`, `ArrayBufferView`, строка/data URL или объект-дескриптор)
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns Stored file key or `undefined` / Ключ сохранённого файла или `undefined`
   */
  async add(
    file?: CmsFileValue | null,
    group?: string | null
  ): Promise<string | undefined> {
    if (isEmpty(file)) {
      return undefined
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)

    try {
      const payload = await this.normalizeFilePayload(file)
      const fileKey = this.buildFileKey(normalizedGroup, payload.extension)

      await this.writeFileRaw(fileKey, payload.bytes, payload.contentType)

      return fileKey
    } catch (error) {
      return this.handleError('add', error)
    }
  }

  /**
   * Removes a stored file from the backing store by its stored key, public URL, or group-scoped filename.
   * Returns `false` for empty, invalid, or external third-party URLs without throwing.
   *
   * Удаляет сохранённый файл из хранилища по его ключу, публичному URL или имени в пределах группы.
   * Возвращает `false` для пустых, некорректных или сторонних внешних URL без выброса ошибки.
   * @param file File identifier, stored key, or public URL / Идентификатор файла, ключ хранилища или публичный URL
   * @param group Optional logical file group (e.g. `'user:avatar'`) / Необязательная логическая группа файла (например, `'user:avatar'`)
   * @returns True if removal completed, otherwise false / True, если удаление выполнено, иначе false
   */
  async remove(
    file?: unknown,
    group?: string | null
  ): Promise<boolean> {
    if (!isString(file)) {
      return false
    }

    const fileKey = this.resolveFileKey(file.trim(), group)
    if (!fileKey) {
      return false
    }

    try {
      await this.deleteFileRaw(fileKey)
      return true
    } catch (error) {
      return this.handleError('remove', error)
    }
  }

  /**
   * Returns bound `CmsFileInitOptions` handlers ready for `CmsFile.init()` or `initCmsApi({ file })`.
   *
   * Возвращает привязанные обработчики `CmsFileInitOptions` для передачи в `CmsFile.init()` или `initCmsApi({ file })`.
   * @returns Bound file handler callbacks / Объект с привязанными обработчиками файлового хранилища
   */
  toInitOptions(): Required<CmsFileInitOptions> {
    return {
      add: this.add,
      remove: this.remove,
      get: this.get
    }
  }

  /**
   * Builds a unique, collision-safe, path-traversal-safe storage key for a newly uploaded file.
   *
   * Формирует уникальный безопасный ключ хранилища без коллизий и path traversal для загружаемого файла.
   * @param group Optional normalized logical group / Необязательная нормализованная логическая группа
   * @param extension Safe file extension including leading dot or empty string / Безопасное расширение файла с точкой или пустая строка
   * @returns Full resolved storage key / Полный сформированный ключ хранилища
   */
  protected buildFileKey(
    group: string | undefined,
    extension: string
  ): string {
    this.fileSequence += 1

    const uniquePart = typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID()
      : `${this.fileSequence}-${Math.random().toString(36).slice(2, 10)}`
    const fileName = `${Date.now()}-${uniquePart}${extension}`

    return this.buildScopedKey(fileName, group)
  }

  /**
   * Decodes a Base64 string into a `Uint8Array` across Node.js, Workers, and browser runtimes.
   *
   * Декодирует Base64-строку в `Uint8Array` изоморфно для Node.js, Workers и браузера.
   * @param encoded Base64 encoded payload / Строка в кодировке Base64
   * @returns Decoded binary bytes / Декодированные байты
   */
  protected decodeBase64(encoded: string): Uint8Array {
    const binary = globalThis.atob(encoded)
    const length = binary.length
    const bytes = new Uint8Array(length)

    for (let index = 0; index < length; index++) {
      bytes[index] = binary.charCodeAt(index)
    }

    return bytes
  }

  /**
   * Deletes a file by storage key from the concrete backend (no-op if missing).
   *
   * Удаляет файл по ключу из конкретного бэкенда (не выбрасывает ошибку при отсутствии).
   * @param fileKey Full resolved file key / Полный сформированный ключ файла
   */
  protected abstract deleteFileRaw(fileKey: string): Promise<void>

  /**
   * Extracts a safe lowercase extension (including leading dot) from an optional filename or MIME type.
   *
   * Извлекает безопасное расширение в нижнем регистре (с точкой) из необязательного имени файла или MIME-типа.
   * @param fileName Optional original filename / Необязательное исходное имя файла
   * @param contentType Optional MIME content type / Необязательный MIME-тип содержимого
   * @returns Safe extension (e.g. `.png`) or empty string / Безопасное расширение (например, `.png`) или пустая строка
   */
  protected extractExtension(
    fileName?: unknown,
    contentType?: unknown
  ): string {
    if (isString(fileName)) {
      const match = REGEXP_SAFE_EXTENSION.exec(fileName.trim())
      if (match?.[1]) {
        return `.${match[1].toLowerCase()}`
      }
    }

    if (isString(contentType)) {
      const normalizedMime = contentType.split(';')[0]?.trim().toLowerCase()
      if (normalizedMime && normalizedMime in MIME_EXTENSION_MAP) {
        return MIME_EXTENSION_MAP[normalizedMime] ?? ''
      }
    }

    return ''
  }

  /**
   * Normalizes any supported `CmsFileValue` input into binary bytes, MIME `contentType`, and safe `extension`.
   *
   * Нормализует любое поддерживаемое значение `CmsFileValue` в байты `Uint8Array`, MIME-тип `contentType` и безопасное расширение `extension`.
   * @param file Raw file payload / Исходные данные файла
   * @returns Normalized binary file payload / Нормализованные бинарные данные файла
   */
  protected async normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload> {
    if (typeof Blob !== 'undefined' && file instanceof Blob) {
      const buffer = await file.arrayBuffer()
      const contentType = isString(file.type) && file.type.trim().length > 0
        ? file.type.trim()
        : DEFAULT_CONTENT_TYPE
      const fileName = 'name' in file ? (file as File).name : undefined

      return {
        bytes: new Uint8Array(buffer),
        contentType,
        extension: this.extractExtension(fileName, contentType)
      }
    }

    if (file instanceof ArrayBuffer) {
      return {
        bytes: new Uint8Array(file),
        contentType: DEFAULT_CONTENT_TYPE,
        extension: ''
      }
    }

    if (ArrayBuffer.isView(file)) {
      return {
        bytes: new Uint8Array(file.buffer, file.byteOffset, file.byteLength),
        contentType: DEFAULT_CONTENT_TYPE,
        extension: ''
      }
    }

    if (isString(file)) {
      const dataUrlPayload = this.parseDataUrl(file)
      if (dataUrlPayload) {
        return dataUrlPayload
      }

      return {
        bytes: new TextEncoder().encode(file),
        contentType: 'text/plain; charset=utf-8',
        extension: '.txt'
      }
    }

    if (isObjectNotArray(file)) {
      const record = file as Record<string, unknown>
      const candidateData = record.data ?? record.content ?? record.buffer ?? record.file
      const explicitName = record.name ?? record.filename
      const explicitContentType = isString(record.contentType)
        ? record.contentType.trim()
        : (isString(record.mimeType)
            ? record.mimeType.trim()
            : (isString(record.type) ? record.type.trim() : undefined))

      if (candidateData !== undefined && candidateData !== null && candidateData !== record) {
        const inner = await this.normalizeFilePayload(candidateData as CmsFileValue)
        const contentType = explicitContentType && explicitContentType.length > 0
          ? explicitContentType
          : inner.contentType

        return {
          bytes: inner.bytes,
          contentType,
          extension: this.extractExtension(explicitName, contentType) || inner.extension
        }
      }

      const contentType = explicitContentType && explicitContentType.length > 0
        ? explicitContentType
        : 'application/json'

      return {
        bytes: new TextEncoder().encode(JSON.stringify(record)),
        contentType,
        extension: this.extractExtension(explicitName, contentType) || '.json'
      }
    }

    return ErrorCenterThrow.on({
      group: this.errorGroup,
      code: 'add',
      message: 'Unsupported file payload type.'
    })
  }

  /**
   * Normalizes the optional public base URL by trimming whitespace and removing trailing slashes.
   *
   * Нормализует необязательный публичный базовый URL, удаляя пробелы и завершающие слэши.
   * @param publicUrl Raw public base URL / Исходный публичный базовый URL
   * @returns Normalized public base URL or empty string / Нормализованный публичный URL или пустая строка
   */
  protected normalizePublicUrl(publicUrl?: unknown): string {
    if (!isString(publicUrl)) {
      return ''
    }

    let normalized = publicUrl.trim()
    while (normalized.endsWith('/')) {
      normalized = normalized.slice(0, -1)
    }

    return normalized
  }

  /**
   * Parses an RFC 2397 `data:` URL (including optional MIME parameters and `;base64` encoding) into a normalized binary payload.
   * Returns `undefined` when the string is not a `data:` URL.
   *
   * Разбирает `data:` URL стандарта RFC 2397 (включая необязательные MIME-параметры и `;base64`) в нормализованные бинарные данные.
   * Возвращает `undefined`, если строка не является `data:` URL.
   * @param value Raw string value / Исходная строка
   * @returns Normalized binary payload or `undefined` / Нормализованные бинарные данные или `undefined`
   */
  protected parseDataUrl(value: string): CmsFilePayload | undefined {
    if (value.slice(0, 5).toLowerCase() !== 'data:') {
      return undefined
    }

    const commaIndex = value.indexOf(',')
    if (commaIndex === -1) {
      return undefined
    }

    const rawMeta = value.slice(5, commaIndex)
    const rawParts = rawMeta.split(';')
    const metaParts: string[] = []

    for (let index = 0, length = rawParts.length; index < length; index++) {
      const part = rawParts[index]?.trim()
      if (part) {
        metaParts.push(part)
      }
    }

    const lastPart = metaParts[metaParts.length - 1]
    const isBase64 = lastPart?.toLowerCase() === 'base64'

    if (isBase64) {
      metaParts.pop()
    }

    const contentType = metaParts.join('; ') || DEFAULT_CONTENT_TYPE
    const rawBody = value.slice(commaIndex + 1)
    const bytes = isBase64
      ? this.decodeBase64(rawBody)
      : new TextEncoder().encode(decodeURIComponent(rawBody))

    return {
      bytes,
      contentType,
      extension: this.extractExtension(undefined, contentType)
    }
  }

  /**
   * Resolves a user-supplied file identifier, public URL, or bare filename into a normalized relative storage key.
   * Returns `undefined` for empty, invalid, path-traversal, cross-prefix, or third-party external URLs.
   *
   * Преобразует переданный идентификатор файла, публичный URL или имя файла в нормализованный относительный ключ хранилища.
   * Возвращает `undefined` для пустых, некорректных, небезопасных, выходящих за `prefix` или сторонних внешних URL.
   * @param rawFile Trimmed file identifier string / Очищенная строка идентификатора файла
   * @param group Optional logical file group / Необязательная логическая группа файла
   * @returns Normalized storage key or `undefined` / Нормализованный ключ хранилища или `undefined`
   */
  protected resolveFileKey(
    rawFile: string,
    group?: string | null
  ): string | undefined {
    if (rawFile.length === 0 || rawFile.includes('\0')) {
      return undefined
    }

    let candidate = rawFile

    if (this.publicUrl.length > 0 && candidate.startsWith(`${this.publicUrl}/`)) {
      candidate = candidate.slice(this.publicUrl.length + 1)
    } else if (REGEXP_HTTP_URL.test(candidate)) {
      return undefined
    }

    if (candidate.includes('/') || candidate.includes('\\')) {
      const segments = candidate.split(/[/\\]/).filter(Boolean)

      if (segments.length === 0) {
        return undefined
      }

      for (let index = 0, length = segments.length; index < length; index++) {
        const segment = segments[index]
        if (segment === '.' || segment === '..') {
          return undefined
        }
      }

      const normalizedKey = segments.join('/')
      const basePrefix = this.getBasePrefix()

      if (basePrefix.length > 0 && !normalizedKey.startsWith(basePrefix)) {
        return undefined
      }

      return normalizedKey
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const encodedFile = this.encodeSegment(candidate)

    return this.buildScopedKey(encodedFile, normalizedGroup)
  }

  /**
   * Resolves a stored file key into the URL or path returned by `get()`.
   * Subclasses may override this method (for example, to generate pre-signed URLs).
   *
   * Преобразует ключ сохранённого файла в URL или путь, возвращаемый методом `get()`.
   * Наследники могут переопределить метод (например, для генерации подписанных URL).
   * @param fileKey Full resolved storage key / Полный сформированный ключ хранилища
   * @returns Resolved public URL or file key / Итоговый публичный URL или ключ файла
   */
  protected resolveUrl(fileKey: string): Promise<string> | string {
    return this.publicUrl.length > 0
      ? `${this.publicUrl}/${fileKey}`
      : fileKey
  }

  /**
   * Writes binary file bytes with its MIME content type to the concrete backend.
   *
   * Записывает бинарное содержимое файла с MIME-типом в конкретный бэкенд.
   * @param fileKey Full resolved file key / Полный сформированный ключ файла
   * @param bytes Binary file content / Бинарное содержимое файла
   * @param contentType MIME content type / MIME-тип содержимого
   */
  protected abstract writeFileRaw(
    fileKey: string,
    bytes: Uint8Array,
    contentType: string
  ): Promise<void>
}
