import {
  ApiInstance,
  ErrorCenter,
  ErrorCenterThrowInstance,
  type ApiFetch,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

/** Default timeout for third-party map HTTP requests / Таймаут HTTP-запросов к провайдерам карт */
const DEFAULT_MAP_API_TIMEOUT_MS = 12_000

/**
 * Creates an isolated `ApiInstance` client for a third-party map provider REST API
 * so provider requests never mutate the global application `Api` configuration or loading state.
 * Always ensures a trailing slash on the base URL so relative paths resolve safely.
 *
 * Создаёт изолированный клиент `ApiInstance` для REST API провайдера карт,
 * не влияющий на глобальную конфигурацию и индикатор загрузки приложения `Api`.
 * Гарантирует завершающий слеш в базовом URL для безопасного склеивания относительных путей.
 * @param baseUrl base endpoint URL / базовый URL сервиса
 * @returns isolated API client / изолированный HTTP-клиент
 */
export function createMapApiClient(baseUrl: string): ApiInstance {
  const trimmed = baseUrl.trim()
  const normalizedUrl = trimmed && !trimmed.endsWith('/') ? `${trimmed}/` : trimmed
  return new ApiInstance(normalizedUrl).setTimeout(DEFAULT_MAP_API_TIMEOUT_MS)
}

/**
 * Performs an isolated GET JSON request via a map provider `ApiInstance`.
 * Throws a structured `ErrorCenterError` when the HTTP status is 400 or greater.
 *
 * Выполняет изолированный GET JSON-запрос через `ApiInstance` провайдера карт.
 * Выбрасывает структурированную `ErrorCenterError` при HTTP-статусе 400 и выше.
 * @param client provider API client / HTTP-клиент провайдера
 * @param path relative endpoint path / относительный путь эндпоинта
 * @param parameters query parameters / параметры строки запроса
 * @param headers optional request headers / необязательные заголовки
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @returns parsed JSON response / распарсенный JSON-ответ
 */
export async function requestMapJson<Response>(
  client: ApiInstance,
  path: string,
  parameters: Record<string, unknown> = {},
  headers?: Record<string, string>,
  errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
): Promise<Response> {
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  const fetchConfig: ApiFetch = {
    path: normalizedPath,
    request: parameters,
    toData: false,
    hideLoading: true,
    hideError: true,
    global: false,
    globalPreparation: false,
    globalEnd: false,
    headers: headers ?? null
  }

  const response = await client.get<Response>(fetchConfig)
  const statusCode = client.getStatus().getStatus()

  if (statusCode !== undefined && statusCode >= 400) {
    new ErrorCenterThrowInstance(errorCenter).on({
      group: 'maps',
      code: 'httpError',
      message: `Map provider request failed with HTTP ${statusCode}`,
      details: {
        status: statusCode,
        path: normalizedPath,
        response
      }
    })
  }

  return response
}
