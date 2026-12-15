import type { AiConfigOptions, AiProviderSettings } from '../types/aiTypes'

/**
 * Extracts standard provider SDK initialization settings (`apiKey`, `baseURL`, `headers`) from `AiConfigOptions`.
 *
 * Извлекает стандартные настройки инициализации SDK провайдера (`apiKey`, `baseURL`, `headers`) из `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns provider settings object / объект настроек провайдера
 */
export function toAiProviderSettings(options?: AiConfigOptions): AiProviderSettings {
  return {
    ...(options?.key ? { apiKey: options.key } : {}),
    ...(options?.baseURL ? { baseURL: options.baseURL } : {}),
    ...(options?.headers ? { headers: { ...options.headers } } : {})
  }
}
