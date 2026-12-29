import { toAiProviderSettings } from '../toAiProviderSettings'
import { throwAiProviderImportError } from '../throwAiProviderImportError'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Qwen (Alibaba Cloud DashScope) OpenAI-compatible API base URL / Базовый URL OpenAI-совместимого API Qwen (DashScope) по умолчанию */
const QWEN_DEFAULT_BASE_URL = 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'

/** Provider identifier passed to `createOpenAI` for Qwen / Идентификатор провайдера, передаваемый в `createOpenAI` для Qwen */
const QWEN_PROVIDER_NAME = 'qwen'

/**
 * Resolves the Qwen (DashScope) API key from `DASHSCOPE_API_KEY` or `QWEN_API_KEY` without falling back to `OPENAI_API_KEY`.
 * Safe in SSR and non-Node runtimes where `process` is unavailable.
 *
 * Извлекает API-ключ Qwen (DashScope) из `DASHSCOPE_API_KEY` или `QWEN_API_KEY` без отката к `OPENAI_API_KEY`.
 * Безопасно для SSR и окружений без Node.js, где объект `process` недоступен.
 * @returns trimmed Qwen (DashScope) API key / очищенный от пробелов API-ключ Qwen (DashScope)
 */
function resolveQwenApiKey(): string {
  const apiKey = typeof process !== 'undefined'
    ? process.env?.DASHSCOPE_API_KEY?.trim() || process.env?.QWEN_API_KEY?.trim()
    : undefined

  if (!apiKey) {
    throw new Error(
      'Qwen (DashScope) API key is missing. Pass it using the "key" option or the DASHSCOPE_API_KEY / QWEN_API_KEY environment variable.'
    )
  }

  return apiKey
}

/**
 * Lazy provider wrapper for Qwen (Alibaba Cloud DashScope) via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `name: 'qwen'`,
 * `baseURL` defaulting to `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`, and an isolated
 * `DASHSCOPE_API_KEY` / `QWEN_API_KEY` resolver (never falling back to `OPENAI_API_KEY`),
 * returning a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Qwen (Alibaba Cloud DashScope) через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с `name: 'qwen'`,
 * `baseURL` по умолчанию `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` и изолированным резолвером
 * `DASHSCOPE_API_KEY` / `QWEN_API_KEY` (без отката к `OPENAI_API_KEY`), возвращая фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Qwen provider factory / фабрика провайдера Qwen
 * @throws {ErrorCenterError} if `@ai-sdk/openai` cannot be loaded / если `@ai-sdk/openai` не удаётся загрузить
 */
export async function aiProviderQwen(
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
    name: QWEN_PROVIDER_NAME,
    apiKey: settings.apiKey ?? resolveQwenApiKey,
    baseURL: settings.baseURL ?? QWEN_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
