import { ApiInstance, type ApiFetch } from '@dxtmisha/functional-basic'

/** Default timeout for third-party map HTTP requests / Таймаут HTTP-запросов к провайдерам карт */
const DEFAULT_MAP_API_TIMEOUT_MS = 12_000

/**
 * Creates an isolated `ApiInstance` client for a third-party map provider REST API
 * so provider requests never mutate the global application `Api` configuration or loading state.
 *
 * Создаёт изолированный клиент `ApiInstance` для REST API провайдера карт,
 * не влияющий на глобальную конфигурацию и индикатор загрузки приложения `Api`.
 * @param baseUrl base endpoint URL / базовый URL сервиса
 * @returns isolated API client / изолированный HTTP-клиент
 */
export function createMapApiClient(baseUrl: string): ApiInstance {
  return new ApiInstance(baseUrl).setTimeout(DEFAULT_MAP_API_TIMEOUT_MS)
}

/**
 * Performs an isolated GET JSON request via a map provider `ApiInstance`.
 *
 * Выполняет изолированный GET JSON-запрос через `ApiInstance` провайдера карт.
 * @param client provider API client / HTTP-клиент провайдера
 * @param path relative endpoint path / относительный путь эндпоинта
 * @param parameters query parameters / параметры строки запроса
 * @param headers optional request headers / необязательные заголовки
 * @returns parsed JSON response / распарсенный JSON-ответ
 */
export async function requestMapJson<Response>(
  client: ApiInstance,
  path: string,
  parameters: Record<string, unknown> = {},
  headers?: Record<string, string>
): Promise<Response> {
  const fetchConfig: ApiFetch = {
    path,
    request: parameters,
    toData: false,
    hideLoading: true,
    hideError: true,
    global: false,
    globalPreparation: false,
    globalEnd: false,
    headers: headers ?? null
  }

  return client.get<Response>(fetchConfig)
}
