import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Z.ai (GLM) OpenAI-compatible API base URL / Базовый URL OpenAI-совместимого API Z.ai (GLM) по умолчанию */
const ZAI_DEFAULT_BASE_URL = 'https://api.z.ai/api/paas/v4'

/**
 * Lazy provider wrapper for Z.ai (GLM) via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://api.z.ai/api/paas/v4`), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Z.ai (GLM) через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://api.z.ai/api/paas/v4`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Z.ai provider factory / фабрика провайдера Z.ai
 */
export async function aiProviderZai(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    baseURL: settings.baseURL ?? ZAI_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
