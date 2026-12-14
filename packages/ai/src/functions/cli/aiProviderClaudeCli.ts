import { AiClaudeCLI } from '../../classes/cli/AiClaudeCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Claude Code CLI (`claude`).
 * Initializes `AiClaudeCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Claude Code CLI (`claude`).
 * Инициализирует `AiClaudeCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Claude Code CLI provider factory / фабрика провайдера Claude Code CLI
 */
export async function aiProviderClaudeCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiClaudeCLI(options?.options?.providerOptions).createFactory()
}
