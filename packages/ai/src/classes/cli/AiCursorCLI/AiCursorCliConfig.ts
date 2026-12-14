import { AI_CURSOR_CLI_DESCRIPTOR } from '../../../types/aiCursorCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for Cursor Agent CLI (`agent`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.cursorCli`
 * and adds `--stream-partial-output` in `stream-json` mode.
 *
 * Менеджер конфигурации запуска Cursor Agent CLI (`agent`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.cursorCli`
 * и добавляет `--stream-partial-output` в режиме `stream-json`.
 */
export class AiCursorCliConfig extends AiCliConfig {
  /**
   * Constructor initializes Cursor Agent CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Cursor Agent CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_CURSOR_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Returns output format flags for Cursor Agent CLI.
   * Appends `--stream-partial-output` for `stream-json` token streaming.
   *
   * Возвращает флаги формата вывода для Cursor Agent CLI.
   * Добавляет `--stream-partial-output` для потоковой передачи токенов в режиме `stream-json`.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @returns format-specific CLI flags / флаги формата CLI
   */
  protected override toFormatArgs(outputFormat: AiCliOutputFormat): string[] {
    if (outputFormat === 'stream-json') {
      return ['--output-format', 'stream-json', '--stream-partial-output']
    }

    return ['--output-format', outputFormat]
  }
}
