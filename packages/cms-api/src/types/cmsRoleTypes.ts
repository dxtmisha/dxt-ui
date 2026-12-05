import type {
  CmsDbCreatedOriginJson,
  CmsPermission,
  CmsRole
} from './cmsDbTypes'

/** JSON representation of a CMS role entity including optional created origin and assigned permissions / JSON-представление роли CMS с необязательным источником создания и назначенными правами доступа */
export type CmsRoleJson = CmsDbCreatedOriginJson<CmsRole> & {
  /** Assigned CMS permissions / Назначенные права доступа CMS */
  permissions: CmsPermission[]
}
