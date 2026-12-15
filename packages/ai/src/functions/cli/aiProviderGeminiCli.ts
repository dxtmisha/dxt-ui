import { AiGeminiCLI } from '../../classes/cli/AiGeminiCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Google Gemini CLI (`gemini`).
 * Initializes `AiGeminiCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Google Gemini CLI (`gemini`).
 * Инициализирует `AiGeminiCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Google Gemini CLI provider factory / фабрика провайдера Google Gemini CLI
 */
export async function aiProviderGeminiCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiGeminiCLI(options?.options?.providerOptions).createFactory()
}
