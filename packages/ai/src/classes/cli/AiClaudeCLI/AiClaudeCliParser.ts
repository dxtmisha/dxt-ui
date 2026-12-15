import {
  AI_CLAUDE_CLI_DESCRIPTOR,
  type AiClaudeCliResultPayload,
  type AiClaudeCliStreamEvent,
  type AiClaudeCliUsage
} from '../../../types/aiClaudeCliTypes'
import { AiStreamJsonCliParser } from '../AiCli/AiStreamJsonCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Claude Code CLI (`claude`) into Vercel AI SDK v4 structures.
 * Extends `AiStreamJsonCliParser` with `AI_CLAUDE_CLI_DESCRIPTOR` and Claude-specific payload typings.
 *
 * Парсит JSON и NDJSON вывод Claude Code CLI (`claude`) в структуры Vercel AI SDK v4.
 * Расширяет `AiStreamJsonCliParser` дескриптором `AI_CLAUDE_CLI_DESCRIPTOR` и типизированными структурами Claude.
 */
export class AiClaudeCliParser extends AiStreamJsonCliParser<
  AiClaudeCliStreamEvent,
  AiClaudeCliResultPayload,
  AiClaudeCliUsage
> {
  /**
   * Constructor initializes parser with the Claude Code CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Claude Code CLI.
   */
  constructor() {
    super(AI_CLAUDE_CLI_DESCRIPTOR)
  }
}
