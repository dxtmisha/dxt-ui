import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiAntigravityCliConfig } from './AiAntigravityCLI/AiAntigravityCliConfig'
import { AiAntigravityCliParser } from './AiAntigravityCLI/AiAntigravityCliParser'

/**
 * Provider orchestrator integrating Google Antigravity CLI (`agy`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Antigravity-specific configuration and JSON/NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции Google Antigravity CLI (`agy`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером JSON/NDJSON для Antigravity CLI.
 */
export class AiAntigravityCLI extends AiCli<AiAntigravityCliConfig, AiAntigravityCliParser> {
  /**
   * Constructor initializes Antigravity CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Antigravity CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiAntigravityCliConfig(providerOptions))
  }

  /**
   * Creates the Antigravity CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода Antigravity CLI.
   * @returns Antigravity CLI parser / парсер Antigravity CLI
   */
  protected createParser(): AiAntigravityCliParser {
    return new AiAntigravityCliParser()
  }
}
