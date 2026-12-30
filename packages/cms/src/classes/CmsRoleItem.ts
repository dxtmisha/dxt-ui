import { CmsCodeItemAbstract } from './CmsCodeItemAbstract'
import { CmsCreatedOriginItem } from './CmsCreatedOriginItem'
import { CmsPermissionList } from './CmsPermissionList'
import type { CmsRole } from '../types/user/cmsRoleTypes'

/**
 * Immutable frontend item wrapper for working with a single CMS role (`rolesData`) record.
 * Lazily composes `CmsCreatedOriginItem` and `CmsPermissionList` without backend dependencies.
 *
 * Неизменяемый клиентский класс-обёртка для работы с одной записью роли CMS (`rolesData`).
 * Лениво объединяет `CmsCreatedOriginItem` и `CmsPermissionList` без зависимостей от бэкенда.
 */
export class CmsRoleItem extends CmsCodeItemAbstract<CmsRole> {
  /** Lazily initialized wrapped created origin item / Лениво инициализируемый объект источника создания */
  protected createdOriginItem?: CmsCreatedOriginItem

  /** Lazily initialized wrapped permission list / Лениво инициализируемый список прав доступа */
  protected permissionList?: CmsPermissionList

  /**
   * Checks whether the role was created by the built-in system origin.
   *
   * Проверяет, создана ли роль системным источником.
   * @returns True if `createdOrigin === 'system'` / True, если `createdOrigin === 'system'`
   */
  override isSystem(): boolean {
    return this.data?.createdOrigin === 'system'
  }

  /**
   * Checks whether the role grants the specified permission code.
   *
   * Проверяет, предоставляет ли роль указанный код права доступа.
   * @param code Permission code to check / Код права доступа для проверки
   * @returns True if permission is assigned to the role / True, если право назначено роли
   */
  hasPermission(code: string): boolean {
    return Boolean(this.data?.permissions.includes(code))
  }

  /**
   * Returns the created origin code.
   *
   * Возвращает код источника создания.
   * @returns Created origin code, null, or undefined / Код источника создания, null или undefined
   */
  getCreatedOrigin(): string | null | undefined {
    return this.data?.createdOrigin
  }

  /**
   * Returns the wrapped created origin item when `createdOriginData` is present.
   *
   * Возвращает обёрнутый объект источника создания, если присутствует `createdOriginData`.
   * @returns Created origin item wrapper or undefined / Обёртка источника создания или undefined
   */
  getCreatedOriginData(): CmsCreatedOriginItem | undefined {
    if (!this.createdOriginItem && this.data?.createdOriginData) {
      this.createdOriginItem = new CmsCreatedOriginItem(this.data.createdOriginData)
    }

    return this.createdOriginItem
  }

  /**
   * Returns readonly assigned permission codes.
   *
   * Возвращает неизменяемый массив кодов назначенных прав доступа.
   * @returns Readonly array of permission codes / Неизменяемый массив кодов прав доступа
   */
  getPermissionCodes(): readonly string[] {
    return this.data?.permissions ?? []
  }

  /**
   * Returns the wrapped permission list for this role.
   *
   * Возвращает обёрнутый список прав доступа для данной роли.
   * @returns Permission list wrapper / Обёртка списка прав доступа
   */
  getPermissions(): CmsPermissionList {
    if (!this.permissionList) {
      this.permissionList = new CmsPermissionList(this.data?.permissionsData)
    }

    return this.permissionList
  }
}
