import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Anthropic (Claude) via `@ai-sdk/anthropic`.
 * Dynamically imports `@ai-sdk/anthropic` and initializes `createAnthropic` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера Anthropic (Claude) через `@ai-sdk/anthropic`.
 * Динамически импортирует `@ai-sdk/anthropic` и инициализирует `createAnthropic` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Anthropic provider factory / фабрика провайдера Anthropic
 * @throws {ErrorCenterError} if `@ai-sdk/anthropic` cannot be loaded / если `@ai-sdk/anthropic` не удаётся загрузить
 */
export async function aiProviderClaude(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  let sdkModule: typeof import('@ai-sdk/anthropic')

  try {
    sdkModule = await import('@ai-sdk/anthropic')
  } catch (error) {
    return throwAiProviderImportError('@ai-sdk/anthropic', error)
  }

  const { createAnthropic } = sdkModule

  return createAnthropic(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
