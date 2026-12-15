import { isArray } from '@dxtmisha/functional-basic'
import {
  AI_QWEN_CLI_DESCRIPTOR,
  type AiQwenCliResultPayload,
  type AiQwenCliStreamEvent,
  type AiQwenCliUsage
} from '../../../types/aiQwenCliTypes'
import { AiStreamJsonCliParser } from '../AiCli/AiStreamJsonCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Qwen Code CLI (`qwen`) into Vercel AI SDK v4 structures.
 *
 * Парсит JSON и NDJSON вывод Qwen Code CLI (`qwen`) в структуры Vercel AI SDK v4.
 */
export class AiQwenCliParser extends AiStreamJsonCliParser<
  AiQwenCliStreamEvent,
  AiQwenCliResultPayload,
  AiQwenCliUsage
> {
  /**
   * Constructor initializes parser with the Qwen Code CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Qwen Code CLI.
   */
  constructor() {
    super(AI_QWEN_CLI_DESCRIPTOR)
  }

  /**
   * Resolves a Qwen Code CLI result envelope from a parsed JSON object or array of event objects.
   *
   * Находит конверт результата Qwen Code CLI в распарсенном JSON-объекте или массиве объектов событий.
   * @param value parsed JSON value / распарсенное значение JSON
   * @returns result envelope or undefined / конверт результата или undefined
   */
  protected override resolveResultEnvelope(value: unknown): AiQwenCliResultPayload | undefined {
    if (this.isResultEnvelope(value)) {
      return value
    }

    if (isArray(value)) {
      for (let index = value.length - 1; index >= 0; index--) {
        const item = value[index]

        if (this.isResultEnvelope(item)) {
          return item
        }
      }
    }

    return undefined
  }
}
