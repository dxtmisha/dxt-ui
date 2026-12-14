import { AiCursorCLI } from '../../classes/cli/AiCursorCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Cursor Agent CLI (`agent`).
 * Initializes `AiCursorCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Cursor Agent CLI (`agent`).
 * Инициализирует `AiCursorCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Cursor Agent CLI provider factory / фабрика провайдера Cursor Agent CLI
 */
export async function aiProviderCursorCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiCursorCLI(options?.options?.providerOptions).createFactory()
}
