import {
  ErrorCenter,
  isObjectNotArray
} from '@dxtmisha/functional-basic'

import { CmsAuthCookie } from './CmsAuthCookie'
import { CmsAuthCredentials } from './CmsAuthCredentials'
import { CmsAuthRateLimiter } from './CmsAuthRateLimiter'
import { CmsAuthSession } from './CmsAuthSession'
import type { CmsDbInstance } from '../CmsDbInstance'
import type {
  CmsAuthConfig,
  CmsAuthLoginOptions,
  CmsAuthLoginResult,
  CmsAuthRateLimitOptions
} from '../../types/cmsAuthTypes'

/**
 * Framework-agnostic server-side session authentication orchestrator for CMS Admin UI.
 * Extends `CmsAuthSession` with credential verification (`CmsAuthCredentials`), brute-force rate limiting,
 * and global default configuration (`CmsAuth.init()`), inheriting all session lifecycle methods
 * (`create`, `resolve`, `authenticate`, `logout`, `logoutAll`, `revokeSession`, `getActiveSessions`, `getCookie`).
 *
 * Независимый от серверного фреймворка оркестратор серверной сессионной аутентификации для Admin UI CMS.
 * Расширяет `CmsAuthSession` проверкой учётных данных (`CmsAuthCredentials`), защитой от перебора паролей
 * и глобальной конфигурацией (`CmsAuth.init()`), напрямую наследуя все методы управления сессиями
 * (`create`, `resolve`, `authenticate`, `logout`, `logoutAll`, `revokeSession`, `getActiveSessions`, `getCookie`).
 */
export class CmsAuth extends CmsAuthSession {
  /** Global default configuration applied via `CmsAuth.init()` / Глобальная конфигурация по умолчанию, задаваемая через `CmsAuth.init()` */
  protected static defaultConfig: CmsAuthConfig = {}

  /** Shared default rate limiter instance / Общий экземпляр ограничителя попыток по умолчанию */
  protected static defaultRateLimiter: CmsAuthRateLimiter | undefined

  /** Credential verifier and login rate-limit guard / Проверщик учётных данных и защитник от перебора */
  protected readonly credentials: CmsAuthCredentials

  /**
   * Initializes a `CmsAuth` orchestrator by merging global defaults from `CmsAuth.init()` with optional per-instance overrides.
   *
   * Инициализирует оркестратор `CmsAuth`, объединяя глобальные настройки из `CmsAuth.init()` с локальными параметрами экземпляра.
   * @param config Optional authentication configuration overrides / Необязательные переопределения конфигурации аутентификации
   * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
   */
  constructor(
    config: CmsAuthConfig = {},
    databaseInstance?: CmsDbInstance
  ) {
    const mergedConfig: CmsAuthConfig = {
      ...CmsAuth.mergeDefined(CmsAuth.defaultConfig, config),
      cookieOptions: CmsAuth.mergeDefined(
        CmsAuth.defaultConfig.cookieOptions,
        config.cookieOptions
      )
    }

    super(
      new CmsAuthCookie(mergedConfig.cookieName, mergedConfig.cookieOptions),
      mergedConfig,
      databaseInstance
    )

    const rateLimiter = isObjectNotArray(config.rateLimitOptions)
      ? CmsAuth.createRateLimiter(
          CmsAuth.mergeDefined(
            CmsAuth.defaultConfig.rateLimitOptions,
            config.rateLimitOptions
          )
        )
      : CmsAuth.getDefaultRateLimiter()

    this.credentials = new CmsAuthCredentials(
      rateLimiter,
      mergedConfig.enableRateLimit ?? true,
      databaseInstance
    )
  }

  /**
   * Returns a shallow copy of the global default `CmsAuth` configuration.
   *
   * Возвращает копию глобальной конфигурации `CmsAuth` по умолчанию.
   * @returns Global default `CmsAuthConfig` / Глобальная конфигурация `CmsAuthConfig` по умолчанию
   */
  static getDefaultConfig(): CmsAuthConfig {
    return {
      ...this.defaultConfig,
      cookieOptions: this.defaultConfig.cookieOptions
        ? { ...this.defaultConfig.cookieOptions }
        : undefined,
      rateLimitOptions: this.defaultConfig.rateLimitOptions
        ? { ...this.defaultConfig.rateLimitOptions }
        : undefined
    }
  }

  /**
   * Resets global `CmsAuth` configuration and clears the shared default rate limiter.
   *
   * Сбрасывает глобальную конфигурацию `CmsAuth` и очищает общий ограничитель попыток по умолчанию.
   */
  static reset(): void {
    const previousRateLimiter = this.defaultRateLimiter

    this.defaultConfig = {}
    this.defaultRateLimiter = undefined

    if (previousRateLimiter) {
      void previousRateLimiter.clear().catch((error) => {
        ErrorCenter.on({
          group: 'storage',
          code: 'error',
          details: error
        })
      })
    }
  }

  /**
   * Configures global defaults for all `CmsAuth` instances and `apiCmsAuth*` helpers.
   *
   * Задаёт глобальные настройки по умолчанию для всех экземпляров `CmsAuth` и функций `apiCmsAuth*`.
   * @param config Global authentication configuration / Глобальная конфигурация аутентификации
   * @returns `CmsAuth` class reference / Ссылка на класс `CmsAuth`
   */
  static init(config: CmsAuthConfig = {}): typeof CmsAuth {
    this.defaultConfig = {
      ...CmsAuth.mergeDefined(undefined, config),
      cookieOptions: isObjectNotArray(config.cookieOptions)
        ? CmsAuth.mergeDefined(undefined, config.cookieOptions)
        : undefined,
      rateLimitOptions: isObjectNotArray(config.rateLimitOptions)
        ? CmsAuth.mergeDefined(undefined, config.rateLimitOptions)
        : undefined
    }
    this.defaultRateLimiter = this.createRateLimiter(this.defaultConfig.rateLimitOptions)

    return this
  }

  /**
   * Returns the configured session cookie name.
   *
   * Возвращает настроенное имя cookie сессии.
   * @returns Session cookie name / Имя cookie сессии
   */
  getCookieName(): string {
    return this.cookie.getName()
  }

  /**
   * Returns the composed `CmsAuthCredentials` verifier instance.
   *
   * Возвращает используемый экземпляр проверщика `CmsAuthCredentials`.
   * @returns Active `CmsAuthCredentials` instance / Активный экземпляр `CmsAuthCredentials`
   */
  getCredentials(): CmsAuthCredentials {
    return this.credentials
  }

  /**
   * Clears the configured session cookie through `CmsAuthCookie.clear()`.
   *
   * Очищает настроенную cookie сессии через `CmsAuthCookie.clear()`.
   */
  clearSessionCookie(): void {
    this.cookie.clear()
  }

  /**
   * Authenticates an Admin UI user by email or username and password, creates a server-side database session,
   * updates `lastLoginAt`, and writes the `HttpOnly` session cookie via `CmsAuthCookie`.
   *
   * Аутентифицирует пользователя Admin UI по email или логину и паролю, создаёт серверную сессию в БД,
   * обновляет `lastLoginAt` и устанавливает `HttpOnly` cookie сессии через `CmsAuthCookie`.
   * @param options Login credentials and client metadata / Учётные данные входа и метаданные клиента
   * @returns Authenticated user, created session, and safe public JSON payload / Пользователь, созданная сессия и безопасные публичные JSON-данные
   */
  async login(
    options: CmsAuthLoginOptions
  ): Promise<CmsAuthLoginResult> {
    const userItem = await this.credentials.verify(options)

    return await this.create(userItem, {
      ipAddress: options.ipAddress,
      userAgent: options.userAgent,
      metadata: options.metadata
    })
  }

  /**
   * Returns or lazily creates the shared default `CmsAuthRateLimiter` instance.
   *
   * Возвращает или лениво создаёт общий экземпляр `CmsAuthRateLimiter` по умолчанию.
   * @returns Shared `CmsAuthRateLimiter` instance / Общий экземпляр `CmsAuthRateLimiter`
   */
  protected static getDefaultRateLimiter(): CmsAuthRateLimiter {
    if (!this.defaultRateLimiter) {
      this.defaultRateLimiter = this.createRateLimiter(this.defaultConfig.rateLimitOptions)
    }

    return this.defaultRateLimiter
  }

  /**
   * Instantiates a `CmsAuthRateLimiter` from optional threshold settings.
   *
   * Создаёт экземпляр `CmsAuthRateLimiter` из необязательных параметров порогов.
   * @param options Optional rate-limit configuration / Необязательные настройки ограничения попыток
   * @returns Configured `CmsAuthRateLimiter` instance / Настроенный экземпляр `CmsAuthRateLimiter`
   */
  protected static createRateLimiter(
    options?: CmsAuthRateLimitOptions
  ): CmsAuthRateLimiter {
    return new CmsAuthRateLimiter(
      options?.maxAttempts,
      options?.windowMs,
      options?.lockoutMs,
      options?.storageGroup
    )
  }

  /**
   * Merges two optional plain objects without letting `undefined` overrides or prototype pollution keys clobber base values.
   *
   * Объединяет два необязательных объекта, не позволяя `undefined`-значениям или ключам прототипа перезаписывать базовые параметры.
   * @param base Base configuration object / Базовый объект конфигурации
   * @param overrides Optional override configuration object / Необязательный объект переопределений
   * @returns Merged configuration copy / Объединённая копия конфигурации
   */
  protected static mergeDefined<T extends object>(
    base?: T,
    overrides?: T
  ): T {
    const merged: Record<string, unknown> = {}

    for (const source of [base, overrides]) {
      if (!isObjectNotArray(source)) {
        continue
      }

      for (const [key, value] of Object.entries(source)) {
        if (
          value !== undefined
          && key !== '__proto__'
          && key !== 'constructor'
          && key !== 'prototype'
        ) {
          merged[key] = value
        }
      }
    }

    return merged as T
  }
}
