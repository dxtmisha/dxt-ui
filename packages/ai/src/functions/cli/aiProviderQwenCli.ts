import { AiQwenCLI } from '../../classes/cli/AiQwenCLI'
import type { AiConfigOptions, AiProviderFactory } from '../../types/aiTypes'

/**
 * Lazy provider wrapper for Qwen Code CLI (`qwen`).
 * Initializes `AiQwenCLI` with `options.options.providerOptions` and returns its Vercel AI SDK v4 provider factory.
 *
 * Ленивая функция-обёртка провайдера Qwen Code CLI (`qwen`).
 * Инициализирует `AiQwenCLI` с `options.options.providerOptions` и возвращает фабрику провайдера Vercel AI SDK v4.
 * @param options client configuration options / параметры конфигурации клиента
 * @returns Qwen Code CLI provider factory / фабрика провайдера Qwen Code CLI
 */
export async function aiProviderQwenCli(
  options?: AiConfigOptions
): Promise<AiProviderFactory> {
  return new AiQwenCLI(options?.options?.providerOptions).createFactory()
}
