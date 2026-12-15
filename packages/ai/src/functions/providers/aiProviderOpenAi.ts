import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for OpenAI (ChatGPT) via `@ai-sdk/openai`.
 * Dynamically imports `@ai-sdk/openai` and initializes `createOpenAI` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера OpenAI (ChatGPT) через `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai` и инициализирует `createOpenAI` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenAI provider factory / фабрика провайдера OpenAI
 */
export async function aiProviderOpenAi(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')

  return createOpenAI(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
