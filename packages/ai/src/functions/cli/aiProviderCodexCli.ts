import { AiCodexCLI } from '../../classes/cli/AiCodexCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for OpenAI Codex CLI (`codex`).
 * Initializes `AiCodexCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера OpenAI Codex CLI (`codex`).
 * Инициализирует `AiCodexCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenAI Codex CLI provider factory / фабрика провайдера OpenAI Codex CLI
 */
export async function aiProviderCodexCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiCodexCLI(options?.options?.providerOptions).createFactory()
}
