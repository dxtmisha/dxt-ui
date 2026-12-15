import { AI_CODEX_CLI_DESCRIPTOR } from '../../../types/aiCodexCliTypes'
import type { AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'
import { AiCliConfig } from '../AiCli/AiCliConfig'

/**
 * Configuration manager for OpenAI Codex CLI (`codex`) execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.codexCli`
 * and builds `codex exec --json` argument vectors.
 *
 * Менеджер конфигурации запуска OpenAI Codex CLI (`codex`).
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions.codexCli`
 * и формирует массив аргументов `codex exec --json`.
 */
export class AiCodexCliConfig extends AiCliConfig {
  /**
   * Constructor initializes OpenAI Codex CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию OpenAI Codex CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(AI_CODEX_CLI_DESCRIPTOR, providerOptions)
  }

  /**
   * Builds the CLI argument vector for invoking OpenAI Codex CLI (`codex exec --json`).
   *
   * Формирует массив аргументов CLI для вызова OpenAI Codex CLI (`codex exec --json`).
   * @param _outputFormat CLI output format (`json` or `stream-json`; Codex uses `--json` for both) / формат вывода CLI (`json` или `stream-json`; Codex использует `--json` для обоих)
   * @param modelId target model identifier / идентификатор целевой модели
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @returns argument vector / массив аргументов
   */
  override toArgs(
    _outputFormat: AiCliOutputFormat,
    modelId: string,
    promptText: string
  ): string[] {
    const argumentsList: string[] = ['exec', '--json']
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
