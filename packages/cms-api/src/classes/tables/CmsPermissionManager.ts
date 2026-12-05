import type { PgColumn } from 'drizzle-orm/pg-core'

import { CMS_PERMISSION_ERROR_GROUP } from '../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../media/schema/permissions'
import { CmsDbListCreatedOriginAbstract } from '../abstract/CmsDbListCreatedOriginAbstract'
import { CmsPermissionItem } from './CmsPermissionItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsPermission } from '../../types/cmsDbTypes'

/**
 * Manages CMS permission collections: querying filtered and paginated lists, loading by IDs, and wrapping records into CmsPermissionItem instances.
 *
 * Класс для управления списком прав доступа CMS: фильтрация и пагинация списков, выборка по ID и оборачивание записей в экземпляры CmsPermissionItem.
 */
export class CmsPermissionManager extends CmsDbListCreatedOriginAbstract<
  typeof permissions,
  CmsPermission,
  CmsPermissionItem
> {
  /** ErrorCenter group name for permission errors / Имя группы ошибок ErrorCenter для прав доступа */
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  /**
   * Initializes the permission manager with a CmsDbInstance.
   *
   * Инициализирует менеджер прав доступа с экземпляром CmsDbInstance.
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    databaseInstance?: CmsDbInstance
  ) {
    super(permissions, databaseInstance)
  }

  /**
   * Returns searchable text columns for the permissions table.
   *
   * Возвращает текстовые колонки для поиска по таблице прав доступа.
   * @returns Searchable text columns / Колонки для текстового поиска
   */
  protected override getSearchColumns(): readonly PgColumn[] {
    return [permissions.code, permissions.name, permissions.description]
  }

  /**
   * Wraps a plain permission record into a CmsPermissionItem instance.
   *
   * Оборачивает запись права доступа в экземпляр CmsPermissionItem.
   * @param permissionRecord Permission database record / Запись права доступа из базы данных
   * @returns Wrapped CmsPermissionItem instance / Экземпляр CmsPermissionItem
   */
  protected wrapItem(permissionRecord: CmsPermission): CmsPermissionItem {
    return new CmsPermissionItem(permissionRecord, this.databaseInstance)
  }
}
