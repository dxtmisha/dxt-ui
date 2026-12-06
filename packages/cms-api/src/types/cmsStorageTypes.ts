/** Callback signature for reading a value from external CMS storage / Сигнатура функции чтения значения из внешнего хранилища CMS */
export type CmsStorageGetListener = (
  key: string,
  group?: string
) => Promise<unknown> | unknown

/** Callback signature for writing a value with optional TTL to external CMS storage / Сигнатура функции записи значения с необязательным TTL во внешнее хранилище CMS */
export type CmsStorageSetListener = (
  key: string,
  value: unknown,
  ttlMs?: number,
  group?: string
) => Promise<void> | void

/** Callback signature for removing a value from external CMS storage / Сигнатура функции удаления значения из внешнего хранилища CMS */
export type CmsStorageRemoveListener = (
  key: string,
  group?: string
) => Promise<void> | void

/** Callback signature for clearing all or group-scoped values in external CMS storage / Сигнатура функции очистки всех или групповых записей во внешнем хранилище CMS */
export type CmsStorageClearListener = (
  group?: string
) => Promise<void> | void

/** Storage provider overrides for CMS initialization / Пользовательские настройки провайдера хранилища для инициализации CMS */
export interface CmsStorageInitOptions {
  /** Custom key read handler / Пользовательский обработчик чтения по ключу */
  get?: CmsStorageGetListener
  /** Custom key write handler / Пользовательский обработчик записи по ключу */
  set?: CmsStorageSetListener
  /** Custom key remove handler / Пользовательский обработчик удаления по ключу */
  remove?: CmsStorageRemoveListener
  /** Custom clear handler / Пользовательский обработчик очистки хранилища */
  clear?: CmsStorageClearListener
}
