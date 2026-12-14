import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../types/aiAntigravityCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for Google Antigravity CLI (`agy`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.antigravity`.
 *
 * Менеджер конфигурации запуска Google Antigravity CLI (`agy`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.antigravity`.
 */
export class AiAntigravityCliConfig extends AiCliConfig {
  /**
   * Constructor initializes Antigravity CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Antigravity CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_ANTIGRAVITY_CLI_DESCRIPTOR, providerOptions)
  }
}
