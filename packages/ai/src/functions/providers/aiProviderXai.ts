import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for xAI (Grok) via `@ai-sdk/xai`.
 * Dynamically imports `@ai-sdk/xai` and initializes `createXai` using `AiConfigOptions`.
 *
 * Ленивая функция-обёртка провайдера xAI (Grok) через `@ai-sdk/xai`.
 * Динамически импортирует `@ai-sdk/xai` и инициализирует `createXai` с параметрами `AiConfigOptions`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns xAI provider factory / фабрика провайдера xAI
 * @throws {ErrorCenterError} if `@ai-sdk/xai` cannot be loaded / если `@ai-sdk/xai` не удаётся загрузить
 */
export async function aiProviderXai(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  let sdkModule: typeof import('@ai-sdk/xai')

  try {
    sdkModule = await import('@ai-sdk/xai')
  } catch (error) {
    return throwAiProviderImportError('@ai-sdk/xai', error)
  }

  const { createXai } = sdkModule

  return createXai(toAiProviderSettings(options)) as unknown as AiProviderFactory
}
