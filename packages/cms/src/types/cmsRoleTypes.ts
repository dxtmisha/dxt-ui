import type { CmsCreatedOriginRelation } from './cmsCreatedOriginTypes'
import type { CmsPermissionsRelation } from './cmsPermissionTypes'

/**
 * Role entity data with assigned permissions /
 * Данные роли с назначенными правами доступа
 */
export interface CmsRole extends CmsCreatedOriginRelation, CmsPermissionsRelation {
  /** Unique identifier / Уникальный идентификатор */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Creation timestamp / Дата создания */
  createdAt: string | Date
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: string | Date
  /** Unique role code / Уникальный код роли */
  code: string
  /** Display name or translation key / Название или ключ перевода */
  name: string
  /** Description or translation key / Описание или ключ перевода */
  description: string | null
}

/**
 * Shared roles relation fields /
 * Общие поля привязанных ролей
 */
export interface CmsRolesRelation {
  /** Assigned CMS role codes / Коды назначенных ролей CMS */
  roles: string[]
  /** Assigned CMS roles with permissions / Назначенные роли CMS с правами доступа */
  rolesData: CmsRole[]
}
