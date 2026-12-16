import { CMS_ROLE_ERROR_GROUP } from '../../media/errors/cmsRoleErrorCauseList'
import { permissions } from '../../media/schema/permissions'
import { rolePermissions } from '../../media/schema/rolePermissions'
import { roles } from '../../media/schema/roles'
import { CmsDbBasicInfoAbstract } from '../abstract/CmsDbBasicInfoAbstract'
import { CmsVerification } from '../CmsVerification'
import { CmsPermissionItem } from './CmsPermissionItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type {
  CmsPermission,
  CmsRole
} from '../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../types/cmsRoleTypes'

/**
 * Represents a single CMS role entity and provides instance-level methods for reading, creating, editing, loading, deleting records, and checking assigned permissions.
 *
 * Представляет конкретную роль CMS и предоставляет методы для чтения, создания, редактирования, загрузки, удаления записей и проверки назначенных прав доступа.
 */
export class CmsRoleItem extends CmsDbBasicInfoAbstract<
  typeof roles,
  CmsRole
> {
  /** ErrorCenter group name for role errors / Имя группы ошибок ErrorCenter для ролей */
  protected readonly errorGroup = CMS_ROLE_ERROR_GROUP

  /**
   * Initializes a role entity wrapper with optional record data and database instance manager.
   *
   * Инициализирует обёртку конкретной роли с необязательными данными и менеджером БД.
   * @param data Optional role record snapshot / Необязательный снимок записи роли
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    data?: Partial<CmsRole>,
    databaseInstance?: CmsDbInstance
  ) {
    super(roles, data, databaseInstance)
  }

  /**
   * Checks whether the role includes a permission with the specified code.
   *
   * Проверяет, назначено ли роли право доступа с указанным кодом.
   * @param permissionCode Permission code / Код права доступа
   * @returns True if permission is assigned / True, если право доступа назначено
   */
  async hasPermission(permissionCode: string): Promise<boolean> {
    const normalizedCode = CmsVerification.normalizeCode(permissionCode, false)
    if (normalizedCode.length === 0) {
      return false
    }

    const permissionItems = await this.getPermissionItems()

    return permissionItems.some(
      permissionItem => permissionItem.getCode() === normalizedCode
    )
  }

  /**
   * Loads (or reads from cache) and returns cloned data snapshots of the permissions assigned to this role.
   *
   * Загружает (или берёт из кэша) и возвращает копии записей прав доступа, назначенных этой роли.
   * @returns List of assigned permission record snapshots / Список копий записей назначенных прав доступа
   */
  async getPermissionData(): Promise<CmsPermission[]> {
    return (await this.getPermissionItems())
      .map(item => item.getData())
      .filter((data): data is CmsPermission => data !== undefined)
  }

  /**
   * Loads (or returns from cache) the list of related CmsPermissionItem instances assigned to this role.
   *
   * Загружает (или возвращает из кэша) список связанных экземпляров CmsPermissionItem, назначенных этой роли.
   * @returns Cached or newly loaded list of CmsPermissionItem instances / Кэшированный или загруженный список экземпляров CmsPermissionItem
   */
  async getPermissionItems(): Promise<CmsPermissionItem[]> {
    return this.getRelation().getItems({
      key: 'permissions',
      relationTable: rolePermissions,
      sourceColumn: rolePermissions.roleId,
      targetColumn: rolePermissions.permissionId,
      targetTable: permissions,
      ItemClass: CmsPermissionItem
    })
  }

  /**
   * Returns a plain object representation of the role record including optional `createdOriginData` and assigned `permissions`.
   *
   * Возвращает объект с данными записи роли, включая необязательный `createdOriginData` и назначенные права доступа `permissions`.
   * @returns Role record snapshot with optional `createdOriginData` and `permissions`, or undefined / Копия записи роли с необязательным `createdOriginData` и `permissions` или undefined
   */
  override async toJSON(): Promise<CmsRoleJson | undefined> {
    const data = await super.toJSON()

    if (!data) {
      return undefined
    }

    const permissionsData = await this.getPermissionData()

    return {
      ...data,
      permissions: permissionsData.map(permission => permission.code),
      permissionsData
    }
  }
}
