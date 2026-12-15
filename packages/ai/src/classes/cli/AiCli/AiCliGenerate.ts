import { ErrorCenter, isString } from '@dxtmisha/functional-basic'
import type {
  AiCliCallOptions,
  AiCliDescriptor,
  AiCliGenerateResult,
  AiCliGenerateState,
  AiCliSpawnedProcess
} from '../../../types/aiCliTypes'
import type { AiCliParser } from './AiCliParser'
import type { AiCliProcess } from './AiCliProcess'
import type { AiCliPrompt } from './AiCliPrompt'

/**
 * Executes non-streaming CLI (`--output-format json`) generation requests.
 *
 * Выполняет непотоковые запросы генерации через CLI (`--output-format json`).
 */
export class AiCliGenerate {
  /**
   * Constructor binds generation execution to prompt serializer, process manager, parser, and CLI descriptor.
   *
   * Конструктор связывает выполнение генерации с сериализатором prompt, менеджером процессов, парсером и дескриптором CLI.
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
   * Executes a non-streaming generation call via CLI `--output-format json`.
   *
   * Выполняет непотоковую генерацию через CLI `--output-format json`.
   * @param resolvedModelId resolved CLI model identifier / итоговый идентификатор модели для CLI
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param callOptions Vercel AI SDK call options / опции вызова Vercel AI SDK
   * @returns generation result / результат генерации
   */
  async execute(
    resolvedModelId: string,
    displayModelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliGenerateResult> {
    this.assertNotAborted(callOptions.abortSignal)
    await this.processManager.ensureSpawn()
    this.assertNotAborted(callOptions.abortSignal)

    const promptText = this.prompt.toText(callOptions.prompt)

    return new Promise<AiCliGenerateResult>((resolve, reject) => {
      const state = this.createGenerateState(displayModelId, resolve, reject)
      this.startProcess(state, resolvedModelId, promptText, callOptions.abortSignal)
    })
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
   * @param state generate state / состояние генерации
   * @param spawned spawned process handle / дескриптор запущенного процесса
   */
  protected attachProcessListeners(
    state: AiCliGenerateState,
    spawned: AiCliSpawnedProcess
  ): void {
    const { childProcess } = spawned

    childProcess.stdout?.on('data', (chunk: Buffer | string) => {
      if (state.settled) {
        return
      }

      state.stdoutText += isString(chunk)
        ? chunk
        : (state.stdoutDecoder ??= new TextDecoder('utf-8')).decode(chunk, { stream: true })
    })

    childProcess.stderr?.on('data', (chunk: Buffer | string) => {
      if (state.settled) {
        return
      }

      state.stderrText += isString(chunk)
        ? chunk
        : (state.stderrDecoder ??= new TextDecoder('utf-8')).decode(chunk, { stream: true })
    })

    childProcess.on('error', (error: Error) => {
      if (state.settled) {
        return
      }

      ErrorCenter.on({
        group: this.descriptor.providerId,
        code: 'processError',
        message: error.message,
        details: error
      })
      this.failGenerate(state, error)
    })

    childProcess.on('close', (exitCode: number | null) => {
      this.handleProcessClose(state, exitCode)
    })
  }

  /**
   * Creates an initial mutable state object for a non-streaming generation call.
   *
   * Создаёт начальный объект состояния для непотокового вызова генерации.
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param resolve promise resolve callback / колбэк успешного завершения промиса
   * @param reject promise reject callback / колбэк отклонения промиса
   * @returns initialized generate state / инициализированное состояние генерации
   */
  protected createGenerateState(
    displayModelId: string,
    resolve: (value: AiCliGenerateResult) => void,
    reject: (reason: Error) => void
  ): AiCliGenerateState {
    return {
      displayModelId,
      stdoutText: '',
      stderrText: '',
      settled: false,
      resolve,
      reject,
      stdoutDecoder: new TextDecoder('utf-8'),
      stderrDecoder: new TextDecoder('utf-8')
    }
  }

  /**
   * Rejects the generation promise and cleans up active process resources.
   *
   * Отклоняет промис генерации и очищает ресурсы активного процесса.
   * @param state generate state / состояние генерации
   * @param error failure reason / причина ошибки
   */
  protected failGenerate(
    state: AiCliGenerateState,
    error: unknown
  ): void {
    if (state.settled) {
      return
    }

    state.settled = true
    state.cleanup?.()
    state.reject(error instanceof Error ? error : new Error(String(error)))
  }

  /**
   * Finalizes the generation promise when the child process closes.
   *
   * Завершает промис генерации при закрытии дочернего процесса.
   * @param state generate state / состояние генерации
   * @param exitCode process exit code / код завершения процесса
   */
  protected handleProcessClose(
    state: AiCliGenerateState,
    exitCode: number | null
  ): void {
    if (state.settled) {
      return
    }

    state.settled = true
    state.cleanup?.()

    if (state.stdoutDecoder) {
      state.stdoutText += state.stdoutDecoder.decode()
    }
    if (state.stderrDecoder) {
      state.stderrText += state.stderrDecoder.decode()
    }

    if (exitCode !== 0) {
      state.reject(this.processManager.createExitError(exitCode, state.stderrText, state.stdoutText))
      return
    }

    try {
      state.resolve(this.parser.toGenerateResult(state.stdoutText, state.displayModelId))
    } catch (error) {
      state.reject(error instanceof Error ? error : new Error(String(error)))
    }
  }

  /**
   * Spawns the CLI process and attaches `stdout`, `stderr`, `error`, and `close` handlers.
   *
   * Запускает процесс CLI и подключает обработчики `stdout`, `stderr`, `error` и `close`.
   * @param state generate state / состояние генерации
   * @param resolvedModelId resolved CLI model identifier / итоговый идентификатор модели для CLI
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   */
  protected startProcess(
    state: AiCliGenerateState,
    resolvedModelId: string,
    promptText: string,
    abortSignal?: AbortSignal
  ): void {
    const spawned = this.processManager.spawn(
      'json',
      resolvedModelId,
      promptText,
      abortSignal,
      error => this.failGenerate(state, error)
    )

    state.cleanup = spawned.cleanup

    if (state.settled) {
      spawned.cleanup()
      return
    }

    this.attachProcessListeners(state, spawned)
  }
}
