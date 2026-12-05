import {
  ErrorCenter,
  ErrorCenterError,
  executePromise
} from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from './to/toApiErrorResponse'
import type { CmsApiResponse } from '../types/cmsApiTypes'

/** Default ErrorCenter group for unexpected exceptions / Группа ErrorCenter по умолчанию для неожиданных исключений */
const DEFAULT_API_ERROR_GROUP = 'api'

/**
 * Safely executes a synchronous or asynchronous callback and wraps its resolved value in `{ status: 'success', data }`,
 * or catches any thrown exception (including `ErrorCenterError` from `ErrorCenterThrow`) and converts it into a standard `{ status: 'error', code, message }` response object.
 *
 * Безопасно выполняет синхронную или асинхронную функцию и оборачивает результат в `{ status: 'success', data }`,
 * а при возникновении ошибки (в том числе `ErrorCenterError` из `ErrorCenterThrow`) перехватывает её и возвращает объект ответа API стандартной структуры `{ status: 'error', code, message }`.
 * @param callback Function, Promise, or value to execute / Выполняемая функция, Promise или значение
 * @returns Wrapped `CmsApiSuccessResponse` on success or `CmsApiErrorResponse` on failure / Обёрнутый успешный ответ `CmsApiSuccessResponse` или ответ с ошибкой `CmsApiErrorResponse`
 */
export async function executeCmsApi<T = unknown>(
  callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T
): Promise<CmsApiResponse<Awaited<T>>> {
  try {
    return {
      status: 'success',
      data: await executePromise(callback)
    }
  } catch (error) {
    const response = toApiErrorResponse(error)

    if (!(error instanceof ErrorCenterError)) {
      ErrorCenter.on({
        group: DEFAULT_API_ERROR_GROUP,
        code: String(response.code),
        message: response.message,
        details: error
      })
    }

    return response
  }
}
