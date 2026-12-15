import { AI_GEMINI_CLI_DESCRIPTOR } from '../../../types/aiGeminiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for Google Gemini CLI (`gemini`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.geminiCli`.
 *
 * Менеджер конфигурации запуска Google Gemini CLI (`gemini`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.geminiCli`.
 */
export class AiGeminiCliConfig extends AiCliConfig {
  /**
   * Constructor initializes Gemini CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Gemini CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_GEMINI_CLI_DESCRIPTOR, providerOptions)
  }
}
