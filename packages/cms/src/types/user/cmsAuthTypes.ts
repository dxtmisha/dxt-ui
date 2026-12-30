/** Credentials payload for CMS user login (`POST /auth/login`) / Данные учётных записей для входа в CMS (`POST /auth/login`) */
export interface CmsAuthLoginPayload {
  /** User email or username / Email или логин пользователя */
  identifier: string
  /** Plain-text password / Пароль в открытом виде */
  password: string
}

/** Response data returned by `POST /auth/logout` / Данные ответа от `POST /auth/logout` */
export interface CmsAuthLogoutData {
  /** Whether an active session was revoked / Была ли отозвана активная сессия */
  revoked: boolean
}

/** Request payload for `POST /auth/logout-all` / Данные запроса для `POST /auth/logout-all` */
export interface CmsAuthLogoutAllPayload {
  /** Whether to keep the current session active / Оставить ли текущую сессию активной */
  keepCurrent?: boolean
}

/** Response data returned by `POST /auth/logout-all` / Данные ответа от `POST /auth/logout-all` */
export interface CmsAuthLogoutAllData {
  /** Number of active sessions revoked / Количество отозванных активных сессий */
  revokedCount: number
}
