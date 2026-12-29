import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for OpenAI (ChatGPT) via `@ai-sdk/openai`.
 * Dynamically imports `@ai-sdk/openai` and initializes `createOpenAI` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера OpenAI (ChatGPT) через `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai` и инициализирует `createOpenAI` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenAI provider factory / фабрика провайдера OpenAI
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderOpenAi(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  let sdkModule: typeof import('@ai-sdk/openai')

  try {
    sdkModule = await import('@ai-sdk/openai')
  } catch (error) {
    return throwAiProviderImportError('@ai-sdk/openai', error)
  }

  const { createOpenAI } = sdkModule

  return createOpenAI(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
