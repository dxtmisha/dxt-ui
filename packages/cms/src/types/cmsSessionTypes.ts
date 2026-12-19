/**
 * Session entity data /
 * Данные сессии
 */
export interface CmsSession {
  /** Unique session identifier / Уникальный идентификатор сессии */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Session creation timestamp / Дата создания сессии */
  createdAt: string
  /** Session last update timestamp / Дата последнего обновления сессии */
  updatedAt: string
  /** Owner user identifier / Идентификатор пользователя-владельца */
  userId: number
  /** Session expiration timestamp / Дата истечения срока действия сессии */
  expiresAt: string
  /** Last activity timestamp / Дата последней активности */
  lastUsedAt: string | null
  /** Explicit revocation timestamp / Дата отзыва сессии */
  revokedAt: string | null
  /** Client IP address / IP-адрес клиента */
  ipAddress: string | null
  /** Client User-Agent string / User-Agent клиента */
  userAgent: string | null
  /** Custom session metadata / Пользовательские метаданные сессии */
  metadata: Record<string, unknown> | null
}

/**
 * Session record enriched with current-session marker for active session lists /
 * Запись списка активных сессий с флагом текущей сессии
 */
export interface CmsSessionCurrent extends CmsSession {
  /** Whether this session belongs to the caller's active session / Признак того, что эта сессия является текущей сессией пользователя */
  isCurrent: boolean
}
