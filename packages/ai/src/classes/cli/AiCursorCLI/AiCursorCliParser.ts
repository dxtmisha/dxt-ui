import { isArray, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type { AiCliStreamAction } from '../../../types/aiCliTypes'
import {
  AI_CURSOR_CLI_DESCRIPTOR,
  type AiCursorCliAssistantMessage,
  type AiCursorCliResultPayload,
  type AiCursorCliStreamEvent,
  type AiCursorCliUsage
} from '../../../types/aiCursorCliTypes'
import { AiStreamJsonCliParser } from '../AiCli/AiStreamJsonCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Cursor Agent CLI (`agent`) into Vercel AI SDK v4 structures.
 * Extends `AiStreamJsonCliParser` with `AI_CURSOR_CLI_DESCRIPTOR` and handles Cursor-specific `assistant` stream events.
 *
 * Парсит JSON и NDJSON вывод Cursor Agent CLI (`agent`) в структуры Vercel AI SDK v4.
 * Расширяет `AiStreamJsonCliParser` дескриптором `AI_CURSOR_CLI_DESCRIPTOR` и обрабатывает специфичные для Cursor события потока `assistant`.
 */
export class AiCursorCliParser extends AiStreamJsonCliParser<
  AiCursorCliStreamEvent,
  AiCursorCliResultPayload,
  AiCursorCliUsage
> {
  /**
   * Constructor initializes parser with the Cursor Agent CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Cursor Agent CLI.
   */
  constructor() {
    super(AI_CURSOR_CLI_DESCRIPTOR)
  }

  /**
   * Handles Cursor-specific `assistant` stream events containing message content blocks.
   *
   * Обрабатывает специфичные для Cursor события потока `assistant` с блоками содержимого сообщения.
   * @param event parsed Cursor stream event / распарсенное событие потока Cursor
   * @returns text-delta action or undefined / действие text-delta или undefined
   */
  protected override parseExtraStreamEvent(
    event: AiCursorCliStreamEvent
  ): AiCliStreamAction | undefined {
    if (event.type === 'assistant') {
      const assistantText = this.toAssistantText(event.message)

      if (assistantText.length > 0) {
        return {
          type: 'text-delta',
          delta: assistantText
        }
      }
    }

    return undefined
  }

  /**
   * Extracts concatenated text from a Cursor `assistant` message payload.
   *
   * Извлекает объединённый текст из полезной нагрузки сообщения `assistant` Cursor.
   * @param message optional assistant message object / опциональный объект сообщения ассистента
   * @returns extracted text string / извлечённая строка текста
   */
  protected toAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string {
    if (!isObjectNotArray(message)) {
      return ''
    }

    const { content } = message

    if (isString(content)) {
      return content
    }

    if (!isArray(content) || content.length === 0) {
      return ''
    }

    const parts: string[] = []

    for (const item of content) {
      if (
        isObjectNotArray(item)
        && item.type === 'text'
        && isString(item.text)
        && item.text.length > 0
      ) {
        parts.push(item.text)
      }
    }

    return parts.join('')
  }
}
