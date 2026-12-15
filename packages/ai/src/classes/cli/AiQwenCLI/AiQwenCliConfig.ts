import { AI_QWEN_CLI_DESCRIPTOR } from '../../../types/aiQwenCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for Qwen Code CLI (`qwen`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.qwenCli`
 * and adds `--include-partial-messages` in `stream-json` mode.
 *
 * Менеджер конфигурации запуска Qwen Code CLI (`qwen`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.qwenCli`
 * и добавляет `--include-partial-messages` в режиме `stream-json`.
 */
export class AiQwenCliConfig extends AiCliConfig {
  /**
   * Constructor initializes Qwen Code CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Qwen Code CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_QWEN_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Returns output format flags for Qwen Code CLI.
   * Appends `--include-partial-messages` for `stream-json` token streaming.
   *
   * Возвращает флаги формата вывода для Qwen Code CLI.
   * Добавляет `--include-partial-messages` для потоковой передачи токенов в режиме `stream-json`.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @returns format-specific CLI flags / флаги формата CLI
   */
  protected override toFormatArgs(outputFormat: AiCliOutputFormat): string[] {
    if (outputFormat === 'stream-json') {
      return ['--output-format', 'stream-json', '--include-partial-messages']
    }

    return ['--output-format', outputFormat]
  }
}
