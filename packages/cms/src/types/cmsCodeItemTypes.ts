/**
 * Common base fields shared by CMS catalog items with a unique `code` /
 * Общие базовые поля, разделяемые записями справочников CMS с уникальным `code`
 */
export interface CmsCodeItemBase {
  /** Unique identifier / Уникальный идентификатор */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Creation timestamp / Дата создания */
  createdAt: string
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: string
  /** Unique code / Уникальный код */
  code: string
  /** Display name or translation key / Название или ключ перевода */
  name: string
  /** Description or translation key / Описание или ключ перевода */
  description: string | null
}
