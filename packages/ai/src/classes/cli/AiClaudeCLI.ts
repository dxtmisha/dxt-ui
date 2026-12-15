import type { AiCallOptions } from '../../types/aiTypes'
import { AiCli } from './AiCli'
import { AiClaudeCliConfig } from './AiClaudeCLI/AiClaudeCliConfig'
import { AiClaudeCliParser } from './AiClaudeCLI/AiClaudeCliParser'

/**
 * Provider orchestrator integrating Claude Code CLI (`claude`) with the Vercel AI SDK v4 (`LanguageModel`).
 * Extends `AiCli` with Claude Code CLI configuration and JSON/NDJSON output parsing.
 *
 * Оркестратор провайдера для интеграции Claude Code CLI (`claude`) с Vercel AI SDK v4 (`LanguageModel`).
 * Расширяет `AiCli` конфигурацией и парсером JSON/NDJSON для Claude Code CLI.
 */
export class AiClaudeCLI extends AiCli<AiClaudeCliConfig, AiClaudeCliParser> {
  /**
   * Constructor initializes Claude Code CLI configuration from `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию Claude Code CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiClaudeCliConfig(providerOptions))
  }

  /**
   * Creates the Claude Code CLI output parser instance.
   *
   * Создаёт экземпляр парсера вывода Claude Code CLI.
   * @returns Claude Code CLI parser / парсер Claude Code CLI
   */
  protected createParser(): AiClaudeCliParser {
    return new AiClaudeCliParser()
  }
}
