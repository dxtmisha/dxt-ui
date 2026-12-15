import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../../functions/toAiUsage'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import {
  AI_CODEX_CLI_DESCRIPTOR,
  type AiCodexCliStreamEvent,
  type AiCodexCliUsage
} from '../../../types/aiCodexCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses NDJSON outputs emitted by OpenAI Codex CLI (`codex exec --json`) into Vercel AI SDK v4 structures.
 *
 * Парсит NDJSON вывод OpenAI Codex CLI (`codex exec --json`) в структуры Vercel AI SDK v4.
 */
export class AiCodexCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the OpenAI Codex CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором OpenAI Codex CLI.
   */
  constructor() {
    super(AI_CODEX_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `codex exec --json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `codex exec --json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined {
    return this.parseJsonEvent<AiCodexCliStreamEvent>(rawLine)
  }

  /**
   * Parses a single NDJSON line into a normalized `AiCliStreamAction`.
   * Returns `undefined` for plain text fallback.
   *
   * Парсит одну строку NDJSON в нормализованное действие `AiCliStreamAction`.
   * Возвращает `undefined` для обычного текста.
   * @param rawLine trimmed NDJSON line / очищенная строка NDJSON
   * @returns normalized stream action or undefined for plain text / нормализованное потоковое действие или undefined для обычного текста
   */
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const parsed = this.parseStreamEvent(rawLine)

    if (!parsed) {
      return undefined
    }

    if (parsed.type === 'thread.started' && isString(parsed.thread_id) && parsed.thread_id.length > 0) {
      return {
        type: 'metadata',
        id: parsed.thread_id
      }
    }

    if (
      parsed.type === 'item.completed'
      && isObjectNotArray(parsed.item)
      && parsed.item.type === 'agent_message'
      && isString(parsed.item.text)
    ) {
      return {
        type: 'text-delta',
        delta: parsed.item.text
      }
    }

    if (parsed.type === 'turn.completed') {
      return {
        type: 'result',
        finishStatus: 'completed',
        usage: isObjectNotArray(parsed.usage)
          ? this.toUsage(parsed.usage)
          : undefined
      }
    }

    if (parsed.type === 'turn.failed') {
      const trimmedMessage = isObjectNotArray(parsed.error) && isString(parsed.error.message)
        ? parsed.error.message.trim()
        : ''
      const detail = trimmedMessage.length > 0
        ? `: ${trimmedMessage}`
        : ''

      return {
        type: 'result',
        finishStatus: 'failed',
        errorMessage: `${this.descriptor.displayName} turn failed${detail}`,
        errorDetails: parsed
      }
    }

    if (parsed.type === 'error') {
      const trimmedMessage = isString(parsed.message)
        ? parsed.message.trim()
        : ''
      const detail = trimmedMessage.length > 0
        ? `: ${trimmedMessage}`
        : ''

      return {
        type: 'result',
        finishStatus: 'error',
        errorMessage: `${this.descriptor.displayName} returned error${detail}`,
        errorDetails: parsed
      }
    }

    return { type: 'ignore' }
  }

  /**
   * Parses raw `stdout` from `codex exec --json` (NDJSON event stream) into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` contains no recognized Codex JSON events.
   *
   * Парсит сырой `stdout` от `codex exec --json` (поток событий NDJSON) в `LanguageModelV4GenerateResult`.
   * При отсутствии распознанных JSON-событий Codex использует обычный текст как ответ.
   * @param stdoutText captured stdout text / собранный текст stdout
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  toGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult {
    return this.toNdjsonGenerateResult(stdoutText, displayModelId)
  }

  /**
   * Converts OpenAI Codex CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов OpenAI Codex CLI в формат usage Vercel AI SDK v4.
   * @param usage raw CLI usage metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage {
    const inputTotal = this.toFiniteNumber(usage?.input_tokens)
    const cacheRead = this.toFiniteNumber(usage?.cached_input_tokens)
    const noCache = inputTotal !== undefined && cacheRead !== undefined
      ? Math.max(0, inputTotal - cacheRead)
      : undefined
    const outputTotal = this.toFiniteNumber(usage?.output_tokens)

    return toAiUsage({
      inputTotal,
      inputNoCache: noCache,
      inputCacheRead: cacheRead,
      outputTotal,
      outputText: outputTotal
    })
  }
}
