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
  createdAt: string | Date
  /** Session last update timestamp / Дата последнего обновления сессии */
  updatedAt: string | Date
  /** Owner user identifier / Идентификатор пользователя-владельца */
  userId: number
  /** Session expiration timestamp / Дата истечения срока действия сессии */
  expiresAt: string | Date
  /** Last activity timestamp / Дата последней активности */
  lastUsedAt: string | Date | null
  /** Explicit revocation timestamp / Дата отзыва сессии */
  revokedAt: string | Date | null
  /** Client IP address / IP-адрес клиента */
  ipAddress: string | null
  /** Client User-Agent string / User-Agent клиента */
  userAgent: string | null
  /** Custom session metadata / Пользовательские метаданные сессии */
  metadata: Record<string, unknown> | null
}

/**
 * Session item enriched with current-session marker for active session lists /
 * Элемент списка активных сессий с флагом текущей сессии
 */
export interface CmsSessionItem extends CmsSession {
  /** Whether this session belongs to the caller's active session / Признак того, что эта сессия является текущей сессией пользователя */
  isCurrent: boolean
}
