import { CmsCodeListAbstract } from './CmsCodeListAbstract'
import { CmsPermissionList } from './CmsPermissionList'
import { CmsRoleItem } from './CmsRoleItem'
import type { CmsPermission } from '../types/user/cmsPermissionTypes'
import type { CmsRole } from '../types/user/cmsRoleTypes'

/**
 * Frontend list wrapper for working with a collection of CMS role (`rolesData`) records.
 * Adds permission checks and aggregated unique permissions on top of `CmsCodeListAbstract`.
 *
 * Клиентский класс-обёртка для работы со списком ролей CMS (`rolesData`).
 * Добавляет проверки прав доступа и объединение уникальных прав поверх `CmsCodeListAbstract`.
 */
export class CmsRoleList extends CmsCodeListAbstract<CmsRole, CmsRoleItem> {
  /**
   * Initializes a role list wrapper with optional role records.
   *
   * Инициализирует обёртку списка ролей с необязательным массивом записей.
   * @param list Optional array of role records / Необязательный массив записей ролей
   */
  constructor(list?: readonly CmsRole[] | null) {
    super(data => new CmsRoleItem(data), list)
  }

  /**
   * Checks whether any role in the list grants the specified permission code.
   *
   * Проверяет, предоставляет ли хотя бы одна роль в списке указанный код права доступа.
   * @param code Permission code to check / Код права доступа для проверки
   * @returns True if any role grants the permission / True, если хотя бы одна роль предоставляет право
   */
  hasPermission(code: string): boolean {
    return this.items.some(item => item.hasPermission(code))
  }

  /**
   * Aggregates unique permissions across all roles in the list into a `CmsPermissionList`.
   *
   * Объединяет уникальные права доступа со всех ролей списка в экземпляр `CmsPermissionList`.
   * @returns Aggregated permission list / Объединённый список прав доступа
   */
  getPermissions(): CmsPermissionList {
    if (this.items.length === 0) {
      return new CmsPermissionList()
    }

    const permissionsByCode = new Map<string, CmsPermission>()

    for (const roleItem of this.items) {
      for (const permission of roleItem.getPermissions().getData()) {
        if (!permissionsByCode.has(permission.code)) {
          permissionsByCode.set(permission.code, permission)
        }
      }
    }

    return new CmsPermissionList([...permissionsByCode.values()])
  }
}
