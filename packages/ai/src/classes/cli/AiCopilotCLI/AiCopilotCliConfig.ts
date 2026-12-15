import { AI_COPILOT_CLI_DESCRIPTOR } from '../../../types/aiCopilotCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for GitHub Copilot CLI (`copilot`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.copilotCli`
 * and always passes `--output-format json` (JSONL event stream) for both generate and stream modes.
 *
 * Менеджер конфигурации запуска GitHub Copilot CLI (`copilot`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.copilotCli`
 * и всегда передаёт `--output-format json` (поток событий JSONL) для режимов генерации и потока.
 */
export class AiCopilotCliConfig extends AiCliConfig {
  /**
   * Constructor initializes GitHub Copilot CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию GitHub Copilot CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_COPILOT_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Returns output format flags for GitHub Copilot CLI (`--output-format json`).
   *
   * Возвращает флаги формата вывода для GitHub Copilot CLI (`--output-format json`).
   * @param _outputFormat CLI output format (`json` or `stream-json`; Copilot uses `json` JSONL for both) / формат вывода CLI (`json` или `stream-json`; Copilot использует `json` JSONL для обоих)
   * @returns format-specific CLI flags / флаги формата CLI
   */
  protected override toFormatArgs(_outputFormat: AiCliOutputFormat): string[] {
    return ['--output-format', 'json']
  }
}
