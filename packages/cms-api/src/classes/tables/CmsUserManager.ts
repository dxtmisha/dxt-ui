import { getTableColumns } from 'drizzle-orm'
import type { PgColumn, SelectedFields } from 'drizzle-orm/pg-core'

import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { users } from '../../media/schema/users'
import { CmsDbListCreatedOriginAbstract } from '../abstract/CmsDbListCreatedOriginAbstract'
import { CmsUserItem } from './CmsUserItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsUserPublic } from '../../types/cmsUserTypes'

/** Public user table columns excluding password hash / Публичные колонки таблицы пользователей без хэша пароля */
const { passwordHash: _passwordHash, ...USER_PUBLIC_COLUMNS } = /* #__PURE__ */ getTableColumns(users)

/**
 * Manages CMS user collections: querying filtered and paginated public user lists, loading by IDs, and wrapping records into CmsUserItem instances.
 *
 * Класс для управления списком пользователей CMS: фильтрация и пагинация публичных списков, выборка по ID и оборачивание записей в экземпляры CmsUserItem.
 */
export class CmsUserManager extends CmsDbListCreatedOriginAbstract<
  typeof users,
  CmsUserPublic,
  CmsUserItem,
  CmsUserPublic
> {
  /** ErrorCenter group name for user errors / Имя группы ошибок ErrorCenter для пользователей */
  protected readonly errorGroup = CMS_USER_ERROR_GROUP

  /** Selected columns map defaulting to public user columns without `passwordHash` / Набор выбираемых колонок по умолчанию без `passwordHash` */
  protected override select?: SelectedFields = USER_PUBLIC_COLUMNS

  /**
   * Initializes the user manager with a CmsDbInstance.
   *
   * Инициализирует менеджер пользователей с экземпляром CmsDbInstance.
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    databaseInstance?: CmsDbInstance
  ) {
    super(users, databaseInstance)
  }

  /**
   * Sets the selected columns map for list queries, restoring public columns without `passwordHash` when undefined is passed.
   *
   * Задаёт карту выбираемых колонок для запросов списка или восстанавливает публичный набор колонок без `passwordHash` при передаче undefined.
   * @param select Optional selected columns map / Необязательный набор выбираемых колонок
   * @returns Current user manager instance / Текущий экземпляр менеджера пользователей
   */
  override setSelect(select?: SelectedFields): this {
    return super.setSelect(select ?? USER_PUBLIC_COLUMNS)
  }

  /**
   * Returns searchable text columns for the users table.
   *
   * Возвращает текстовые колонки для поиска по таблице пользователей.
   * @returns Searchable text columns / Колонки для текстового поиска
   */
  protected override getSearchColumns(): readonly PgColumn[] {
    return [users.email, users.username, users.firstName, users.lastName, users.middleName]
  }

  /**
   * Wraps a plain public user record into a CmsUserItem instance.
   *
   * Оборачивает публичную запись пользователя в экземпляр CmsUserItem.
   * @param userRecord Public user database record / Публичная запись пользователя из базы данных
   * @returns Wrapped CmsUserItem instance / Экземпляр CmsUserItem
   */
  protected wrapItem(userRecord: CmsUserPublic): CmsUserItem {
    return new CmsUserItem(userRecord, this.databaseInstance)
  }
}
