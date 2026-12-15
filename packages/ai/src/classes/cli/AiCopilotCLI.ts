import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiCopilotCliConfig } from './AiCopilotCLI/AiCopilotCliConfig'
import { AiCopilotCliParser } from './AiCopilotCLI/AiCopilotCliParser'

/**
 * Provider orchestrator integrating GitHub Copilot CLI (`copilot`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Copilot-specific configuration and NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции GitHub Copilot CLI (`copilot`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером NDJSON для GitHub Copilot CLI.
 */
export class AiCopilotCLI extends AiCli<AiCopilotCliConfig, AiCopilotCliParser> {
  /**
   * Constructor initializes GitHub Copilot CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию GitHub Copilot CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiCopilotCliConfig(providerOptions))
  }

  /**
   * Creates the GitHub Copilot CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода GitHub Copilot CLI.
   * @returns GitHub Copilot CLI parser / парсер GitHub Copilot CLI
   */
  protected createParser(): AiCopilotCliParser {
    return new AiCopilotCliParser()
  }
}
