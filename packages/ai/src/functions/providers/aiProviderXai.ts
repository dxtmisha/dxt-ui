import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for xAI (Grok) via `@ai-sdk/xai`.
 * Dynamically imports `@ai-sdk/xai` and initializes `createXai` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера xAI (Grok) через `@ai-sdk/xai`.
 * Динамически импортирует `@ai-sdk/xai` и инициализирует `createXai` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns xAI provider factory / фабрика провайдера xAI
 */
export async function aiProviderXai(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createXai } = await import('@ai-sdk/xai')

  return createXai(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
