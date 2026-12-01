import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../media/schema/createdOrigins'
import { CmsDbBasicInfoAbstract } from '../abstract/CmsDbBasicInfoAbstract'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsCreatedOrigin } from '../../types/cmsDbTypes'

/**
 * Represents a single CMS created origin entity and provides instance-level methods for reading, creating, editing, loading, and deleting records.
 *
 * Представляет конкретный источник создания записей CMS и предоставляет методы для чтения, создания, редактирования, загрузки и удаления записей.
 */
export class CmsCreatedOriginItem extends CmsDbBasicInfoAbstract<
  typeof createdOrigins,
  CmsCreatedOrigin
> {
  /** ErrorCenter group name for created origin errors / Имя группы ошибок ErrorCenter для источников создания записей */
  protected readonly errorGroup = CMS_CREATED_ORIGIN_ERROR_GROUP

  /**
   * Initializes a created origin entity wrapper with optional record data and database instance manager.
   *
   * Инициализирует обёртку конкретного источника создания записей с необязательными данными и менеджером БД.
   * @param data Optional created origin record snapshot / Необязательный снимок записи источника создания
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    data?: Partial<CmsCreatedOrigin>,
    databaseInstance?: CmsDbInstance
  ) {
    super(createdOrigins, data, databaseInstance)
  }
}
