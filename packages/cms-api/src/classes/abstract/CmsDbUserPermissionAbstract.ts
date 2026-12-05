import { CmsDbUserRoleAbstract } from './CmsDbUserRoleAbstract'
import { CmsVerification } from '../CmsVerification'
import type { CmsPermissionItem } from '../tables/CmsPermissionItem'
import type {
  CmsDbCreatedOriginData,
  CmsIdTable,
  CmsPermission
} from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbUserRoleAbstract with aggregated permission loading, deduplication, and RBAC permission checks across assigned roles.
 *
 * Абстрактный базовый класс, расширяющий CmsDbUserRoleAbstract агрегацией прав доступа, дедупликацией и проверками прав через назначенные роли пользователя.
 */
export abstract class CmsDbUserPermissionAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbCreatedOriginData = CmsDbCreatedOriginData,
  TFilled extends object = object
> extends CmsDbUserRoleAbstract<
    TTable,
    TData,
    TFilled
  > {
  /**
   * Checks whether the user has all of the specified permission codes through assigned roles.
   *
   * Проверяет, есть ли у пользователя все указанные коды прав доступа через назначенные роли.
   * @param permissionCodes List of permission codes / Список кодов прав доступа
   * @returns True if all permissions are granted / True, если назначены все права доступа
   */
  async hasAllPermissions(permissionCodes: readonly string[]): Promise<boolean> {
    if (permissionCodes.length === 0) {
      return true
    }

    const normalizedCodes = CmsVerification.normalizeCodes(permissionCodes, false)
    if (normalizedCodes.some(code => code.length === 0)) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return normalizedCodes.every(code => assignedCodeSet.has(code))
  }

  /**
   * Checks whether the user has at least one of the specified permission codes through assigned roles.
   *
   * Проверяет, есть ли у пользователя хотя бы один из указанных кодов прав доступа через назначенные роли.
   * @param permissionCodes List of permission codes / Список кодов прав доступа
   * @returns True if any permission is granted / True, если назначено хотя бы одно право доступа
   */
  async hasAnyPermission(permissionCodes: readonly string[]): Promise<boolean> {
    if (permissionCodes.length === 0) {
      return false
    }

    const normalizedCodes = CmsVerification.normalizeCodes(permissionCodes, false, true)

    if (normalizedCodes.length === 0) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return normalizedCodes.some(code => assignedCodeSet.has(code))
  }

  /**
   * Checks whether the user has a permission with the specified code through any assigned role.
   *
   * Проверяет, есть ли у пользователя право доступа с указанным кодом через любую из назначенных ролей.
   * @param permissionCode Permission code / Код права доступа
   * @returns True if permission is granted / True, если право доступа назначено
   */
  async hasPermission(permissionCode: string): Promise<boolean> {
    const normalizedCode = CmsVerification.normalizeCode(permissionCode, false)
    if (normalizedCode.length === 0) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return assignedCodeSet.has(normalizedCode)
  }

  /**
   * Loads (or reads from cache) and returns cloned data snapshots of all deduplicated permissions granted to this user across assigned roles.
   *
   * Загружает (или берёт из кэша) и возвращает копии записей всех уникальных прав доступа пользователя по его назначенным ролям.
   * @returns Deduplicated list of permission snapshots ordered by ID / Уникальный список копий прав доступа, отсортированный по ID
   */
  async getPermissionData(): Promise<CmsPermission[]> {
    return (await this.getPermissionItems())
      .map(item => item.getData())
      .filter((data): data is CmsPermission => data !== undefined)
  }

  /**
   * Loads (or reads from role relation caches) a deduplicated list of CmsPermissionItem instances granted to this user across assigned roles, ordered by ID.
   *
   * Загружает (или берёт из кэша связей ролей) уникальный список экземпляров CmsPermissionItem, выданных пользователю через назначенные роли, отсортированный по ID.
   * @returns Deduplicated list of CmsPermissionItem instances / Уникальный список экземпляров CmsPermissionItem
   */
  async getPermissionItems(): Promise<CmsPermissionItem[]> {
    const roleItems = await this.getRoleItems()
    if (roleItems.length === 0) {
      return []
    }

    const permissionLists = await Promise.all(
      roleItems.map(roleItem => roleItem.getPermissionItems())
    )
    const permissionsById = new Map<number, CmsPermissionItem>()

    for (const permissionList of permissionLists) {
      for (const permissionItem of permissionList) {
        const permissionId = permissionItem.getId()

        if (
          permissionId !== undefined
          && !permissionsById.has(permissionId)
        ) {
          permissionsById.set(permissionId, permissionItem)
        }
      }
    }

    return Array.from(permissionsById.values()).sort(
      (firstPermission, secondPermission) => (firstPermission.getId() ?? 0) - (secondPermission.getId() ?? 0)
    )
  }

  /**
   * Builds a Set of normalized permission codes granted to this user across all assigned roles.
   *
   * Формирует набор кодов прав доступа, выданных этому пользователю через все назначенные роли.
   * @returns Set of granted permission codes / Набор кодов назначенных прав доступа
   */
  protected async getPermissionCodeSet(): Promise<Set<string>> {
    const permissionItems = await this.getPermissionItems()
    const codeSet = new Set<string>()

    for (const permissionItem of permissionItems) {
      const code = permissionItem.getCode()
      if (code !== undefined) {
        codeSet.add(code)
      }
    }

    return codeSet
  }
}
