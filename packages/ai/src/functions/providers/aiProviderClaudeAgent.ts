import { AiClaudeAgent } from '../../classes/AiClaudeAgent'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Claude Agent SDK (`@anthropic-ai/claude-agent-sdk`).
 * Initializes `AiClaudeAgent` with `AiConfigOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Claude Agent SDK (`@anthropic-ai/claude-agent-sdk`).
 * Инициализирует `AiClaudeAgent` с `AiConfigOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Claude Agent SDK provider factory / фабрика провайдера Claude Agent SDK
 */
export async function aiProviderClaudeAgent(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiClaudeAgent(options).createFactory()
}
