import { CMS_PERMISSION_ERROR_GROUP } from '../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../media/schema/permissions'
import { CmsDbCreatedOriginAbstract } from '../abstract/CmsDbCreatedOriginAbstract'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsPermission } from '../../types/cmsDbTypes'

/**
 * Represents a single CMS permission entity and provides instance-level methods for reading, creating, editing, loading, and deleting records.
 *
 * Представляет конкретное право доступа CMS и предоставляет методы для чтения, создания, редактирования, загрузки и удаления записей.
 */
export class CmsPermissionItem extends CmsDbCreatedOriginAbstract<
  typeof permissions,
  CmsPermission
> {
  /** ErrorCenter group name for permission errors / Имя группы ошибок ErrorCenter для прав доступа */
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  /**
   * Initializes a permission entity wrapper with optional record data and database instance manager.
   *
   * Инициализирует обёртку конкретного права доступа с необязательными данными и менеджером БД.
   * @param data Optional permission record snapshot / Необязательный снимок записи права доступа
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    data?: Partial<CmsPermission>,
    databaseInstance?: CmsDbInstance
  ) {
    super(permissions, data, databaseInstance)
  }
}
