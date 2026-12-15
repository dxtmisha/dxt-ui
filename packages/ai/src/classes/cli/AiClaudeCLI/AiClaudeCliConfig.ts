import { AI_CLAUDE_CLI_DESCRIPTOR } from '../../../types/aiClaudeCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for Claude Code CLI (`claude`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.claudeCli`
 * and adds `--verbose --include-partial-messages` in `stream-json` mode.
 *
 * Менеджер конфигурации запуска Claude Code CLI (`claude`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.claudeCli`
 * и добавляет `--verbose --include-partial-messages` в режиме `stream-json`.
 */
export class AiClaudeCliConfig extends AiCliConfig {
  /**
   * Constructor initializes Claude Code CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Claude Code CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_CLAUDE_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Returns output format flags for Claude Code CLI.
   * Appends `--verbose` and `--include-partial-messages` for `stream-json` token streaming.
   *
   * Возвращает флаги формата вывода для Claude Code CLI.
   * Добавляет `--verbose` и `--include-partial-messages` для потоковой передачи токенов в режиме `stream-json`.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @returns format-specific CLI flags / флаги формата CLI
   */
  protected override toFormatArgs(outputFormat: AiCliOutputFormat): string[] {
    if (outputFormat === 'stream-json') {
      return ['--output-format', 'stream-json', '--verbose', '--include-partial-messages']
    }

    return ['--output-format', outputFormat]
  }
}
