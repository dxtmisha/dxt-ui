import { CmsDbCreatedOriginAbstract } from './CmsDbCreatedOriginAbstract'
import { CmsVerification } from '../CmsVerification'
import { CmsRoleItem } from '../tables/CmsRoleItem'
import { roles } from '../../media/schema/roles'
import { userRoles } from '../../media/schema/userRoles'
import type {
  CmsDbCreatedOriginData,
  CmsDbCreatedOriginJson,
  CmsIdTable,
  CmsRole
} from '../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../types/cmsRoleTypes'

/**
 * Abstract base class extending CmsDbCreatedOriginAbstract with user-role relation loading, role checks, and `roles` JSON serialization.
 *
 * Абстрактный базовый класс, расширяющий CmsDbCreatedOriginAbstract загрузкой ролей пользователя, проверкой наличия ролей и сериализацией `roles` в JSON.
 */
export abstract class CmsDbUserRoleAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbCreatedOriginData = CmsDbCreatedOriginData,
  TFilled extends object = object
> extends CmsDbCreatedOriginAbstract<
    TTable,
    TData,
    TFilled
  > {
  /**
   * Checks whether the user has a role with the specified code.
   *
   * Проверяет, назначена ли пользователю роль с указанным кодом.
   * @param roleCode Role code / Код роли
   * @returns True if role is assigned / True, если роль назначена
   */
  async hasRole(roleCode: string): Promise<boolean> {
    const normalizedCode = CmsVerification.normalizeCode(roleCode, false)
    if (normalizedCode.length === 0) {
      return false
    }

    const roleItems = await this.getRoleItems()

    return roleItems.some(
      roleItem => roleItem.getCode() === normalizedCode
    )
  }

  /**
   * Loads (or reads from cache) and returns cloned data snapshots of the roles assigned to this user.
   *
   * Загружает (или берёт из кэша) и возвращает копии записей ролей, назначенных этому пользователю.
   * @returns List of assigned role record snapshots / Список копий записей назначенных ролей
   */
  async getRoleData(): Promise<CmsRole[]> {
    return (await this.getRoleItems())
      .map(item => item.getData())
      .filter((data): data is CmsRole => data !== undefined)
  }

  /**
   * Loads (or returns from cache) the list of related CmsRoleItem instances assigned to this user.
   *
   * Загружает (или возвращает из кэша) список связанных экземпляров CmsRoleItem, назначенных этому пользователю.
   * @returns Cached or newly loaded list of CmsRoleItem instances / Кэшированный или загруженный список экземпляров CmsRoleItem
   */
  async getRoleItems(): Promise<CmsRoleItem[]> {
    return this.getRelation().getItems({
      key: 'roles',
      relationTable: userRoles,
      sourceColumn: userRoles.userId,
      targetColumn: userRoles.roleId,
      targetTable: roles,
      ItemClass: CmsRoleItem
    })
  }

  /**
   * Returns a plain object representation of the user record including optional `createdOriginData`, assigned `roles` codes, and `rolesData` with permissions.
   *
   * Возвращает объект с данными записи пользователя, включая необязательный `createdOriginData`, коды назначенных ролей `roles` и полные данные ролей `rolesData` с правами доступа.
   * @returns User record snapshot with optional `createdOriginData`, `roles`, and `rolesData`, or undefined / Копия записи пользователя с необязательным `createdOriginData`, `roles` и `rolesData` или undefined
   */
  override async toJSON(): Promise<(CmsDbCreatedOriginJson<TData> & {
    roles: string[]
    rolesData: CmsRoleJson[]
  }) | undefined> {
    const data = await super.toJSON()

    if (!data) {
      return undefined
    }

    const roleItems = await this.getRoleItems()
    const roleJsonList = (await Promise.all(roleItems.map(roleItem => roleItem.toJSON())))
      .filter((roleJson): roleJson is CmsRoleJson => roleJson !== undefined)

    return {
      ...data,
      roles: roleJsonList.map(roleJson => roleJson.code),
      rolesData: roleJsonList
    }
  }
}
