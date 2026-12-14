import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Anthropic (Claude) via `@ai-sdk/anthropic`.
 * Dynamically imports `@ai-sdk/anthropic` and initializes `createAnthropic` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера Anthropic (Claude) через `@ai-sdk/anthropic`.
 * Динамически импортирует `@ai-sdk/anthropic` и инициализирует `createAnthropic` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Anthropic provider factory / фабрика провайдера Anthropic
 */
export async function aiProviderClaude(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createAnthropic } = await import('@ai-sdk/anthropic')

  return createAnthropic(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
