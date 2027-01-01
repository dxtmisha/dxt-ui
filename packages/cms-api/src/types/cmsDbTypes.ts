import type { InferSelectModel } from 'drizzle-orm'
import type {
  ErrorCenterCauseList,
  ErrorCenterInstance,
  TranslateDataFile
} from '@dxtmisha/functional-basic'
import type { SQL } from 'drizzle-orm'
import type { PgColumn, PgTable, SelectedFields } from 'drizzle-orm/pg-core'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import type { Sql } from 'postgres'
import type { CmsDbInstance } from '../classes/CmsDbInstance'
import type {
  createdOrigins,
  permissions,
  rolePermissions,
  roles,
  sessions,
  userRoles,
  users
} from '../media/schema/cmsSchema'
import type {
  CmsPasswordHashListener,
  CmsPasswordVerifyListener
} from '../classes/CmsPassword'
import type { CmsAuthConfig } from './cmsAuthTypes'
import type { CmsPasswordResetConfig } from './cmsPasswordResetTypes'
import type {
  CmsFileInitOptions,
  CmsFileProvider
} from './cmsFileTypes'
import type {
  CmsEmailInitOptions,
  CmsEmailMessage,
  CmsEmailNormalizedMessage,
  CmsNotificationProvider,
  CmsSmsInitOptions,
  CmsSmsMessage,
  CmsSmsNormalizedMessage
} from './cmsNotificationTypes'
import type {
  CmsStorageInitOptions,
  CmsStorageProvider
} from './cmsStorageTypes'
import type { CmsUserPublic } from './cmsUserTypes'

/** System record status for main CMS entities / Системный статус записи для основных сущностей CMS */
export enum CmsSystemStatus {
  /** Active record status / Активный статус записи */
  active = 'active',
  /** Blocked record status / Заблокированный статус записи */
  blocked = 'blocked',
  /** Soft-deleted record status / Мягко удалённый статус записи */
  deleted = 'deleted'
}

/** Base Drizzle PostgreSQL table constraint requiring id and systemStatus columns / Базовый тип таблицы Drizzle PostgreSQL с обязательными колонками id и systemStatus */
export type CmsIdTable = PgTable & {
  /** Primary identifier column / Колонка первичного идентификатора */
  id: PgColumn
  /** System record status column / Колонка системного статуса записи */
  systemStatus: PgColumn
  /** Optional creation timestamp column / Необязательная колонка даты создания */
  createdAt?: PgColumn
  /** Optional last update timestamp column / Необязательная колонка даты последнего обновления */
  updatedAt?: PgColumn
  /** Optional creation origin code column / Необязательная колонка кода источника создания */
  createdOrigin?: PgColumn
}

/** Drizzle PostgreSQL table constraint extending CmsIdTable with a unique code column / Тип таблицы Drizzle PostgreSQL, расширяющий CmsIdTable колонкой code */
export type CmsDbCodeTable = CmsIdTable & {
  /** Unique record code column / Колонка уникального кода записи */
  code: PgColumn
}

/** Drizzle PostgreSQL table constraint extending CmsDbCodeTable with name and description columns / Тип таблицы Drizzle PostgreSQL, расширяющий CmsDbCodeTable колонками name и description */
export type CmsCodeTable = CmsDbCodeTable & {
  /** Display name or translation key column / Колонка отображаемого названия или ключа перевода */
  name: PgColumn
  /** Optional description column / Колонка описания */
  description: PgColumn
}

/** Base CMS record shape containing only the primary identifier / Базовая структура записи CMS только с первичным идентификатором */
export interface CmsDbIdData {
  /** Primary identifier / Первичный идентификатор */
  id: number
}

/** Timestamp record shape containing identifier and timestamp fields / Структура записи с идентификатором и временными метками */
export interface CmsDbTimestampData extends CmsDbIdData {
  /** Creation timestamp / Дата создания */
  createdAt: Date
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: Date
}

/** Base CMS entity record shape containing identifier, system status, and timestamp fields / Базовая структура записи сущности CMS с полями идентификатора, системного статуса и временных меток */
export interface CmsDbItemData {
  /** Primary identifier / Первичный идентификатор */
  id: number
  /** System record status / Системный статус записи */
  systemStatus: CmsSystemStatus
  /** Creation timestamp / Дата создания */
  createdAt: Date
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: Date
}

/** Base CMS entity record shape containing identifier, system status, timestamps, and optional creation origin / Базовая структура записи сущности CMS с полями идентификатора, системного статуса, временных меток и необязательного источника создания */
export interface CmsDbCreatedOriginData extends CmsDbItemData {
  /** Optional creation origin code or null / Необязательный код источника создания или null */
  createdOrigin?: string | null
}

/** Base CMS entity record shape containing identifier, system status, timestamps, and unique code / Базовая структура записи сущности CMS с полями идентификатора, системного статуса, временных меток и уникального кода */
export interface CmsDbCodeData extends CmsDbCreatedOriginData {
  /** Unique record code / Уникальный код записи */
  code: string
}

/** Base CMS code entity record shape containing code, name, and description fields / Базовая структура записи сущности CMS с полями кода, названия и описания */
export interface CmsDbCodeItemData extends CmsDbCodeData {
  /** Display name or translation key / Отображаемое название или ключ перевода */
  name: string
  /** Optional description / Необязательное описание */
  description: string | null
}

/** Plain JSON object type produced by a CMS entity item's `toJSON()` method / Тип JSON-объекта, возвращаемого методом `toJSON()` экземпляра сущности CMS */
export type CmsDbItemJson<
  TItem extends { toJSON(): Promise<unknown> }
> = NonNullable<Awaited<ReturnType<TItem['toJSON']>>>

/** JSON representation of a CMS created-origin entity including optional related origin record / JSON-представление сущности CMS с источником создания и необязательной записью связанного источника */
export type CmsDbCreatedOriginJson<
  TData extends CmsDbCreatedOriginData = CmsDbCreatedOriginData
> = TData & {
  /** Related created origin record snapshot / Копия записи связанного источника создания */
  createdOriginData?: CmsCreatedOrigin
}

/** Validator/normalizer function applied to a column value before database update / Функция валидации и нормализации значения колонки перед обновлением в базе данных */
export type CmsDbUpdateValidator = (value: unknown) => unknown

/** Created origin record selected from database / Запись источника создания, полученная из базы данных */
export type CmsCreatedOrigin = typeof createdOrigins.$inferSelect

/** New created origin payload for database insert / Данные нового источника создания для вставки в базу данных */
export type CmsNewCreatedOrigin = typeof createdOrigins.$inferInsert

/** Permission record selected from database / Запись права доступа, полученная из базы данных */
export type CmsPermission = typeof permissions.$inferSelect

/** New permission payload for database insert / Данные нового права доступа для вставки в базу данных */
export type CmsNewPermission = typeof permissions.$inferInsert

/** Role record selected from database / Запись роли, полученная из базы данных */
export type CmsRole = typeof roles.$inferSelect

/** New role payload for database insert / Данные новой роли для вставки в базу данных */
export type CmsNewRole = typeof roles.$inferInsert

/** New role payload with assigned permission codes for seeding / Данные новой роли со списком кодов прав доступа для инициализации */
export interface CmsRoleSeed extends CmsNewRole {
  /** List of permission codes assigned to the role / Список кодов прав доступа, назначаемых роли */
  permissions: readonly string[]
}

/** Role permission relation record selected from database / Запись связи роли и права доступа, полученная из базы данных */
export type CmsRolePermission = typeof rolePermissions.$inferSelect

/** New role permission relation payload for database insert / Данные новой связи роли и права доступа для вставки в базу данных */
export type CmsNewRolePermission = typeof rolePermissions.$inferInsert

/** User metadata and preferences stored in JSONB / Метаданные и персональные настройки пользователя в JSONB */
export interface CmsUserMetadata {
  /** Preferred interface locale / Предпочитаемая локаль интерфейса */
  locale?: string
  /** Preferred user timezone / Предпочитаемый часовой пояс пользователя */
  timezone?: string
  /** Admin UI settings and preferences / Настройки интерфейса админки */
  settings?: Record<string, unknown>
  /** Soft delete ISO timestamp / Дата мягкого удаления в формате ISO */
  deletedAt?: string
  /** Custom project fields / Произвольные дополнительные поля проекта */
  [key: string]: unknown
}

/** User record selected from database / Запись пользователя, полученная из базы данных */
export type CmsUser = typeof users.$inferSelect

/** New user payload for database insert / Данные нового пользователя для вставки в базу данных */
export type CmsNewUser = typeof users.$inferInsert

/** Admin user payload with assigned role codes for seeding / Данные администратора со списком кодов ролей для инициализации */
export interface CmsAdminUserSeed extends CmsNewUser {
  /** List of role codes assigned to the admin user / Список кодов ролей, назначаемых администратору */
  roles: readonly string[]
}

/** User role relation record selected from database / Запись связи пользователя и роли, полученная из базы данных */
export type CmsUserRole = typeof userRoles.$inferSelect

/** New user role relation payload for database insert / Данные новой связи пользователя и роли для вставки в базу данных */
export type CmsNewUserRole = typeof userRoles.$inferInsert

/** Session metadata stored in JSONB / Метаданные сессии в JSONB */
export interface CmsSessionMetadata {
  /** Optional device label or platform summary / Необязательное описание устройства или платформы */
  device?: string
  /** Custom project fields / Произвольные дополнительные поля проекта */
  [key: string]: unknown
}

/** Session record selected from database / Запись сессии, полученная из базы данных */
export type CmsSession = typeof sessions.$inferSelect

/** New session payload for database insert / Данные новой сессии для вставки в базу данных */
export type CmsNewSession = typeof sessions.$inferInsert

/** Typed Drizzle database instance for CMS / Типизированный экземпляр базы данных Drizzle для CMS */
export type CmsDb = PostgresJsDatabase & {
  /** Underlying postgres.js client instance / Базовый экземпляр клиента postgres.js */
  $client?: Sql
}

/** Database or transaction executor for CMS queries / Исполнитель запросов БД или транзакции для CMS */
export type CmsDbExecutor = CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]

/** Options for querying multiple records from a CMS table / Опции выборки нескольких записей из таблицы CMS */
export interface CmsDbFindOptions {
  /** Optional selected columns map / Необязательный набор выбираемых колонок */
  select?: SelectedFields
  /** SQL order-by expression or list; defaults to ascending table ID / SQL-выражение сортировки; по умолчанию по возрастанию ID таблицы */
  orderBy?: SQL | readonly SQL[]
  /** Maximum number of records to return / Максимальное количество возвращаемых записей */
  limit?: number
  /** Number of records to skip / Количество пропускаемых записей */
  offset?: number
}

/** Options for querying target table records through a junction relation table / Параметры выборки записей целевой таблицы через связующую таблицу */
export interface CmsDbRelationFindOptions<
  TTargetTable extends CmsIdTable = CmsIdTable
> {
  /** Junction relation table schema / Схема связующей таблицы */
  relationTable: PgTable
  /** Source identifier column on the junction table / Колонка идентификатора исходной сущности в связующей таблице */
  sourceColumn: PgColumn
  /** Source entity identifier value / Значение идентификатора исходной сущности */
  sourceId: number
  /** Target identifier column on the junction table / Колонка идентификатора целевой сущности в связующей таблице */
  targetColumn: PgColumn
  /** Target table schema / Схема целевой таблицы */
  targetTable: TTargetTable
  /** Optional SQL order-by expression or list; defaults to ascending target table ID / Необязательное SQL-выражение сортировки; по умолчанию по возрастанию ID целевой таблицы */
  orderBy?: SQL | readonly SQL[]
}

/** Constructor signature for CMS entity item wrappers / Сигнатура конструктора обёртки записи сущности CMS */
export type CmsDbItemConstructor<
  TRecord extends CmsDbIdData,
  TItem
> = new (
  data?: Partial<TRecord>,
  databaseInstance?: CmsDbInstance
) => TItem

/** Options for loading and caching related entity items through a junction table / Параметры загрузки и кэширования связанных экземпляров сущностей через связующую таблицу */
export interface CmsDbRelationItemsOptions<
  TTargetTable extends CmsIdTable,
  TItem
> {
  /** Cache key identifying the relation on this item / Ключ кэша для идентификации связи в экземпляре */
  key: string
  /** Junction relation table schema / Схема связующей таблицы */
  relationTable: PgTable
  /** Source identifier column on the junction table / Колонка идентификатора исходной сущности в связующей таблице */
  sourceColumn: PgColumn
  /** Target identifier column on the junction table / Колонка идентификатора целевой сущности в связующей таблице */
  targetColumn: PgColumn
  /** Target table schema / Схема целевой таблицы */
  targetTable: TTargetTable
  /** Entity item constructor used to wrap each target record / Конструктор обёртки сущности для каждой целевой записи */
  ItemClass: CmsDbItemConstructor<InferSelectModel<TTargetTable> & CmsDbIdData, TItem>
  /** Optional SQL order-by expression or list; defaults to ascending target table ID / Необязательное SQL-выражение сортировки; по умолчанию по возрастанию ID целевой таблицы */
  orderBy?: SQL | readonly SQL[]
}

/** Cached related items entry scoped to an entity identifier / Запись кэша связанных элементов, привязанная к идентификатору сущности */
export interface CmsDbRelationCacheEntry<TItem = unknown> {
  /** Entity identifier for which the relation was loaded / Идентификатор сущности, для которой была загружена связь */
  id: number
  /** Cached list of related item instances / Кэшированный список связанных экземпляров */
  items: TItem[]
}

/** Source ID paired with target entity codes for idempotent junction seeding / Пара исходного ID и кодов целевых сущностей для идемпотентной вставки связей */
export interface CmsSeedRelationByCodeLink {
  /** Source entity identifier / Идентификатор исходной сущности */
  sourceId: number
  /** Target entity codes to link / Коды целевых сущностей для связывания */
  targetCodes: readonly string[]
}

/** Options for seeding many-to-many junction relations resolved by target entity codes / Опции инициализации связей многие-ко-многим с разрешением целевых сущностей по кодам */
export interface CmsSeedRelationByCodeOptions<
  TRelationTable extends PgTable = PgTable,
  TTargetTable extends CmsDbCodeTable = CmsDbCodeTable
> {
  /** Junction relation table schema / Схема связующей таблицы */
  relationTable: TRelationTable
  /** Source identifier column on the junction table / Колонка идентификатора исходной сущности в связующей таблице */
  sourceColumn: PgColumn
  /** Target identifier column on the junction table / Колонка идентификатора целевой сущности в связующей таблице */
  targetColumn: PgColumn
  /** Target table schema containing `id` and unique `code` columns / Схема целевой таблицы с колонками `id` и уникальной `code` */
  targetTable: TTargetTable
  /** Source IDs paired with target entity codes / Связи исходных ID с кодами целевых сущностей */
  links: readonly CmsSeedRelationByCodeLink[]
}

/** Result of seeding CMS database records / Результат инициализации записей базы данных CMS */
export interface CmsSeedResult {
  /** Seeded or existing created origin records / Добавленные или существующие записи источников создания */
  createdOrigins: CmsCreatedOrigin[]
  /** Seeded or existing permission records / Добавленные или существующие записи прав доступа */
  permissions: CmsPermission[]
  /** Seeded or existing role records / Добавленные или существующие записи ролей */
  roles: CmsRole[]
  /** Seeded or existing default administrator user record / Добавленная или существующая запись администратора по умолчанию */
  adminUser?: CmsUserPublic
}

/** Password provider overrides for CMS initialization / Пользовательские настройки провайдера паролей для инициализации CMS */
export interface CmsPasswordInitOptions {
  /** Custom password hashing callback / Пользовательская функция хэширования пароля */
  hash?: CmsPasswordHashListener
  /** Custom password verification callback / Пользовательская функция проверки пароля */
  verify?: CmsPasswordVerifyListener
}

/** Custom seeding options for CMS database initialization / Пользовательские параметры сидинга при инициализации БД CMS */
export interface CmsSeedOptions {
  /** Additional created origins merged by code on top of `CMS_DEFAULT_CREATED_ORIGINS` / Дополнительные источники создания, объединяемые по коду поверх `CMS_DEFAULT_CREATED_ORIGINS` */
  createdOrigins?: readonly CmsNewCreatedOrigin[]
  /** Additional permissions merged by code on top of `CMS_DEFAULT_PERMISSIONS` / Дополнительные права доступа, объединяемые по коду поверх `CMS_DEFAULT_PERMISSIONS` */
  permissions?: readonly CmsNewPermission[]
  /** Additional roles merged by code on top of `CMS_DEFAULT_ROLES` / Дополнительные роли, объединяемые по коду поверх `CMS_DEFAULT_ROLES` */
  roles?: readonly CmsRoleSeed[]
  /** Custom administrator user payload overriding `CMS_DEFAULT_ADMIN_USER`, or `false` to skip admin seeding / Пользовательские данные администратора вместо `CMS_DEFAULT_ADMIN_USER`, либо `false` для пропуска создания администратора */
  adminUser?: CmsAdminUserSeed | false
}

/** Options for initializing the CMS runtime / Опции инициализации ядра CMS */
export interface CmsApiInitOptions {
  /** Public base URL where the CMS UI is hosted (stored in `GlobalServer` as `'cms:base-url'` and used as fallback `passwordReset.resetUrl`) / Публичный базовый URL интерфейса CMS (сохраняется в `GlobalServer` как `'cms:base-url'` и используется как fallback `passwordReset.resetUrl`) */
  baseUrl?: string
  /** PostgreSQL connection URI passed to `useCmsDb().setCmsDbConnectionString()` / Строка подключения PostgreSQL для `useCmsDb().setCmsDbConnectionString()` */
  connectionString?: string
  /** Typed Drizzle database or transaction executor; defaults to `useCmsDb().getCmsDb()` / Типизированный экземпляр или транзакция БД Drizzle; по умолчанию `useCmsDb().getCmsDb()` */
  database?: CmsDbExecutor
  /** Target ErrorCenter instance for registering CMS error causes / Целевой экземпляр ErrorCenter для регистрации описаний ошибок CMS */
  errorCenter?: ErrorCenterInstance
  /** Custom error cause list to register / Пользовательский список описаний ошибок для регистрации */
  causes?: ErrorCenterCauseList
  /** Custom password hashing and verification handlers for `CmsPassword.init()` / Пользовательские обработчики хэширования и проверки пароля для `CmsPassword.init()` */
  password?: CmsPasswordInitOptions
  /** Custom file storage provider or handlers for `CmsFile.init()` / Провайдер или обработчики файлового хранилища для `CmsFile.init()` */
  file?: CmsFileProvider | CmsFileInitOptions
  /** Custom email delivery provider or handlers for `CmsEmail.init()` / Провайдер или обработчики отправки email для `CmsEmail.init()` */
  email?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailInitOptions
  /** Custom SMS delivery provider or handlers for `CmsSms.init()` / Провайдер или обработчики отправки SMS для `CmsSms.init()` */
  sms?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsInitOptions
  /** Custom key-value storage provider or handlers for `CmsStorage.init()` / Провайдер или обработчики хранилища для `CmsStorage.init()` */
  storage?: CmsStorageProvider | CmsStorageInitOptions
  /** Custom session authentication configuration for `CmsAuth.init()` / Пользовательские параметры сессионной аутентификации для `CmsAuth.init()` */
  auth?: CmsAuthConfig
  /** Custom password reset configuration for `CmsAuthPasswordReset.init()` / Пользовательские параметры сброса пароля для `CmsAuthPasswordReset.init()` */
  passwordReset?: CmsPasswordResetConfig
  /** Additional lazy translation file loaders registered after default `cms-api` dictionaries / Дополнительные ленивые загрузчики файлов перевода, регистрируемые после стандартных словарей `cms-api` */
  translateFiles?: TranslateDataFile
  /** Additional synchronous translation dictionaries by locale registered after default English dictionary / Дополнительные синхронные словари переводов по локалям, регистрируемые после английского словаря по умолчанию */
  translateLocations?: Record<string, Record<string, string>>
  /** Controls database seeding: `true` (default) seeds defaults, `false` skips seeding, or pass `CmsSeedOptions` to extend/override defaults / Управление сидингом БД: `true` (по умолчанию) сидит дефолты, `false` отключает сидинг, либо `CmsSeedOptions` для дополнения/переопределения дефолтов */
  seed?: boolean | CmsSeedOptions
}
