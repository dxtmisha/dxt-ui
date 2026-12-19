import {
  AiProviders,
  aiProviderAntigravity,
  aiProviderClaude,
  aiProviderClaudeAgent,
  aiProviderClaudeCli,
  aiProviderDeepSeek,
  aiProviderGeminiCli,
  aiProviderGoogle,
  aiProviderOpenAi,
  aiProviderZai
} from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'
import { PropertiesConfig } from '@dxtmisha/config'

AiProviders.addList({
  'antigravity-cli': aiProviderAntigravity,
  'claude': aiProviderClaude,
  'claude-agent': aiProviderClaudeAgent,
  'claude-cli': aiProviderClaudeCli,
  'deepseek': aiProviderDeepSeek,
  'gemini': aiProviderGoogle,
  'gemini-cli': aiProviderGeminiCli,
  'openai': aiProviderOpenAi,
  'zai': aiProviderZai
})

/**
 * Composable to resolve and instantiate the configured AI client provider.
 * Verifies the configured provider type is registered in `AiProviders` and initializes `AiSingle` via `createAiByConfig()`.
 *
 * Композабл для определения и инициализации настроенного провайдера клиента AI.
 * Проверяет, что настроенный тип провайдера зарегистрирован в `AiProviders`, и инициализирует `AiSingle` через `createAiByConfig()`.
 * @returns initialized AI client instance or undefined if unrecognized / инициализированный экземпляр клиента AI или undefined, если тип не распознан
 */
export function useAi(): ReturnType<typeof createAiByConfig> | undefined {
  const type = PropertiesConfig.getAiType()

  if (!type || !AiProviders.has(type)) {
    return undefined
  }

  return createAiByConfig()
}
