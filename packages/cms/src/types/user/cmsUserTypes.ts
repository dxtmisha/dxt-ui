import type { UseApiRef } from '@dxtmisha/functional'

import type { CmsCreatedOriginRelation } from '../cmsCreatedOriginTypes'
import type { CmsRolesRelation } from './cmsRoleTypes'
import type { CmsSession } from './cmsSessionTypes'

/** Standard API error item type / Стандартный тип элемента ошибки API */
export type CmsApiErrorItem = UseApiRef<unknown>['errorItem']['value']

/** User account status / Статус учётной записи пользователя */
export enum CmsUserStatus {
  /** Active user account / Активная учётная запись */
  active = 'active',
  /** Invited user pending activation / Приглашённый пользователь, ожидающий активации */
  invited = 'invited',
  /** Blocked user account / Заблокированная учётная запись */
  blocked = 'blocked',
  /** Temporarily suspended user account / Временно приостановленная учётная запись */
  suspended = 'suspended'
}

/** Full CMS user data returned by auth endpoints / Полные данные пользователя CMS, возвращаемые точками аутентификации */
export interface CmsUser extends CmsCreatedOriginRelation, CmsRolesRelation {
  /** Unique user identifier / Уникальный идентификатор пользователя */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Creation timestamp / Дата создания */
  createdAt: string
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: string
  /** Unique username or author slug / Уникальный логин или slug автора */
  username: string | null
  /** User email / Электронная почта пользователя */
  email: string
  /** International phone number / Международный номер телефона */
  phone: string | null
  /** User first name / Имя пользователя */
  firstName: string
  /** User last name / Фамилия пользователя */
  lastName: string | null
  /** User middle name or patronymic / Отчество или второе имя пользователя */
  middleName: string | null
  /** Avatar URL or file identifier / Ссылка или идентификатор файла аватара */
  avatar: string | null
  /** User biography or position / Описание автора или должность */
  bio: string | null
  /** Account status / Статус учётной записи */
  status: CmsUserStatus
  /** Email verification timestamp / Дата подтверждения электронной почты */
  emailVerifiedAt: string | null
  /** Phone verification timestamp / Дата подтверждения телефона */
  phoneVerifiedAt: string | null
  /** Two-factor authentication flag / Флаг двухфакторной аутентификации */
  twoFactorEnabled: boolean
  /** Last login timestamp / Дата последнего входа */
  lastLoginAt: string | null
  /** Custom user metadata / Пользовательские метаданные */
  metadata: Record<string, unknown> | null
}

/** Authenticated session payload returned by `auth/me` / Данные активной сессии, возвращаемые `auth/me` */
export interface CmsUserSession {
  /** Authenticated CMS user data / Данные аутентифицированного пользователя CMS */
  user: CmsUser
  /** Active session record / Запись активной сессии */
  session: CmsSession
}
