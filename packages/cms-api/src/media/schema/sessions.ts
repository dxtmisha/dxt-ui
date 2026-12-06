import {
  index,
  integer,
  pgTable,
  text,
  timestamp
} from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '../../functions/schema/getCmsBaseColumns'
import { getCmsMetadataColumn } from '../../functions/schema/getCmsMetadataColumn'
import type { CmsSessionMetadata } from '../../types/cmsDbTypes'
import { users } from './users'

/**
 * Server-side user sessions table schema for CMS Admin UI authentication /
 * Схема таблицы серверных сессий пользователей для аутентификации в Admin UI CMS
 */
export const sessions = /* #__PURE__ */ pgTable(
  'sessions',
  {
    // Base columns
    ...getCmsBaseColumns(),

    // Owner relation
    /** Authenticated user identifier / Идентификатор аутентифицированного пользователя */
    userId: integer('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),

    // Token digest
    /** SHA-256 hex digest of the opaque session token / SHA-256 hex-хэш непрозрачного токена сессии */
    tokenHash: text('token_hash').notNull().unique(),

    // Session lifecycle timestamps
    /** Session expiration timestamp / Дата истечения срока действия сессии */
    expiresAt: timestamp('expires_at').notNull(),
    /** Last activity timestamp used for sliding expiration / Дата последней активности для скользящего продления */
    lastUsedAt: timestamp('last_used_at'),
    /** Explicit session revocation timestamp / Дата принудительного отзыва сессии */
    revokedAt: timestamp('revoked_at'),

    // Client fingerprint & metadata
    /** Client IP address at session creation / IP-адрес клиента при создании сессии */
    ipAddress: text('ip_address'),
    /** Client User-Agent header for device tracking / Заголовок User-Agent клиента для отслеживания устройств */
    userAgent: text('user_agent'),
    ...getCmsMetadataColumn<CmsSessionMetadata>()
  },
  table => [
    index('sessions_user_idx').on(table.userId),
    index('sessions_expires_at_idx').on(table.expiresAt),
    index('sessions_metadata_gin_idx').using('gin', table.metadata)
  ]
)
