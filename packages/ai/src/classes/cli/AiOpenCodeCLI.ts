import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiOpenCodeCliConfig } from './AiOpenCodeCLI/AiOpenCodeCliConfig'
import { AiOpenCodeCliParser } from './AiOpenCodeCLI/AiOpenCodeCliParser'

/**
 * Provider orchestrator integrating OpenCode CLI (`opencode`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with OpenCode-specific configuration and NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции OpenCode CLI (`opencode`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером NDJSON для OpenCode CLI.
 */
export class AiOpenCodeCLI extends AiCli<AiOpenCodeCliConfig, AiOpenCodeCliParser> {
  /**
   * Constructor initializes OpenCode CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию OpenCode CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiOpenCodeCliConfig(providerOptions))
  }

  /**
   * Creates the OpenCode CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода OpenCode CLI.
   * @returns OpenCode CLI parser / парсер OpenCode CLI
   */
  protected createParser(): AiOpenCodeCliParser {
    return new AiOpenCodeCliParser()
  }
}
