import { AI_OPENCODE_CLI_DESCRIPTOR } from '../../../types/aiOpenCodeCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for OpenCode CLI (`opencode`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.openCodeCli`
 * and builds `opencode run --format json` argument vectors.
 *
 * Менеджер конфигурации запуска OpenCode CLI (`opencode`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.openCodeCli`
 * и формирует массив аргументов `opencode run --format json`.
 */
export class AiOpenCodeCliConfig extends AiCliConfig {
  /**
   * Constructor initializes OpenCode CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию OpenCode CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_OPENCODE_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Builds the CLI argument vector for invoking OpenCode CLI (`opencode run --format json`).
   *
   * Формирует массив аргументов CLI для вызова OpenCode CLI (`opencode run --format json`).
   * @param _outputFormat CLI output format (`json` or `stream-json`; OpenCode uses `--format json` for both) / формат вывода CLI (`json` или `stream-json`; OpenCode использует `--format json` для обоих)
   * @param modelId target model identifier (`provider/model`) / идентификатор целевой модели (`provider/model`)
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @returns argument vector / массив аргументов
   */
  override toArgs(
    _outputFormat: AiCliOutputFormat,
    modelId: string,
    promptText: string
  ): string[] {
    const argumentsList: string[] = ['run', '--format', 'json']
    const trimmedModelId = modelId.trim()

    if (trimmedModelId.length > 0) {
      argumentsList.push('--model', trimmedModelId)
    }

    if (this.args && this.args.length > 0) {
      argumentsList.push(...this.args)
    }

    if (!this.args?.includes('--')) {
      argumentsList.push('--')
    }

    argumentsList.push(promptText)

    return argumentsList
  }
}
