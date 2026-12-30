import type { CmsSession } from '../types/user/cmsSessionTypes'

/**
 * Immutable frontend item wrapper for working with a single CMS session record.
 * Provides typed getters and status checks without backend dependencies.
 *
 * Неизменяемый клиентский класс-обёртка для работы с одной записью сессии CMS.
 * Предоставляет типизированные геттеры и проверки статуса без зависимостей от бэкенда.
 */
export class CmsSessionItem {
  /** Immutable session data / Неизменяемые данные сессии */
  protected readonly data?: Readonly<CmsSession>

  /**
   * Initializes an immutable session item wrapper with optional record data.
   *
   * Инициализирует неизменяемую обёртку сессии с необязательными данными записи.
   * @param data Optional session record data / Необязательные данные записи сессии
   */
  constructor(data?: Readonly<CmsSession> | null) {
    this.data = data ?? undefined
  }

  /**
   * Checks whether the session has an active system status, is not revoked, and has not expired.
   *
   * Проверяет, имеет ли сессия активный системный статус, не была ли она отозвана и не истёк ли её срок действия.
   * @param now Reference current timestamp / Текущая опорная дата
   * @returns True if active, not revoked, and not expired / True, если сессия активна, не отозвана и не истекла
   */
  isActive(now: Date = new Date()): boolean {
    return this.data?.systemStatus === 'active'
      && !this.isRevoked()
      && !this.isExpired(now)
  }

  /**
   * Checks whether the session expiration timestamp has passed or is invalid.
   *
   * Проверяет, истёк ли срок действия сессии или является ли дата истечения невалидной.
   * @param now Reference current timestamp / Текущая опорная дата
   * @returns True if `expiresAt` is missing/invalid, `now` is invalid, or `expiresAt <= now` / True, если `expiresAt` отсутствует/невалиден, `now` невалиден или `expiresAt <= now`
   */
  isExpired(now: Date = new Date()): boolean {
    if (!this.data) {
      return false
    }

    if (!this.data.expiresAt) {
      return true
    }

    const expiresAtTime = new Date(this.data.expiresAt).getTime()
    const currentTime = now.getTime()

    if (Number.isNaN(expiresAtTime) || Number.isNaN(currentTime)) {
      return true
    }

    return expiresAtTime <= currentTime
  }

  /**
   * Checks whether the session has been explicitly revoked.
   *
   * Проверяет, была ли сессия явно отозвана.
   * @returns True if `revokedAt` is set / True, если указан `revokedAt`
   */
  isRevoked(): boolean {
    return Boolean(this.data?.revokedAt)
  }

  /**
   * Checks whether the session data is present.
   *
   * Проверяет, заданы ли данные сессии.
   * @returns True if record data is present / True, если данные записи присутствуют
   */
  hasData(): boolean {
    return this.data !== undefined
  }

  /**
   * Returns the session creation timestamp.
   *
   * Возвращает дату создания сессии.
   * @returns Creation timestamp or undefined / Дата создания или undefined
   */
  getCreatedAt(): string | undefined {
    return this.data?.createdAt
  }

  /**
   * Returns the readonly session data.
   *
   * Возвращает неизменяемые данные сессии.
   * @returns Readonly session data or undefined / Неизменяемые данные сессии или undefined
   */
  getData(): Readonly<CmsSession> | undefined {
    return this.data
  }

  /**
   * Returns the session expiration timestamp.
   *
   * Возвращает дату истечения срока действия сессии.
   * @returns Expiration timestamp or undefined / Дата истечения или undefined
   */
  getExpiresAt(): string | undefined {
    return this.data?.expiresAt
  }

  /**
   * Returns the unique identifier of the session.
   *
   * Возвращает уникальный идентификатор сессии.
   * @returns Identifier or undefined / Идентификатор или undefined
   */
  getId(): number | undefined {
    return this.data?.id
  }

  /**
   * Returns the client IP address.
   *
   * Возвращает IP-адрес клиента.
   * @returns IP address, null, or undefined / IP-адрес, null или undefined
   */
  getIpAddress(): string | null | undefined {
    return this.data?.ipAddress
  }

  /**
   * Returns the last activity timestamp.
   *
   * Возвращает дату последней активности.
   * @returns Last used timestamp, null, or undefined / Дата последней активности, null или undefined
   */
  getLastUsedAt(): string | null | undefined {
    return this.data?.lastUsedAt
  }

  /**
   * Returns custom session metadata when present.
   *
   * Возвращает пользовательские метаданные сессии при их наличии.
   * @returns Readonly metadata object, null, or undefined / Неизменяемый объект метаданных, null или undefined
   */
  getMetadata(): Readonly<Record<string, unknown>> | null | undefined {
    return this.data?.metadata
  }

  /**
   * Returns the explicit revocation timestamp.
   *
   * Возвращает дату явного отзыва сессии.
   * @returns Revocation timestamp, null, or undefined / Дата отзыва, null или undefined
   */
  getRevokedAt(): string | null | undefined {
    return this.data?.revokedAt
  }

  /**
   * Returns the system status string of the session.
   *
   * Возвращает системный статус сессии.
   * @returns System status or undefined / Системный статус или undefined
   */
  getSystemStatus(): string | undefined {
    return this.data?.systemStatus
  }

  /**
   * Returns the last update timestamp.
   *
   * Возвращает дату последнего обновления.
   * @returns Last update timestamp or undefined / Дата последнего обновления или undefined
   */
  getUpdatedAt(): string | undefined {
    return this.data?.updatedAt
  }

  /**
   * Returns the client User-Agent string.
   *
   * Возвращает строку User-Agent клиента.
   * @returns User-Agent string, null, or undefined / User-Agent, null или undefined
   */
  getUserAgent(): string | null | undefined {
    return this.data?.userAgent
  }

  /**
   * Returns the owner user identifier.
   *
   * Возвращает идентификатор пользователя-владельца сессии.
   * @returns User identifier or undefined / Идентификатор пользователя или undefined
   */
  getUserId(): number | undefined {
    return this.data?.userId
  }
}
