import { AiCopilotCLI } from '../../classes/cli/AiCopilotCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for GitHub Copilot CLI (`copilot`).
 * Initializes `AiCopilotCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера GitHub Copilot CLI (`copilot`).
 * Инициализирует `AiCopilotCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns GitHub Copilot CLI provider factory / фабрика провайдера GitHub Copilot CLI
 */
export async function aiProviderCopilotCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiCopilotCLI(options?.options?.providerOptions).createFactory()
}
