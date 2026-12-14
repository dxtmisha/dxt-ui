import { ErrorCenter, isString } from '@dxtmisha/functional-basic'
import type {
  AiCliCallOptions,
  AiCliDescriptor,
  AiCliSpawnedProcess,
  AiCliStreamPart,
  AiCliStreamResult,
  AiCliStreamState
} from '../../../types/aiCliTypes'
import type { AiCliParser } from './AiCliParser'
import type { AiCliProcess } from './AiCliProcess'
import type { AiCliPrompt } from './AiCliPrompt'

/**
 * Executes streaming CLI (`--output-format stream-json`) requests
 * and converts NDJSON events into a Vercel AI SDK v4 `ReadableStream`.
 *
 * Выполняет потоковые запросы к CLI (`--output-format stream-json`)
 * и преобразует события NDJSON в `ReadableStream` формата Vercel AI SDK v4.
 */
export class AiCliStream {
  /**
   * Constructor binds stream execution to prompt serializer, process manager, parser, and CLI descriptor.
   *
   * Конструктор связывает потоковое выполнение с сериализатором prompt, менеджером процессов, парсером и дескриптором CLI.
   * @param prompt CLI prompt serializer / сериализатор prompt CLI
   * @param processManager CLI process lifecycle manager / менеджер жизненного цикла процесса CLI
   * @param parser CLI output parser / парсер вывода CLI
   * @param descriptor CLI provider metadata descriptor / дескриптор метаданных CLI-провайдера
   */
  constructor(
    protected readonly prompt: AiCliPrompt,
    protected readonly processManager: AiCliProcess,
    protected readonly parser: AiCliParser,
    protected readonly descriptor: AiCliDescriptor
  ) {
  }

  /**
   * Executes a streaming generation call via CLI `--output-format stream-json`.
   *
   * Выполняет потоковую генерацию через CLI `--output-format stream-json`.
   * @param resolvedModelId resolved CLI model identifier / итоговый идентификатор модели для CLI
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param callOptions Vercel AI SDK call options / опции вызова Vercel AI SDK
   * @returns stream result / результат потоковой генерации
   */
  async execute(
    resolvedModelId: string,
    displayModelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliStreamResult> {
    this.assertNotAborted(callOptions.abortSignal)
    await this.processManager.ensureSpawn()
    this.assertNotAborted(callOptions.abortSignal)

    const promptText = this.prompt.toText(callOptions.prompt)
    let streamState: AiCliStreamState | undefined

    const stream = new ReadableStream<AiCliStreamPart>({
      start: (controller) => {
        streamState = this.createStreamState(controller, displayModelId)
        this.startStream(streamState, resolvedModelId, promptText, callOptions.abortSignal)
      },
      cancel: () => {
        if (streamState) {
          this.cancelStream(streamState)
        }
      }
    })

    return { stream }
  }

  /**
   * Throws and reports an abort error if `abortSignal` is already aborted.
   *
   * Выбрасывает и регистрирует ошибку отмены, если `abortSignal` уже прерван.
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   */
  protected assertNotAborted(abortSignal?: AbortSignal): void {
    if (abortSignal?.aborted) {
      const message = `${this.descriptor.displayName} request was aborted`
      const error = abortSignal.reason ?? new Error(message)

      ErrorCenter.on({
        group: this.descriptor.providerId,
        code: 'aborted',
        message,
        details: error
      })

      throw error
    }
  }

  /**
   * Attaches `stdout`, `stderr`, `error`, and `close` listeners to the spawned child process.
   *
   * Подключает обработчики `stdout`, `stderr`, `error` и `close` к запущенному дочернему процессу.
   * @param state stream state / состояние потока
   * @param spawned spawned process handle / дескриптор запущенного процесса
   */
  protected attachProcessListeners(
    state: AiCliStreamState,
    spawned: AiCliSpawnedProcess
  ): void {
    const { childProcess } = spawned

    childProcess.stdout?.on('data', (chunk: Buffer | string) => {
      this.handleStdoutChunk(state, chunk)
    })

    childProcess.stderr?.on('data', (chunk: Buffer | string) => {
      if (state.closed) {
        return
      }

      state.stderrText += isString(chunk)
        ? chunk
        : (state.stderrDecoder ??= new TextDecoder('utf-8')).decode(chunk, { stream: true })
    })

    childProcess.on('error', (error: Error) => {
      if (state.closed) {
        return
      }

      ErrorCenter.on({
        group: this.descriptor.providerId,
        code: 'processError',
        message: error.message,
        details: error
      })
      this.failStream(state, error)
    })

    childProcess.on('close', (exitCode: number | null) => {
      this.handleProcessClose(state, exitCode)
    })
  }

  /**
   * Cancels the stream by cleaning up listeners and terminating the active child process.
   *
   * Отменяет поток, очищая обработчики и завершая активный дочерний процесс.
   * @param state stream state / состояние потока
   */
  protected cancelStream(state: AiCliStreamState): void {
    state.closed = true
    state.activeCleanup?.()

    if (state.activeProcess) {
      this.processManager.terminate(state.activeProcess)
    }
  }

  /**
   * Creates an initial mutable state object for a streaming execution.
   *
   * Создаёт начальный объект состояния для потокового выполнения.
   * @param controller readable stream controller / контроллер потока чтения
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns initialized stream state / инициализированное состояние потока
   */
  protected createStreamState(
    controller: ReadableStreamDefaultController<AiCliStreamPart>,
    displayModelId: string
  ): AiCliStreamState {
    return {
      controller,
      displayModelId,
      textBlockId: 'text-0',
      lineBuffer: '',
      stderrText: '',
      textStarted: false,
      hasEmittedText: false,
      closed: false,
      stdoutDecoder: new TextDecoder('utf-8'),
      stderrDecoder: new TextDecoder('utf-8')
    }
  }

  /**
   * Emits a text delta chunk, sending `text-start` before the first chunk.
   *
   * Отправляет текстовый фрагмент, предваряя первый фрагмент событием `text-start`.
   * @param state stream state / состояние потока
   * @param delta text chunk / фрагмент текста
   */
  protected emitTextDelta(
    state: AiCliStreamState,
    delta: string
  ): void {
    if (delta.length === 0 || state.closed) {
      return
    }

    if (!state.textStarted) {
      state.textStarted = true
      state.controller.enqueue({ type: 'text-start', id: state.textBlockId })
    }

    state.hasEmittedText = true
    state.controller.enqueue({
      type: 'text-delta',
      id: state.textBlockId,
      delta
    })
  }

  /**
   * Closes the stream with an error and cleans up active process resources.
   *
   * Завершает поток с ошибкой и очищает ресурсы активного процесса.
   * @param state stream state / состояние потока
   * @param error failure reason / причина ошибки
   */
  protected failStream(
    state: AiCliStreamState,
    error: unknown
  ): void {
    if (state.closed) {
      return
    }

    state.closed = true
    state.activeCleanup?.()

    if (state.activeProcess) {
      this.processManager.terminate(state.activeProcess)
    }

    state.controller.error(error instanceof Error ? error : new Error(String(error)))
  }

  /**
   * Finalizes the stream when the child process exits, flushing buffered lines and emitting `finish`.
   *
   * Завершает поток при закрытии дочернего процесса, сбрасывая остаток буфера и отправляя `finish`.
   * @param state stream state / состояние потока
   * @param exitCode process exit code / код завершения процесса
   */
  protected handleProcessClose(
    state: AiCliStreamState,
    exitCode: number | null
  ): void {
    if (state.closed) {
      return
    }

    if (state.stdoutDecoder) {
      state.lineBuffer += state.stdoutDecoder.decode()
    }
    if (state.stderrDecoder) {
      state.stderrText += state.stderrDecoder.decode()
    }

    if (state.lineBuffer.trim().length > 0) {
      const remainingLines = state.lineBuffer.split('\n')
      state.lineBuffer = ''

      for (const line of remainingLines) {
        this.processLine(state, line)
      }
    }

    if (state.closed) {
      return
    }

    if (exitCode !== 0) {
      this.failStream(state, this.processManager.createExitError(exitCode, state.stderrText, ''))
      return
    }

    state.closed = true
    state.activeCleanup?.()

    if (state.textStarted) {
      state.controller.enqueue({ type: 'text-end', id: state.textBlockId })
    }

    state.controller.enqueue({
      type: 'finish',
      finishReason: { unified: 'stop', raw: state.finishStatus },
      usage: state.usage ?? this.parser.toEmptyUsage()
    })
    state.controller.close()
  }

  /**
   * Buffers incoming `stdout` chunks and processes complete NDJSON lines.
   *
   * Буферизует входящие фрагменты `stdout` и обрабатывает полные строки NDJSON.
   * @param state stream state / состояние потока
   * @param chunk raw stdout chunk / сырой фрагмент stdout
   */
  protected handleStdoutChunk(
    state: AiCliStreamState,
    chunk: Buffer | string
  ): void {
    if (state.closed) {
      return
    }

    state.lineBuffer += isString(chunk)
      ? chunk
      : (state.stdoutDecoder ??= new TextDecoder('utf-8')).decode(chunk, { stream: true })

    const lines = state.lineBuffer.split('\n')
    state.lineBuffer = lines.pop() ?? ''

    for (const line of lines) {
      this.processLine(state, line)
    }
  }

  /**
   * Parses and dispatches a single NDJSON line or plain text fallback to the stream controller.
   *
   * Парсит и отправляет в контроллер потока одну строку NDJSON или обычный текст.
   * @param state stream state / состояние потока
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   */
  protected processLine(
    state: AiCliStreamState,
    rawLine: string
  ): void {
    const trimmedLine = rawLine.trim()

    if (trimmedLine.length === 0 || state.closed) {
      return
    }

    const action = this.parser.parseStreamLine(trimmedLine)

    if (!action) {
      this.emitTextDelta(state, trimmedLine)
      return
    }

    if (action.type === 'ignore') {
      return
    }

    if (action.type === 'metadata') {
      state.controller.enqueue({
        type: 'response-metadata',
        id: action.id,
        modelId: state.displayModelId,
        timestamp: new Date()
      })
      return
    }

    if (action.type === 'text-delta') {
      this.emitTextDelta(state, action.delta)
      return
    }

    if (action.type === 'result') {
      if (action.finishStatus !== undefined) {
        state.finishStatus = action.finishStatus
      }

      if (action.usage !== undefined) {
        state.usage = action.usage
      }

      if (!state.hasEmittedText && isString(action.response)) {
        this.emitTextDelta(state, action.response)
      }

      if (action.errorMessage && !state.hasEmittedText) {
        ErrorCenter.on({
          group: this.descriptor.providerId,
          code: 'status',
          message: action.errorMessage,
          details: action.errorDetails
        })

        this.failStream(state, new Error(action.errorMessage))
      }
    }
  }

  /**
   * Emits `stream-start`, spawns the CLI process, and attaches process listeners.
   *
   * Отправляет `stream-start`, запускает процесс CLI и подключает обработчики событий процесса.
   * @param state stream state / состояние потока
   * @param resolvedModelId resolved CLI model identifier / итоговый идентификатор модели для CLI
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   */
  protected startStream(
    state: AiCliStreamState,
    resolvedModelId: string,
    promptText: string,
    abortSignal?: AbortSignal
  ): void {
    state.controller.enqueue({ type: 'stream-start', warnings: [] })

    const spawned = this.processManager.spawn(
      'stream-json',
      resolvedModelId,
      promptText,
      abortSignal,
      error => this.failStream(state, error)
    )

    state.activeProcess = spawned.childProcess
    state.activeCleanup = spawned.cleanup

    if (state.closed) {
      spawned.cleanup()
      return
    }

    this.attachProcessListeners(state, spawned)
  }
}
