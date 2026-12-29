import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default DeepSeek API base URL / Базовый URL API DeepSeek по умолчанию */
const DEEPSEEK_DEFAULT_BASE_URL = 'https://api.deepseek.com'

/**
 * Resolves the DeepSeek API key from `DEEPSEEK_API_KEY` without falling back to `OPENAI_API_KEY`.
 *
 * Извлекает API-ключ DeepSeek из `DEEPSEEK_API_KEY` без отката к `OPENAI_API_KEY`.
 * @returns DeepSeek API key / API-ключ DeepSeek
 */
function resolveDeepSeekApiKey(): string {
  const apiKey = typeof process !== 'undefined' ? process.env?.DEEPSEEK_API_KEY?.trim() : undefined

  if (!apiKey) {
    throw new Error(
      'DeepSeek API key is missing. Pass it using the "key" option or the DEEPSEEK_API_KEY environment variable.'
    )
  }

  return apiKey
}

/**
 * Lazy provider wrapper for DeepSeek via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.deepseek.com`, `name` to `'deepseek'`, and resolving
 * `apiKey` from `DEEPSEEK_API_KEY` when omitted), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера DeepSeek через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.deepseek.com`, `name` — `'deepseek'`, а `apiKey` при отсутствии
 * извлекается из `DEEPSEEK_API_KEY`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns DeepSeek provider factory / фабрика провайдера DeepSeek
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderDeepSeek(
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
    name: 'deepseek',
    apiKey: settings.apiKey ?? resolveDeepSeekApiKey,
    baseURL: settings.baseURL ?? DEEPSEEK_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
