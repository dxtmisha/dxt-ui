import type { PgColumn } from 'drizzle-orm/pg-core'

import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../media/schema/createdOrigins'
import { CmsCreatedOriginItem } from './CmsCreatedOriginItem'
import { CmsDbListSystemStatusAbstract } from '../abstract/CmsDbListSystemStatusAbstract'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsCreatedOrigin } from '../../types/cmsDbTypes'

/**
 * Manages CMS created origin collections: querying filtered and paginated lists, loading by IDs, and wrapping records into CmsCreatedOriginItem instances.
 *
 * Класс для управления списком источников создания записей CMS: фильтрация и пагинация списков, выборка по ID и оборачивание записей в экземпляры CmsCreatedOriginItem.
 */
export class CmsCreatedOriginManager extends CmsDbListSystemStatusAbstract<
  typeof createdOrigins,
  CmsCreatedOrigin,
  CmsCreatedOriginItem
> {
  /** ErrorCenter group name for created origin errors / Имя группы ошибок ErrorCenter для источников создания записей */
  protected readonly errorGroup = CMS_CREATED_ORIGIN_ERROR_GROUP

  /**
   * Initializes the created origin manager with a CmsDbInstance.
   *
   * Инициализирует менеджер источников создания записей с экземпляром CmsDbInstance.
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    databaseInstance?: CmsDbInstance
  ) {
    super(createdOrigins, databaseInstance)
  }

  /**
   * Wraps a plain created origin record into a CmsCreatedOriginItem instance.
   *
   * Оборачивает запись источника создания в экземпляр CmsCreatedOriginItem.
   * @param originRecord Created origin database record / Запись источника создания из базы данных
   * @returns Wrapped CmsCreatedOriginItem instance / Экземпляр CmsCreatedOriginItem
   */
  /**
   * Returns searchable text columns for the created origins table.
   *
   * Возвращает текстовые колонки для поиска по таблице источников создания.
   */
  protected override getSearchColumns(): readonly PgColumn[] {
    return [createdOrigins.code, createdOrigins.name, createdOrigins.description]
  }

  protected wrapItem(originRecord: CmsCreatedOrigin): CmsCreatedOriginItem {
    return new CmsCreatedOriginItem(originRecord, this.databaseInstance)
  }
}
