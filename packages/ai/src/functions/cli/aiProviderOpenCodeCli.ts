import { AiOpenCodeCLI } from '../../classes/cli/AiOpenCodeCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for OpenCode CLI (`opencode`).
 * Initializes `AiOpenCodeCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера OpenCode CLI (`opencode`).
 * Инициализирует `AiOpenCodeCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns OpenCode CLI provider factory / фабрика провайдера OpenCode CLI
 */
export async function aiProviderOpenCodeCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiOpenCodeCLI(options?.options?.providerOptions).createFactory()
}
