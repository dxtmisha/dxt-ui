import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiGeminiCliConfig } from './AiGeminiCLI/AiGeminiCliConfig'
import { AiGeminiCliParser } from './AiGeminiCLI/AiGeminiCliParser'

/**
 * Provider orchestrator integrating Google Gemini CLI (`gemini`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Gemini-specific configuration and JSON/NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции Google Gemini CLI (`gemini`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером JSON/NDJSON для Google Gemini CLI.
 */
export class AiGeminiCLI extends AiCli<AiGeminiCliConfig, AiGeminiCliParser> {
  /**
   * Constructor initializes Google Gemini CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Google Gemini CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiGeminiCliConfig(providerOptions))
  }

  /**
   * Creates the Google Gemini CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода Google Gemini CLI.
   * @returns Google Gemini CLI parser / парсер Google Gemini CLI
   */
  protected createParser(): AiGeminiCliParser {
    return new AiGeminiCliParser()
  }
}
