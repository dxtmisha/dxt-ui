import type {
  Bucket,
  Storage,
  StorageOptions
} from '@google-cloud/storage'

import { CmsFileAbstract } from '../abstract/CmsFileAbstract'
import type { CmsFileGoogleOptions } from '../../types/cmsFileTypes'

/**
 * Google Cloud Storage file storage provider adapter for `CmsFile`.
 * Uploads binary/media files into a GCS bucket with resolved MIME `contentType` and deletes objects by key.
 *
 * Адаптер файлового хранилища Google Cloud Storage для `CmsFile`.
 * Загружает бинарные и медиа-файлы в бакет GCS с определённым MIME `contentType` и удаляет объекты по ключу.
 */
export class CmsFileGoogle extends CmsFileAbstract {
  /** Target Google Cloud Storage bucket name / Имя целевого бакета Google Cloud Storage */
  protected readonly bucketName: string

  /** Optional GCS client configuration for lazy initialization / Необязательные параметры клиента GCS для ленивой инициализации */
  protected readonly storageOptions?: StorageOptions

  /** Cached Google Cloud Storage client instance / Кэшированный экземпляр клиента Google Cloud Storage */
  protected client?: Storage

  /**
   * Initializes the Google Cloud Storage file provider.
   *
   * Инициализирует провайдер файлового хранилища Google Cloud Storage.
   * @param options GCS bucket, optional prefix/publicUrl, and client configuration / Настройки бакета, префикса, публичного URL и клиента GCS
   */
  constructor(options: CmsFileGoogleOptions) {
    super(options)
    this.bucketName = this.getRequiredConfigValue(options.bucket, 'Google Cloud Storage bucket name is required.')
    this.client = options.client
    this.storageOptions = options.storageOptions
  }

  /**
   * Returns the target GCS `Bucket` handle for object operations.
   *
   * Возвращает объект целевого бакета GCS `Bucket` для операций с файлами.
   * @returns Target GCS `Bucket` instance / Экземпляр бакета GCS `Bucket`
   */
  protected async getBucket(): Promise<Bucket> {
    return (await this.getClient()).bucket(this.bucketName)
  }

  /**
   * Returns the configured Google Cloud `Storage` client, lazily importing `@google-cloud/storage` and creating a single shared instance when omitted.
   *
   * Возвращает настроенный клиент Google Cloud `Storage`, лениво импортируя `@google-cloud/storage` и создавая единый экземпляр при отсутствии.
   * @returns Google Cloud `Storage` instance / Экземпляр клиента Google Cloud `Storage`
   */
  protected async getClient(): Promise<Storage> {
    if (!this.client) {
      const { Storage: GoogleStorage } = await this.loadSdk(
        () => import('@google-cloud/storage')
          .catch((error: unknown) => this.handleSdkError('@google-cloud/storage', error)),
        '@google-cloud/storage'
      )

      if (!this.client) {
        this.client = new GoogleStorage(this.storageOptions)
      }
    }

    return this.client
  }

  /**
   * Deletes an object from GCS by key, ignoring missing object errors.
   *
   * Удаляет объект из GCS по ключу, игнорируя отсутствие объекта.
   * @param fileKey Full resolved GCS object key / Полный ключ объекта GCS
   */
  protected async deleteFileRaw(fileKey: string): Promise<void> {
    const bucket = await this.getBucket()

    try {
      await bucket.file(fileKey).delete({
        ignoreNotFound: true
      })
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }
  }

  /**
   * Uploads binary file bytes to GCS with the resolved MIME `contentType`.
   *
   * Загружает бинарное содержимое файла в GCS с указанным MIME `contentType`.
   * @param fileKey Full resolved GCS object key / Полный ключ объекта GCS
   * @param bytes Binary file content / Бинарное содержимое файла
   * @param contentType MIME content type / MIME-тип содержимого
   */
  protected async writeFileRaw(
    fileKey: string,
    bytes: Uint8Array,
    contentType: string
  ): Promise<void> {
    const bucket = await this.getBucket()

    await bucket.file(fileKey).save(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), {
      contentType
    })
  }
}
