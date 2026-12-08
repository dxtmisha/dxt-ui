import type { S3ClientConfig } from '@aws-sdk/client-s3'
import { ErrorCenterThrow, isString } from '@dxtmisha/functional-basic'

import { CmsFileAmazon } from './CmsFileAmazon'
import { CMS_FILE_ERROR_GROUP } from '../../media/errors/cmsFileErrorCauseList'
import type { CmsFileCloudflareR2Options } from '../../types/cmsFileTypes'

/** Allowed characters for a Cloudflare account identifier used in the R2 endpoint hostname / Допустимые символы идентификатора аккаунта Cloudflare для формирования хоста R2 endpoint */
const REGEXP_ACCOUNT_ID = /^[a-zA-Z0-9-]+$/

/**
 * Cloudflare R2 file storage provider adapter for `CmsFile`.
 * Extends `CmsFileAmazon` using the S3-compatible Cloudflare R2 endpoint and `'auto'` region.
 *
 * Адаптер файлового хранилища Cloudflare R2 для `CmsFile`.
 * Расширяет `CmsFileAmazon`, используя S3-совместимый endpoint Cloudflare R2 и регион `'auto'`.
 */
export class CmsFileCloudflareR2 extends CmsFileAmazon {
  /**
   * Initializes the Cloudflare R2 file storage provider.
   *
   * Инициализирует провайдер файлового хранилища Cloudflare R2.
   * @param options Cloudflare R2 bucket, account, credentials, and optional prefix/publicUrl / Настройки бакета, аккаунта, ключей доступа и публичного URL Cloudflare R2
   */
  constructor(options: CmsFileCloudflareR2Options) {
    super({
      ...options,
      clientConfig: CmsFileCloudflareR2.resolveClientConfig(options)
    })
  }

  /**
   * Resolves the S3-compatible client configuration for Cloudflare R2 from `accountId`, credentials, and `clientConfig`.
   *
   * Формирует конфигурацию S3-совместимого клиента для Cloudflare R2 на основе `accountId`, ключей доступа и `clientConfig`.
   * @param options Cloudflare R2 file storage configuration / Параметры конфигурации файлового хранилища Cloudflare R2
   * @returns Resolved `S3ClientConfig` for Cloudflare R2 / Сформированная конфигурация `S3ClientConfig` для Cloudflare R2
   */
  protected static resolveClientConfig(
    options: CmsFileCloudflareR2Options
  ): S3ClientConfig {
    if (options.client) {
      return options.clientConfig ?? {}
    }

    const baseConfig = options.clientConfig ?? {}
    let endpoint = isString(baseConfig.endpoint)
      ? baseConfig.endpoint.trim()
      : baseConfig.endpoint

    if (!endpoint) {
      const accountId = isString(options.accountId) ? options.accountId.trim() : ''

      if (accountId.length === 0) {
        return ErrorCenterThrow.on({
          group: CMS_FILE_ERROR_GROUP,
          code: 'config',
          message: 'Cloudflare R2 requires accountId, clientConfig.endpoint, or a pre-configured client.'
        })
      }

      if (!REGEXP_ACCOUNT_ID.test(accountId)) {
        return ErrorCenterThrow.on({
          group: CMS_FILE_ERROR_GROUP,
          code: 'config',
          message: 'Cloudflare R2 accountId contains invalid hostname characters.'
        })
      }

      endpoint = `https://${accountId}.r2.cloudflarestorage.com`
    }

    const accessKeyId = isString(options.accessKeyId) ? options.accessKeyId.trim() : ''
    const secretAccessKey = isString(options.secretAccessKey) ? options.secretAccessKey.trim() : ''
    const credentials = baseConfig.credentials ?? (
      accessKeyId.length > 0 && secretAccessKey.length > 0
        ? {
            accessKeyId,
            secretAccessKey
          }
        : undefined
    )

    const region = isString(baseConfig.region)
      ? (baseConfig.region.trim() || 'auto')
      : (baseConfig.region ?? 'auto')

    return {
      ...baseConfig,
      region,
      endpoint,
      ...(credentials && { credentials })
    }
  }
}
