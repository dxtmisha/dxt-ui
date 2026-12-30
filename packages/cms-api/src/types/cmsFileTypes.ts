import type { S3Client, S3ClientConfig } from '@aws-sdk/client-s3'
import type { Storage, StorageOptions } from '@google-cloud/storage'

import type { CmsProviderBaseOptions } from './cmsProviderTypes'

/** Supported file input value for CmsFile operations / Поддерживаемый тип входных данных файла для операций CmsFile */
export type CmsFileValue = Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>

/** Callback signature for adding or uploading a file / Сигнатура пользовательской функции добавления или загрузки файла */
export type CmsFileAddListener = (
  file: CmsFileValue,
  group?: string
) => Promise<string | null | undefined> | string | null | undefined

/** Callback signature for getting a file URL or path / Сигнатура пользовательской функции получения ссылки или пути к файлу */
export type CmsFileGetListener = (
  file: unknown,
  group?: string
) => Promise<string | null | undefined> | string | null | undefined

/** Callback signature for removing a file / Сигнатура пользовательской функции удаления файла */
export type CmsFileRemoveListener = (
  file: unknown,
  group?: string
) => Promise<boolean | null | void> | boolean | null | void

/** File provider overrides for CMS initialization / Пользовательские настройки провайдера файлов для инициализации CMS */
export interface CmsFileInitOptions {
  /** Custom handler for adding or uploading files / Пользовательский обработчик добавления или загрузки файлов */
  add?: CmsFileAddListener
  /** Custom handler for removing files / Пользовательский обработчик удаления файлов */
  remove?: CmsFileRemoveListener
  /** Custom handler for resolving file URLs or data / Пользовательский обработчик получения файлов или ссылок */
  get?: CmsFileGetListener
}

/**
 * Common interface implemented by CMS file storage provider adapters /
 * Общий интерфейс, реализуемый адаптерами файловых хранилищ CMS
 */
export interface CmsFileProvider extends Required<CmsFileInitOptions> {
  /** Returns bound `CmsFileInitOptions` handlers for `CmsFile.init()` or `initCmsApi({ file })` / Возвращает привязанные обработчики `CmsFileInitOptions` для `CmsFile.init()` или `initCmsApi({ file })` */
  toInitOptions(): Required<CmsFileInitOptions>
}

/**
 * Normalized binary payload prepared for file storage upload /
 * Нормализованные бинарные данные файла, подготовленные для загрузки в хранилище
 */
export interface CmsFilePayload {
  /** Binary file content / Бинарное содержимое файла */
  bytes: Uint8Array
  /** Resolved MIME content type / Определённый MIME-тип содержимого */
  contentType: string
  /** Optional sanitized filename extension including leading dot (e.g. `.png`) / Необязательное безопасное расширение файла с точкой (например, `.png`) */
  extension: string
}

/**
 * Shared configuration options for all CMS file storage providers /
 * Базовые параметры конфигурации для всех провайдеров файлового хранилища CMS
 */
export interface CmsFileBaseOptions extends CmsProviderBaseOptions {
  /** Optional public base URL used by `get()` to build public file URLs (e.g. `https://cdn.example.com` or `/uploads`) / Необязательный публичный базовый URL для формирования ссылок на файлы в `get()` (например, `https://cdn.example.com` или `/uploads`) */
  publicUrl?: string
}

/**
 * Configuration options for local filesystem CMS file storage provider /
 * Параметры конфигурации локального файлового хранилища CMS
 */
export interface CmsFileLocalOptions extends CmsFileBaseOptions {
  /** Root directory path where file folders and uploaded files are persisted / Корневой путь к директории на диске для хранения папок и загруженных файлов */
  directory: string
}

/**
 * Configuration options for Amazon S3 (and S3-compatible) CMS file storage provider /
 * Параметры конфигурации файлового хранилища CMS для Amazon S3 (и S3-совместимых сервисов)
 */
export interface CmsFileAmazonOptions extends CmsFileBaseOptions {
  /** Target S3 bucket name / Имя целевого бакета S3 */
  bucket: string
  /** Optional pre-configured `S3Client` instance / Необязательный готовый экземпляр `S3Client` */
  client?: S3Client
  /** Optional `S3Client` configuration used when creating a client automatically / Необязательные параметры `S3Client` для автоматического создания клиента */
  clientConfig?: S3ClientConfig
}

/**
 * Configuration options for Cloudflare R2 CMS file storage provider (S3-compatible API) /
 * Параметры конфигурации файлового хранилища CMS для Cloudflare R2 (через S3-совместимый API)
 */
export interface CmsFileCloudflareR2Options extends CmsFileAmazonOptions {
  /** Cloudflare account identifier used to build the default R2 endpoint / Идентификатор аккаунта Cloudflare для формирования стандартного R2 endpoint */
  accountId?: string
  /** Optional R2 access key ID / Необязательный идентификатор ключа доступа R2 */
  accessKeyId?: string
  /** Optional R2 secret access key / Необязательный секретный ключ доступа R2 */
  secretAccessKey?: string
}

/**
 * Configuration options for Google Cloud Storage CMS file provider /
 * Параметры конфигурации файлового хранилища CMS для Google Cloud Storage
 */
export interface CmsFileGoogleOptions extends CmsFileBaseOptions {
  /** Target Google Cloud Storage bucket name / Имя целевого бакета Google Cloud Storage */
  bucket: string
  /** Optional pre-configured Google Cloud `Storage` client instance / Необязательный готовый экземпляр клиента `Storage` Google Cloud */
  client?: Storage
  /** Optional `StorageOptions` used when creating a client automatically / Необязательные параметры `StorageOptions` для автоматического создания клиента */
  storageOptions?: StorageOptions
}
