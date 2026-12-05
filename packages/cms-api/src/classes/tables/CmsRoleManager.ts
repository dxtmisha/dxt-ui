import type { PgColumn } from 'drizzle-orm/pg-core'

import { CMS_ROLE_ERROR_GROUP } from '../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../media/schema/roles'
import { CmsDbListCreatedOriginAbstract } from '../abstract/CmsDbListCreatedOriginAbstract'
import { CmsRoleItem } from './CmsRoleItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsRole } from '../../types/cmsDbTypes'

/**
 * Manages CMS role collections: querying filtered and paginated lists, loading by IDs, and wrapping records into CmsRoleItem instances.
 *
 * Класс для управления списком ролей CMS: фильтрация и пагинация списков, выборка по ID и оборачивание записей в экземпляры CmsRoleItem.
 */
export class CmsRoleManager extends CmsDbListCreatedOriginAbstract<
  typeof roles,
  CmsRole,
  CmsRoleItem
> {
  /** ErrorCenter group name for role errors / Имя группы ошибок ErrorCenter для ролей */
  protected readonly errorGroup = CMS_ROLE_ERROR_GROUP

  /**
   * Initializes the role manager with a CmsDbInstance.
   *
   * Инициализирует менеджер ролей с экземпляром CmsDbInstance.
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    databaseInstance?: CmsDbInstance
  ) {
    super(roles, databaseInstance)
  }

  /**
   * Returns searchable text columns for the roles table.
   *
   * Возвращает текстовые колонки для поиска по таблице ролей.
   * @returns Searchable text columns / Колонки для текстового поиска
   */
  protected override getSearchColumns(): readonly PgColumn[] {
    return [roles.code, roles.name, roles.description]
  }

  /**
   * Wraps a plain role record into a CmsRoleItem instance.
   *
   * Оборачивает запись роли в экземпляр CmsRoleItem.
   * @param roleRecord Role database record / Запись роли из базы данных
   * @returns Wrapped CmsRoleItem instance / Экземпляр CmsRoleItem
   */
  protected wrapItem(roleRecord: CmsRole): CmsRoleItem {
    return new CmsRoleItem(roleRecord, this.databaseInstance)
  }
}
