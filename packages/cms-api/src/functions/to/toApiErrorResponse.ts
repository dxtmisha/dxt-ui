import {
  ErrorCenterError,
  isNumber,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'
import type { CmsApiErrorResponse } from '../../types/cmsApiTypes'

/** Default machine-readable error code / Код ошибки по умолчанию */
const DEFAULT_API_ERROR_CODE = 'SERVER_ERROR'

/** Default human-readable error message / Сообщение об ошибке по умолчанию */
const DEFAULT_API_ERROR_MESSAGE = 'Internal server error'

/**
 * Converts any thrown error (primarily `ErrorCenterError` thrown via `ErrorCenterThrow`) into the standard API error payload (`CmsApiErrorResponse`).
 *
 * Преобразует любое выброшенное исключение (в первую очередь `ErrorCenterError` из `ErrorCenterThrow`) в стандартный объект ошибки API (`CmsApiErrorResponse`).
 * @param error Caught error value / Перехваченное значение ошибки
 * @returns Standard API error payload / Стандартный объект ответа API с ошибкой
 */
export function toApiErrorResponse(
  error?: unknown
): CmsApiErrorResponse {
  let code: string | number = DEFAULT_API_ERROR_CODE
  let message: string
  let retryAfterMs: number | undefined

  if (error instanceof ErrorCenterError) {
    code = error.getCode()
    message = error.getMessage() ?? error.message

    const details: unknown = error.getDetails()
    if (isObjectNotArray(details) && isNumber(details.retryAfterMs)) {
      retryAfterMs = Number(details.retryAfterMs)
    }
  } else if (error instanceof Error) {
    message = error.message || DEFAULT_API_ERROR_MESSAGE
  } else {
    message = isString(error) && error.length > 0 ? error : DEFAULT_API_ERROR_MESSAGE
  }

  return {
    status: 'error',
    code,
    message,
    ...(retryAfterMs === undefined ? {} : { retryAfterMs })
  }
}
