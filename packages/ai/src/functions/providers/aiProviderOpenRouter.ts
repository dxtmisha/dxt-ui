import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default OpenRouter API base URL / Базовый URL API OpenRouter по умолчанию */
const OPENROUTER_DEFAULT_BASE_URL = 'https://openrouter.ai/api/v1'

/**
 * Lazy provider wrapper for OpenRouter via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://openrouter.ai/api/v1`), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера OpenRouter через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://openrouter.ai/api/v1`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenRouter provider factory / фабрика провайдера OpenRouter
 */
export async function aiProviderOpenRouter(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    baseURL: settings.baseURL ?? OPENROUTER_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
