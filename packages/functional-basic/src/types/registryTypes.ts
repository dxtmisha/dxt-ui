/** Group identifier for registry entries / Идентификатор группы записей реестра */
export type RegistryGroup = string

/** Unique entry identifier in the registry / Уникальный идентификатор записи в реестре */
export type RegistryId = string

/** Type of mutation performed on the registry / Тип изменения, выполненного в реестре */
export type RegistryChangeAction = 'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'

/**
 * Callback invoked when the registry entries list changes /
 * Функция обратного вызова, вызываемая при изменении списка записей реестра
 */
export type RegistryChangeCallback = (action: RegistryChangeAction) => void

/**
 * Entry stored in the registry /
 * Запись, хранимая в реестре
 */
export interface RegistryItem<
  Data = Record<string, unknown>,
  Result = unknown
> {
  /** Unique entry identifier / Уникальный идентификатор записи */
  id: RegistryId
  /** Group identifier / Идентификатор группы */
  group: RegistryGroup
  /** Active state checker (defaults to true when omitted) / Функция проверки активности (по умолчанию true, если не передана) */
  isActive?(data?: Data): boolean
  /** Priority for sorting (higher value has higher priority) / Приоритет для сортировки (чем выше значение, тем выше приоритет) */
  priority?: number
  /** Arbitrary data passed to isActive and execute / Произвольные данные, передаваемые в isActive и execute */
  data?: Data
  /** Execution function invoked with item data / Функция выполнения, вызываемая с данными записи */
  execute?(data?: Data): Result
}

/**
 * List of registry entries /
 * Список записей реестра
 */
export type RegistryList<
  Data = Record<string, unknown>,
  Result = unknown
> = RegistryItem<Data, Result>[]
