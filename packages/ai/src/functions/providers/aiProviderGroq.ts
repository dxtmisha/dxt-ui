import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Groq API base URL / Базовый URL API Groq по умолчанию */
const GROQ_DEFAULT_BASE_URL = 'https://api.groq.com/openai/v1'

/**
 * Resolves the Groq API key from `GROQ_API_KEY` without falling back to `OPENAI_API_KEY`.
 *
 * Извлекает API-ключ Groq из `GROQ_API_KEY` без отката к `OPENAI_API_KEY`.
 * @returns Groq API key / API-ключ Groq
 */
function resolveGroqApiKey(): string {
  const apiKey = typeof process !== 'undefined' ? process.env?.GROQ_API_KEY?.trim() : undefined

  if (!apiKey) {
    throw new Error(
      'Groq API key is missing. Pass it using the "key" option or the GROQ_API_KEY environment variable.'
    )
  }

  return apiKey
}

/**
 * Lazy provider wrapper for Groq via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.groq.com/openai/v1`, `name` to `'groq'`, and resolving
 * `apiKey` from `GROQ_API_KEY` when omitted), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Groq через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.groq.com/openai/v1`, `name` — `'groq'`, а `apiKey` при отсутствии
 * извлекается из `GROQ_API_KEY`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Groq provider factory / фабрика провайдера Groq
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderGroq(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  let sdkModule: typeof import('@ai-sdk/openai')

  try {
    sdkModule = await import('@ai-sdk/openai')
  } catch (error) {
    return throwAiProviderImportError('@ai-sdk/openai', error)
  }

  const { createOpenAI } = sdkModule
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    name: 'groq',
    apiKey: settings.apiKey ?? resolveGroqApiKey,
    baseURL: settings.baseURL ?? GROQ_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
