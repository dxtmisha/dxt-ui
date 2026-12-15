import { AiAntigravityCLI } from '../../classes/cli/AiAntigravityCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Google Antigravity CLI (`agy`).
 * Initializes `AiAntigravityCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Google Antigravity CLI (`agy`).
 * Инициализирует `AiAntigravityCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Antigravity CLI provider factory / фабрика провайдера Antigravity CLI
 */
export async function aiProviderAntigravity(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiAntigravityCLI(options?.options?.providerOptions).createFactory()
}
