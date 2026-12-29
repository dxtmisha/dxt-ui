import type {
  S3Client,
  S3ClientConfig
} from '@aws-sdk/client-s3'

import { CmsFileAbstract } from '../abstract/CmsFileAbstract'
import type { CmsFileAmazonOptions } from '../../types/cmsFileTypes'

/** Dynamic module type for optional `@aws-sdk/client-s3` dependency / Тип динамического модуля для опциональной зависимости `@aws-sdk/client-s3` */
type AwsSdkS3Module = typeof import('@aws-sdk/client-s3')

/**
 * Amazon S3 (and S3-compatible) file storage provider adapter for `CmsFile`.
 * Uploads binary/media files with resolved MIME `ContentType` and deletes objects by key.
 *
 * Адаптер файлового хранилища Amazon S3 (и S3-совместимых сервисов) для `CmsFile`.
 * Загружает бинарные и медиа-файлы с определённым MIME `ContentType` и удаляет объекты по ключу.
 */
export class CmsFileAmazon extends CmsFileAbstract {
  /** Target S3 bucket name / Имя целевого бакета S3 */
  protected readonly bucket: string

  /** Optional S3 client configuration for lazy initialization / Необязательная конфигурация клиента S3 для ленивой инициализации */
  protected readonly clientConfig?: S3ClientConfig

  /** Cached AWS S3 client instance / Кэшированный экземпляр клиента AWS S3 */
  protected client?: S3Client

  /** Cached dynamic import promise for optional `@aws-sdk/client-s3` / Кэшированный промис динамического импорта `@aws-sdk/client-s3` */
  protected sdkPromise?: Promise<AwsSdkS3Module>

  /**
   * Initializes the Amazon S3 file storage provider.
   *
   * Инициализирует провайдер файлового хранилища Amazon S3.
   * @param options S3 bucket, optional prefix/publicUrl, and client configuration / Настройки бакета, префикса, публичного URL и клиента S3
   */
  constructor(options: CmsFileAmazonOptions) {
    super(options)
    this.bucket = this.getRequiredConfigValue(options.bucket, 'S3 bucket name is required.')
    this.client = options.client
    this.clientConfig = options.clientConfig
  }

  /**
   * Returns the configured S3 client, lazily creating a single shared client from `clientConfig` when omitted.
   *
   * Возвращает настроенный клиент S3, лениво создавая единый экземпляр из `clientConfig` при его отсутствии.
   * @returns AWS S3 client instance / Экземпляр клиента AWS S3
   */
  protected async getClient(): Promise<S3Client> {
    if (!this.client) {
      const { S3Client: S3ClientConstructor } = await this.getSdk()

      if (!this.client) {
        this.client = new S3ClientConstructor(this.clientConfig ?? {})
      }
    }

    return this.client
  }

  /**
   * Lazily imports the optional `@aws-sdk/client-s3` module and caches the resolved namespace.
   *
   * Лениво импортирует опциональный модуль `@aws-sdk/client-s3` и кэширует его.
   * @returns Imported `@aws-sdk/client-s3` module / Импортированный модуль `@aws-sdk/client-s3`
   */
  protected getSdk(): Promise<AwsSdkS3Module> {
    if (!this.sdkPromise) {
      this.sdkPromise = this.loadSdk(
        () => import('@aws-sdk/client-s3')
          .catch((error: unknown) => this.handleSdkError('@aws-sdk/client-s3', error)),
        '@aws-sdk/client-s3'
      ).catch((error) => {
        this.sdkPromise = undefined
        throw error
      })
    }

    return this.sdkPromise
  }

  /**
   * Deletes a file object from S3 by key, ignoring missing key errors.
   *
   * Удаляет файловый объект из S3 по ключу, игнорируя ошибки отсутствующего ключа.
   * @param fileKey Full resolved S3 object key / Полный ключ объекта S3
   */
  protected async deleteFileRaw(fileKey: string): Promise<void> {
    const [{ DeleteObjectCommand }, client] = await Promise.all([
      this.getSdk(),
      this.getClient()
    ])

    try {
      await client.send(new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: fileKey
      }))
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }
  }

  /**
   * Uploads binary file bytes to S3 with the resolved MIME `ContentType`.
   *
   * Загружает бинарное содержимое файла в S3 с указанным MIME `ContentType`.
   * @param fileKey Full resolved S3 object key / Полный ключ объекта S3
   * @param bytes Binary file content / Бинарное содержимое файла
   * @param contentType MIME content type / MIME-тип содержимого
   */
  protected async writeFileRaw(
    fileKey: string,
    bytes: Uint8Array,
    contentType: string
  ): Promise<void> {
    const [{ PutObjectCommand }, client] = await Promise.all([
      this.getSdk(),
      this.getClient()
    ])

    await client.send(new PutObjectCommand({
      Bucket: this.bucket,
      Key: fileKey,
      Body: bytes,
      ContentType: contentType
    }))
  }
}
