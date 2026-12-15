import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiCursorCliConfig } from './AiCursorCLI/AiCursorCliConfig'
import { AiCursorCliParser } from './AiCursorCLI/AiCursorCliParser'

/**
 * Provider orchestrator integrating Cursor Agent CLI (`agent`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Cursor-specific configuration and JSON/NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции Cursor Agent CLI (`agent`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером JSON/NDJSON для Cursor Agent CLI.
 */
export class AiCursorCLI extends AiCli<AiCursorCliConfig, AiCursorCliParser> {
  /**
   * Constructor initializes Cursor Agent CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Cursor Agent CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiCursorCliConfig(providerOptions))
  }

  /**
   * Creates the Cursor Agent CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода Cursor Agent CLI.
   * @returns Cursor Agent CLI parser / парсер Cursor Agent CLI
   */
  protected createParser(): AiCursorCliParser {
    return new AiCursorCliParser()
  }
}
