import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../../functions/toAiUsage'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import {
  AI_COPILOT_CLI_DESCRIPTOR,
  type AiCopilotCliStreamEvent,
  type AiCopilotCliUsage
} from '../../../types/aiCopilotCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses NDJSON outputs emitted by GitHub Copilot CLI (`copilot -p ... --output-format json`) into Vercel AI SDK v4 structures.
 *
 * Парсит NDJSON вывод GitHub Copilot CLI (`copilot -p ... --output-format json`) в структуры Vercel AI SDK v4.
 */
export class AiCopilotCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the GitHub Copilot CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором GitHub Copilot CLI.
   */
  constructor() {
    super(AI_COPILOT_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `copilot --output-format json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `copilot --output-format json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined {
    return this.parseJsonEvent<AiCopilotCliStreamEvent>(rawLine)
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

    return this.parseEventAction(parsed)
  }

  /**
   * Parses raw `stdout` from `copilot -p ... --output-format json` (NDJSON event stream) into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` contains no recognized Copilot JSON events.
   *
   * Парсит сырой `stdout` от `copilot -p ... --output-format json` (поток событий NDJSON) в `LanguageModelV4GenerateResult`.
   * При отсутствии распознанных JSON-событий Copilot использует обычный текст как ответ.
   * @param stdoutText captured stdout text / собранный текст stdout
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  toGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult {
    const trimmedOutput = stdoutText.trim()

    if (trimmedOutput.length === 0) {
      return this.toTextGenerateResult('', displayModelId)
    }

    const lines = trimmedOutput.split('\n')
    const deltaChunks: string[] = []
    const fullMessages: string[] = []
    let hasCopilotEvents = false
    let sessionId: string | undefined
    let finishStatus: string | undefined
    let usage: AiCliUsage | undefined
    let errorMessage: string | undefined
    let errorDetails: unknown

    for (const line of lines) {
      const trimmedLine = line.trim()

      if (trimmedLine.length === 0) {
        continue
      }

      const event = this.parseStreamEvent(trimmedLine)

      if (!event) {
        continue
      }

      const action = this.parseEventAction(event)

      hasCopilotEvents = true

      if (action.type === 'metadata') {
        sessionId = action.id
      } else if (action.type === 'text-delta') {
        if (action.delta.length > 0) {
          deltaChunks.push(action.delta)
        }
      } else if (action.type === 'result') {
        if (action.finishStatus !== undefined && finishStatus !== 'error') {
          finishStatus = action.finishStatus
        }

        if (action.usage !== undefined) {
          usage = action.usage
        }

        if (isString(action.response) && action.response.length > 0) {
          fullMessages.push(action.response)
        }

        if (action.errorMessage) {
          errorMessage = action.errorMessage
          errorDetails = action.errorDetails
        }
      }
    }

    if (!hasCopilotEvents) {
      return this.toTextGenerateResult(trimmedOutput, displayModelId)
    }

    const responseText = deltaChunks.length > 0
      ? deltaChunks.join('')
      : fullMessages.join('\n\n')

    if (errorMessage && responseText.length === 0) {
      this.reportStatusError(errorMessage, errorDetails)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: sessionId,
      rawFinishReason: finishStatus,
      usage
    })
  }

  /**
   * Converts GitHub Copilot CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов GitHub Copilot CLI в формат usage Vercel AI SDK v4.
   * @param usage raw CLI usage metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage {
    const noCache = this.toFiniteNumber(usage?.inputTokens) ?? this.toFiniteNumber(usage?.input_tokens)
    const cacheRead = this.toFiniteNumber(usage?.cacheReadTokens)
    const cacheWrite = this.toFiniteNumber(usage?.cacheWriteTokens)
    const hasInputMetrics = noCache !== undefined || cacheRead !== undefined || cacheWrite !== undefined
    const inputTotal = hasInputMetrics
      ? (noCache ?? 0) + (cacheRead ?? 0) + (cacheWrite ?? 0)
      : undefined
    const outputTotal = this.toFiniteNumber(usage?.outputTokens) ?? this.toFiniteNumber(usage?.output_tokens)

    return toAiUsage({
      inputTotal,
      inputNoCache: noCache,
      inputCacheRead: cacheRead,
      inputCacheWrite: cacheWrite,
      outputTotal,
      outputText: outputTotal
    })
  }

  /**
   * Maps a parsed Copilot CLI NDJSON stream event into a normalized `AiCliStreamAction`.
   *
   * Преобразует распарсенное NDJSON-событие Copilot CLI в нормализованное действие `AiCliStreamAction`.
   * @param parsed parsed Copilot CLI event object / распарсенный объект события Copilot CLI
   * @returns normalized stream action / нормализованное потоковое действие
   */
  protected parseEventAction(parsed: AiCopilotCliStreamEvent): AiCliStreamAction {
    const data = isObjectNotArray(parsed.data) ? parsed.data : undefined

    if (parsed.type === 'session.start' && data && isString(data.sessionId) && data.sessionId.length > 0) {
      return {
        type: 'metadata',
        id: data.sessionId
      }
    }

    if (parsed.type === 'assistant.message_delta' && data && isString(data.deltaContent)) {
      return {
        type: 'text-delta',
        delta: data.deltaContent
      }
    }

    if (parsed.type === 'assistant.message' && data && isString(data.content) && data.content.length > 0) {
      return {
        type: 'result',
        response: data.content
      }
    }

    if (parsed.type === 'session.error') {
      const trimmedMessage = data && isString(data.message)
        ? data.message.trim()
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

    if (parsed.type === 'session.task_complete' || parsed.type === 'session.shutdown' || parsed.type === 'result') {
      const exitCode = parsed.type === 'result'
        ? this.toFiniteNumber(parsed.exitCode)
        : undefined

      if (exitCode !== undefined && exitCode !== 0) {
        return {
          type: 'result',
          finishStatus: 'error',
          errorMessage: `${this.descriptor.displayName} exited with code ${exitCode}`,
          errorDetails: parsed
        }
      }

      return {
        type: 'result',
        finishStatus: 'stop',
        usage: isObjectNotArray(parsed.usage)
          ? this.toUsage(parsed.usage)
          : undefined
      }
    }

    return { type: 'ignore' }
  }
}
