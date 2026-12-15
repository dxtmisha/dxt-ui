import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Groq API base URL / Базовый URL API Groq по умолчанию */
const GROQ_DEFAULT_BASE_URL = 'https://api.groq.com/openai/v1'

/**
 * Lazy provider wrapper for Groq via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.groq.com/openai/v1`), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Groq через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.groq.com/openai/v1`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Groq provider factory / фабрика провайдера Groq
 */
export async function aiProviderGroq(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    baseURL: settings.baseURL ?? GROQ_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
