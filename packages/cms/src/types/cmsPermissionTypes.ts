/**
 * Permission entity data /
 * Данные права доступа
 */
export interface CmsPermission {
  /** Unique identifier / Уникальный идентификатор */
  id: number
  /** System status / Системный статус */
  systemStatus: string
  /** Creation timestamp / Дата создания */
  createdAt: string | Date
  /** Last update timestamp / Дата последнего обновления */
  updatedAt: string | Date
  /** Unique permission code / Уникальный код права доступа */
  code: string
  /** Display name or translation key / Название или ключ перевода */
  name: string
  /** Description or translation key / Описание или ключ перевода */
  description: string | null
  /** Created origin code / Код источника создания */
  createdOrigin: string | null
}

/**
 * Shared permissions relation fields /
 * Общие поля привязанных прав доступа
 */
export interface CmsPermissionsRelation {
  /** Assigned permission codes / Коды назначенных прав доступа */
  permissions: string[]
  /** Assigned permissions / Назначенные права доступа */
  permissionsData: CmsPermission[]
}
