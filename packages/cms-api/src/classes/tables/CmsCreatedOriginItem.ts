import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../media/schema/createdOrigins'
import { CmsDbBasicInfoAbstract } from '../abstract/CmsDbBasicInfoAbstract'
import { CmsVerification } from '../CmsVerification'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsCreatedOrigin } from '../../types/cmsDbTypes'

/** System created origin code / Код системного источника создания записей */
const SYSTEM_CREATED_ORIGIN_CODE = 'system'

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

  /**
   * Checks whether this persisted created origin represents the system origin (`hasId() && code === 'system'`).
   *
   * Проверяет, является ли данный сохранённый источник создания системным (`hasId() && code === 'system'`).
   * @returns True if the created origin has a valid ID and represents the system origin / True, если у источника создания есть валидный ID и он является системным
   */
  override isSystem(): boolean {
    return this.hasId() && (
      super.isSystem()
        || CmsVerification.normalizeCode(this.getCode(), false) === SYSTEM_CREATED_ORIGIN_CODE
    )
  }

  /**
   * Returns columns forbidden for updates, additionally locking `code` on the system origin so it keeps its delete protection.
   *
   * Возвращает колонки, запрещённые к обновлению, дополнительно блокируя `code` у системного источника, чтобы он сохранял защиту от удаления.
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected override getForbiddenUpdateColumns(): readonly string[] {
    const columns = super.getForbiddenUpdateColumns()

    return this.isSystem() ? [...columns, 'code'] : columns
  }
}
