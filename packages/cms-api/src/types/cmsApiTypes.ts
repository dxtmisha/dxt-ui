import type { ApiDataValidation } from '@dxtmisha/functional-basic'

/**
 * Standard API error response payload compatible with `@dxtmisha/functional-basic` (`ApiDataValidation` and `isApiSuccess`).
 *
 * Стандартная структура ответа API с ошибкой, совместимая с `@dxtmisha/functional-basic` (`ApiDataValidation` и `isApiSuccess`).
 */
export interface CmsApiErrorResponse extends ApiDataValidation {
  /** Semantic API response status / Семантический статус ответа API */
  status: 'error'
  /** Machine-readable error code / Машиночитаемый код ошибки */
  code: string | number
  /** Human-readable error message / Человекочитаемое сообщение об ошибке */
  message: string
  /** Delay before the blocked operation can be repeated / Пауза до повтора заблокированной операции */
  retryAfterMs?: number
}

/**
 * Standard API success response envelope (`{ status: 'success', data }`).
 *
 * Стандартная обёртка успешного ответа API (`{ status: 'success', data }`).
 */
export interface CmsApiSuccessResponse<T = unknown> extends ApiDataValidation {
  /** Semantic API response status / Семантический статус ответа API */
  status: 'success'
  /** Resolved response data payload / Данные успешного ответа */
  data: T
}

/**
 * Union type representing either a successful CMS API response or a standard error response.
 *
 * Объединённый тип ответа CMS API: успешный ответ или стандартный ответ с ошибкой.
 */
export type CmsApiResponse<T = unknown> =
  | CmsApiSuccessResponse<T>
  | CmsApiErrorResponse

/**
 * Pagination metadata included in CMS list API responses.
 *
 * Метаданные пагинации в ответах API со списками сущностей CMS.
 */
export interface CmsApiPaginationMeta {
  /** Total number of matching records / Общее количество подходящих записей */
  total: number
  /** Current 1-based page number / Номер текущей страницы (начиная с 1) */
  page: number
  /** Maximum records per page / Лимит записей на странице */
  limit: number
  /** Number of skipped records / Смещение выборки (количество пропущенных записей) */
  offset: number
  /** Total number of pages / Общее количество страниц */
  totalPages: number
  /** Whether more matching records exist beyond the current page / Существуют ли ещё записи после текущей страницы */
  hasMore: boolean
}

/**
 * Standard paginated list API data payload (`{ items, meta }`).
 *
 * Стандартная структура данных ответа API со списком и метаданными пагинации (`{ items, meta }`).
 */
export interface CmsApiListResponse<TItem = unknown> {
  /** Serialized list items / Сериализованные элементы списка */
  items: TItem[]
  /** Pagination metadata / Метаданные пагинации */
  meta: CmsApiPaginationMeta
}
