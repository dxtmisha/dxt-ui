import { toAiProviderSettings } from '../toAiProviderSettings'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/** Default Qwen (Alibaba Cloud DashScope) OpenAI-compatible API base URL / Базовый URL OpenAI-совместимого API Qwen (DashScope) по умолчанию */
const QWEN_DEFAULT_BASE_URL = 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'

/**
 * Lazy provider wrapper for Qwen (Alibaba Cloud DashScope) via `@ai-sdk/openai` Chat Completions API.
 * Dynamically imports `@ai-sdk/openai`, initializes `createOpenAI` with `AiConfigOptions`
 * (defaulting `baseURL` to `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`), and returns a `LanguageModel` factory via `.chat(modelId)`.
 *
 * Ленивая функция-обёртка провайдера Qwen (Alibaba Cloud DashScope) через Chat Completions API из `@ai-sdk/openai`.
 * Динамически импортирует `@ai-sdk/openai`, инициализирует `createOpenAI` с параметрами `AiConfigOptions`
 * (по умолчанию `baseURL` равен `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`) и возвращает фабрику `LanguageModel` через `.chat(modelId)`.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Qwen provider factory / фабрика провайдера Qwen
 */
export async function aiProviderQwen(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  const { createOpenAI } = await import('@ai-sdk/openai')
  const settings = toAiProviderSettings(options)
  const provider = createOpenAI({
    ...settings,
    baseURL: settings.baseURL ?? QWEN_DEFAULT_BASE_URL
  })

  return (modelId: string) => provider.chat(modelId)
}
