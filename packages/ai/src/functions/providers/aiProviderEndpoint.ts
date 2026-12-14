import { AiEndpoint } from '../../classes/AiEndpoint'
import type {
  AiConfigOptions,
  AiEndpointOptions,
  AiProviderFactory
} from '../../types/aiTypes'

/**
 * Browser-safe and SSR-safe provider wrapper for custom HTTP/SSE backend endpoints (e.g. `/api/chat`).
 * Keeps provider API keys and private prompts on the server while exposing the full `Ai` and `AiChat` API on the client.
 *
 * Безопасная для браузера и SSR функция-обёртка провайдера для собственных HTTP/SSE бэкенд-эндпоинтов (например, `/api/chat`).
 * Позволяет хранить API-ключи и системные промпты на сервере, сохраняя полный API `Ai` и `AiChat` на клиенте.
 * @param options client configuration and endpoint options / параметры конфигурации клиента и эндпоинта
 * @returns endpoint provider factory / фабрика провайдера эндпоинта
 */
export function aiProviderEndpoint(
  options?: AiConfigOptions & AiEndpointOptions
): AiProviderFactory {
  return new AiEndpoint(options).createFactory()
}
