import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiQwenCliConfig } from './AiQwenCLI/AiQwenCliConfig'
import { AiQwenCliParser } from './AiQwenCLI/AiQwenCliParser'

/**
 * Provider orchestrator integrating Qwen Code CLI (`qwen`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Qwen-specific configuration and JSON/NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции Qwen Code CLI (`qwen`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером JSON/NDJSON для Qwen Code CLI.
 */
export class AiQwenCLI extends AiCli<AiQwenCliConfig, AiQwenCliParser> {
  /**
   * Constructor initializes Qwen Code CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Qwen Code CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiQwenCliConfig(providerOptions))
  }

  /**
   * Creates the Qwen Code CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода Qwen Code CLI.
   * @returns Qwen Code CLI parser / парсер Qwen Code CLI
   */
  protected createParser(): AiQwenCliParser {
    return new AiQwenCliParser()
  }
}
