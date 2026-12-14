import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiCodexCliConfig } from './AiCodexCLI/AiCodexCliConfig'
import { AiCodexCliParser } from './AiCodexCLI/AiCodexCliParser'

/**
 * Provider orchestrator integrating OpenAI Codex CLI (`codex`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Codex-specific configuration and NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции OpenAI Codex CLI (`codex`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером NDJSON для OpenAI Codex CLI.
 */
export class AiCodexCLI extends AiCli<AiCodexCliConfig, AiCodexCliParser> {
  /**
   * Constructor initializes OpenAI Codex CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию OpenAI Codex CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiCodexCliConfig(providerOptions))
  }

  /**
   * Creates the OpenAI Codex CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода OpenAI Codex CLI.
   * @returns OpenAI Codex CLI parser / парсер OpenAI Codex CLI
   */
  protected createParser(): AiCodexCliParser {
    return new AiCodexCliParser()
  }
}
