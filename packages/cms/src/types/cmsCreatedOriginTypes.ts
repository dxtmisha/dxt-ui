/**
 * Created origin entity data /
 * Данные источника создания
 */
export interface CmsCreatedOrigin {
  /** Unique identifier / Уникальный идентификатор */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Creation timestamp / Дата создания */
  createdAt: string | Date
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: string | Date
  /** Unique origin code / Уникальный код источника */
  code: string
  /** Display name or translation key / Название или ключ перевода */
  name: string
  /** Description or translation key / Описание или ключ перевода */
  description: string | null
}

/**
 * Shared created origin fields /
 * Общие поля источника создания
 */
export interface CmsCreatedOriginRelation {
  /** Created origin code / Код источника создания */
  createdOrigin: string | null
  /** Optional expanded created origin object / Необязательный объект источника создания */
  createdOriginData?: CmsCreatedOrigin | null
}
