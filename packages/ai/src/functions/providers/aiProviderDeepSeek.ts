import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default DeepSeek API base URL / Базовый URL API DeepSeek по умолчанию */
const DEEPSEEK_DEFAULT_BASE_URL = 'https://api.deepseek.com'

/**
 * Lazy provider wrapper for DeepSeek via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.deepseek.com`), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера DeepSeek через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.deepseek.com`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns DeepSeek provider factory / фабрика провайдера DeepSeek
 */
export async function aiProviderDeepSeek(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    baseURL: settings.baseURL ?? DEEPSEEK_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
