import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS database operations / Имя группы ошибок для операций базы данных CMS */
export const CMS_DB_ERROR_GROUP = 'cms-db'

/**
 * Error cause definitions for CMS database operations.
 *
 * Список описаний причин ошибок для операций базы данных CMS.
 */
export const cmsDbErrorCauseList: ErrorCenterCauseList = [
  // Database connection string missing or connection initialization error / Отсутствует строка подключения или ошибка инициализации подключения к БД
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'connection',
    label: 'Database Connection Error',
    message: 'Database connection string is required.'
  },
  // Database count query error / Ошибка подсчёта записей в базе данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'count',
    label: 'Database Count Error',
    message: 'Failed to count records in the database.'
  },
  // Database insert query error / Ошибка создания записи в базе данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'create',
    label: 'Database Insert Error',
    message: 'Failed to insert record into the database.'
  },
  // Database delete query error / Ошибка удаления записи в базе данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'delete',
    label: 'Database Delete Error',
    message: 'Failed to delete record from the database.'
  },
  // Generic database query error / Общая ошибка выполнения запроса к базе данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'query',
    label: 'Database Query Error',
    message: 'Failed to execute database query.'
  },
  // Database read query error / Ошибка чтения записей из базы данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'read',
    label: 'Database Read Error',
    message: 'Failed to read records from the database.'
  },
  // Database update query error / Ошибка обновления записи в базе данных
  {
    group: CMS_DB_ERROR_GROUP,
    code: 'update',
    label: 'Database Update Error',
    message: 'Failed to update record in the database.'
  }
]
