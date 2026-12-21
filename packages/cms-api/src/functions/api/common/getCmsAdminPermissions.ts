/** Admin permission codes required for full administrative API access / Коды прав доступа администратора для полного доступа к административным API */
const CMS_ADMIN_PERMISSIONS = ['admin:all', 'admin:super'] as const

/**
 * Returns the list of permission codes granting administrative API access (`admin:all`, `admin:super`).
 *
 * Возвращает список кодов прав доступа, дающих административный доступ к API (`admin:all`, `admin:super`).
 * @returns Read-only list of admin permission codes / Список кодов прав администратора только для чтения
 */
export function getCmsAdminPermissions(): readonly string[] {
  return CMS_ADMIN_PERMISSIONS
}
