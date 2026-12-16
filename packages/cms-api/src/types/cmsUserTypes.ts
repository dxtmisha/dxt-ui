import type {
  CmsDbCreatedOriginJson,
  CmsUser
} from './cmsDbTypes'
import type { CmsRoleJson } from './cmsRoleTypes'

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

/** Public user record without password hash / Публичная запись пользователя без хэша пароля */
export type CmsUserPublic = Omit<CmsUser, 'passwordHash'>

/** JSON representation of a CMS user entity including optional created origin and assigned roles / JSON-представление пользователя CMS с необязательным источником создания и назначенными ролями */
export type CmsUserJson = CmsDbCreatedOriginJson<CmsUserPublic> & {
  /** Assigned CMS role codes / Коды назначенных ролей CMS */
  roles: string[]
  /** Assigned CMS roles with their permissions / Назначенные роли CMS с их правами доступа */
  rolesData: CmsRoleJson[]
}
