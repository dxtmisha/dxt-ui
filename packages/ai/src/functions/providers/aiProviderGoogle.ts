import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Google AI (Gemini) via `@ai-sdk/google`.
 * Dynamically imports `@ai-sdk/google` and initializes `createGoogleGenerativeAI` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера Google AI (Gemini) через `@ai-sdk/google`.
 * Динамически импортирует `@ai-sdk/google` и инициализирует `createGoogleGenerativeAI` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Google AI provider factory / фабрика провайдера Google AI
 * @throws {ErrorCenterError} if `@ai-sdk/google` cannot be loaded / если `@ai-sdk/google` не удаётся загрузить
 */
export async function aiProviderGoogle(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  let sdkModule: typeof import('@ai-sdk/google')

  try {
    sdkModule = await import('@ai-sdk/google')
  } catch (error) {
    return throwAiProviderImportError('@ai-sdk/google', error)
  }

  const { createGoogleGenerativeAI } = sdkModule

  return createGoogleGenerativeAI(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
