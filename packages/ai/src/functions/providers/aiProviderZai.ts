import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Z.ai (GLM) OpenAI-compatible API base URL / Базовый URL OpenAI-совместимого API Z.ai (GLM) по умолчанию */
const ZAI_DEFAULT_BASE_URL = 'https://api.z.ai/api/paas/v4'

/**
 * Resolves the Z.ai API key from `ZAI_API_KEY` or `ZHIPU_API_KEY` without falling back to `OPENAI_API_KEY`.
 *
 * Извлекает API-ключ Z.ai из `ZAI_API_KEY` или `ZHIPU_API_KEY` без отката к `OPENAI_API_KEY`.
 * @returns Z.ai API key / API-ключ Z.ai
 */
function resolveZaiApiKey(): string {
  const apiKey = typeof process !== 'undefined'
    ? process.env?.ZAI_API_KEY?.trim() || process.env?.ZHIPU_API_KEY?.trim()
    : undefined

  if (!apiKey) {
    throw new Error(
      'Z.ai API key is missing. Pass it using the "key" option or the ZAI_API_KEY / ZHIPU_API_KEY environment variable.'
    )
  }

  return apiKey
}

/**
 * Lazy provider wrapper for Z.ai (GLM) via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.z.ai/api/paas/v4`, `name` to `'zai'`, and resolving
 * `apiKey` from `ZAI_API_KEY` or `ZHIPU_API_KEY` when omitted), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Z.ai (GLM) через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.z.ai/api/paas/v4`, `name` — `'zai'`, а `apiKey` при отсутствии
 * извлекается из `ZAI_API_KEY` или `ZHIPU_API_KEY`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Z.ai provider factory / фабрика провайдера Z.ai
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderZai(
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
    name: 'zai',
    apiKey: settings.apiKey ?? resolveZaiApiKey,
    baseURL: settings.baseURL ?? ZAI_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
