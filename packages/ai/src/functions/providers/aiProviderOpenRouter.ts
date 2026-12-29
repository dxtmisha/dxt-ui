import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default OpenRouter API base URL / Базовый URL API OpenRouter по умолчанию */
const OPENROUTER_DEFAULT_BASE_URL = 'https://openrouter.ai/api/v1'

/** Provider identifier passed to `createOpenAI` for OpenRouter / Идентификатор провайдера, передаваемый в `createOpenAI` для OpenRouter */
const OPENROUTER_PROVIDER_NAME = 'openrouter'

/**
 * Resolves the OpenRouter API key from `process.env.OPENROUTER_API_KEY` without falling back to `OPENAI_API_KEY`.
 * Safe in SSR and non-Node runtimes where `process` is unavailable.
 *
 * Получает API-ключ OpenRouter из `process.env.OPENROUTER_API_KEY` без отката к `OPENAI_API_KEY`.
 * Безопасно для SSR и окружений без Node.js, где объект `process` недоступен.
 * @returns trimmed OpenRouter API key / очищенный от пробелов API-ключ OpenRouter
 */
function resolveOpenRouterApiKey(): string {
  const apiKey = typeof process !== 'undefined'
    ? process.env?.OPENROUTER_API_KEY?.trim()
    : undefined

  if (!apiKey) {
    throw new Error(
      'OpenRouter API key is missing. Pass `key` in options or set the `OPENROUTER_API_KEY` environment variable.'
    )
  }

  return apiKey
}

/**
 * Lazy provider wrapper for OpenRouter via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `name: 'openrouter'`,
 * `baseURL` defaulting to `https://openrouter.ai/api/v1`, and an isolated `OPENROUTER_API_KEY`
 * resolver (never falling back to `OPENAI_API_KEY`), returning a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера OpenRouter через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с `name: 'openrouter'`,
 * `baseURL` по умолчанию `https://openrouter.ai/api/v1` и изолированным резолвером `OPENROUTER_API_KEY`
 * (без отката к `OPENAI_API_KEY`), возвращая фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenRouter provider factory / фабрика провайдера OpenRouter
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderOpenRouter(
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
    name: OPENROUTER_PROVIDER_NAME,
    apiKey: settings.apiKey ?? resolveOpenRouterApiKey,
    baseURL: settings.baseURL ?? OPENROUTER_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
