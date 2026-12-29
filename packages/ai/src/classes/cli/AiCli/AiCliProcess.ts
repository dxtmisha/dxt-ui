import { ErrorCenter, isFunction, isNull } from '@dxtmisha/functional-basic'
import type { ChildProcess, spawn as nodeSpawn } from 'node:child_process'
import type {
  AiCliOutputFormat,
  AiCliSpawnedProcess
} from '../../../types/aiCliTypes'
import type { AiCliConfig } from './AiCliConfig'

/**
 * Manages spawning, cancellation, timeout handling, and termination of CLI child processes.
 *
 * Управляет запуском, отменой, таймаутами и завершением дочерних процессов CLI.
 */
export class AiCliProcess {
  /** Cached `spawn` function from `node:child_process` / Кэшированная функция `spawn` из `node:child_process` */
  protected spawnFunction?: typeof nodeSpawn

  /** In-flight `import('node:child_process')` promise deduplicating concurrent calls / Текущий промис загрузки `node:child_process` */
  protected spawnPromise?: Promise<typeof nodeSpawn>

  /**
   * Constructor binds the process manager to CLI configuration.
   *
   * Конструктор связывает менеджер процессов с конфигурацией CLI.
   * @param config CLI configuration instance / экземпляр конфигурации CLI
   */
  constructor(protected readonly config: AiCliConfig) {
  }

  /**
   * Throws and reports an abort error via `ErrorCenter` if `abortSignal` is already aborted.
   *
   * Выбрасывает и регистрирует ошибку отмены через `ErrorCenter`, если `abortSignal` уже прерван.
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   */
  assertNotAborted(abortSignal?: AbortSignal): void {
    if (abortSignal?.aborted) {
      const descriptor = this.config.getDescriptor()
      const message = `${descriptor.displayName} request was aborted`
      const error = abortSignal.reason ?? new Error(message)

      ErrorCenter.on({
        group: descriptor.providerId,
        code: 'aborted',
        message,
        details: error
      })

      throw error
    }
  }

  /**
   * Creates a descriptive error when a CLI process exits with a non-zero status.
   *
   * Создаёт информативную ошибку при завершении процесса CLI с ненулевым кодом.
   * @param exitCode process exit code / код завершения процесса
   * @param stderrText captured stderr output / собранный вывод stderr
   * @param stdoutText captured stdout output / собранный вывод stdout
   * @returns error instance / экземпляр ошибки
   */
  createExitError(
    exitCode?: number | null,
    stderrText: string = '',
    stdoutText: string = ''
  ): Error {
    const descriptor = this.config.getDescriptor()
    const details = stderrText.trim() || stdoutText.trim()
    const suffix = details.length > 0 ? `: ${details}` : ''
    const message = `${descriptor.displayName} exited with code ${exitCode ?? 'unknown'}${suffix}`

    ErrorCenter.on({
      group: descriptor.providerId,
      code: 'exit',
      message,
      details: { exitCode, stderrText, stdoutText }
    })

    return new Error(message)
  }

  /**
   * Lazily loads and caches `spawn` from `node:child_process`, deduplicating concurrent calls.
   *
   * Лениво загружает и кэширует `spawn` из `node:child_process`, объединяя параллельные вызовы.
   * @returns Node.js `spawn` function / функция `spawn` из Node.js
   */
  async ensureSpawn(): Promise<typeof nodeSpawn> {
    if (this.spawnFunction) {
      return this.spawnFunction
    }

    if (!this.spawnPromise) {
      this.spawnPromise = import('node:child_process')
        .then(({ spawn }) => {
          if (!isFunction(spawn)) {
            const descriptor = this.config.getDescriptor()
            const message = `${descriptor.displayName} requires Node.js child_process.spawn`

            ErrorCenter.on({
              group: descriptor.providerId,
              code: 'spawnUnavailable',
              message
            })

            throw new Error(message)
          }

          this.spawnFunction = spawn
          return spawn
        })
        .catch((error: unknown) => {
          this.spawnPromise = undefined
          throw error
        })
    }

    return this.spawnPromise
  }

  /**
   * Reports a child process spawn or runtime error via `ErrorCenter`.
   *
   * Регистрирует ошибку запуска или выполнения дочернего процесса через `ErrorCenter`.
   * @param error child process error / ошибка дочернего процесса
   */
  reportProcessError(error: unknown): void {
    const descriptor = this.config.getDescriptor()
    const message = error instanceof Error ? error.message : String(error)

    ErrorCenter.on({
      group: descriptor.providerId,
      code: 'processError',
      message,
      details: error
    })
  }

  /**
   * Spawns the CLI process and attaches `abortSignal` and `timeoutMs` cancellation hooks.
   * Requires `ensureSpawn()` to have been resolved beforehand.
   *
   * Запускает процесс CLI и подключает обработчики отмены для `abortSignal` и `timeoutMs`.
   * Требует предварительного вызова `ensureSpawn()`.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @param modelId resolved model identifier / итоговый идентификатор модели
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   * @param onCancel optional cancellation callback / опциональный колбэк при отмене или таймауте
   * @returns spawned child process and cleanup handler / запущенный процесс и функция очистки
   */
  spawn(
    outputFormat: AiCliOutputFormat,
    modelId: string,
    promptText: string,
    abortSignal?: AbortSignal,
    onCancel?: (error: unknown) => void
  ): AiCliSpawnedProcess {
    const childProcess = this.createChildProcess(outputFormat, modelId, promptText)
    let cleanupAbort: () => void = () => {}
    let cleanupTimeout: () => void = () => {}

    const cleanup = (): void => {
      cleanupTimeout()
      cleanupAbort()
    }

    const handleCancel = (error: unknown): void => {
      cleanup()
      onCancel?.(error)
    }

    cleanupAbort = this.attachAbort(childProcess, abortSignal, handleCancel)

    if (!abortSignal?.aborted) {
      cleanupTimeout = this.attachTimeout(childProcess, handleCancel)
    }

    return { childProcess, cleanup }
  }

  /**
   * Terminates a running child process gracefully.
   *
   * Корректно завершает запущенный дочерний процесс.
   * @param childProcess spawned child process / запущенный дочерний процесс
   */
  terminate(childProcess: ChildProcess): void {
    if (
      !childProcess.killed
      && isNull(childProcess.exitCode)
      && isNull(childProcess.signalCode)
    ) {
      childProcess.kill('SIGTERM')
    }
  }

  /**
   * Attaches an `abort` listener to `abortSignal` that terminates the child process and invokes `onCancel`.
   *
   * Подключает обработчик события `abort` к `abortSignal` для завершения процесса и вызова `onCancel`.
   * @param childProcess spawned child process / запущенный дочерний процесс
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   * @param onCancel cancellation callback / колбэк при отмене
   * @returns cleanup function removing the listener / функция очистки, удаляющая обработчик
   */
  protected attachAbort(
    childProcess: ChildProcess,
    abortSignal: AbortSignal | undefined,
    onCancel: (error: unknown) => void
  ): () => void {
    if (!abortSignal) {
      return () => {}
    }

    const descriptor = this.config.getDescriptor()
    const handleAbort = (): void => {
      const message = `${descriptor.displayName} request was aborted`
      const error = abortSignal.reason ?? new Error(message)

      this.terminate(childProcess)
      ErrorCenter.on({
        group: descriptor.providerId,
        code: 'aborted',
        message,
        details: error
      })
      onCancel(error)
    }

    if (abortSignal.aborted) {
      handleAbort()
      return () => {}
    }

    abortSignal.addEventListener('abort', handleAbort, { once: true })

    return () => {
      abortSignal.removeEventListener('abort', handleAbort)
    }
  }

  /**
   * Starts a timeout timer when `timeoutMs` is configured, terminating the child process on expiration.
   *
   * Запускает таймер таймаута при наличии `timeoutMs`, завершая процесс при истечении времени.
   * @param childProcess spawned child process / запущенный дочерний процесс
   * @param onCancel cancellation callback / колбэк при таймауте
   * @returns cleanup function clearing the timer / функция очистки, сбрасывающая таймер
   */
  protected attachTimeout(
    childProcess: ChildProcess,
    onCancel: (error: unknown) => void
  ): () => void {
    const timeoutMs = this.config.getTimeoutMs()

    if (isNull(timeoutMs) || !Number.isFinite(timeoutMs) || timeoutMs <= 0) {
      return () => {}
    }

    const descriptor = this.config.getDescriptor()
    const timeoutTimer = setTimeout(() => {
      const message = `${descriptor.displayName} timed out after ${timeoutMs}ms`
      const error = new Error(message)

      this.terminate(childProcess)
      ErrorCenter.on({
        group: descriptor.providerId,
        code: 'timeout',
        message,
        details: error
      })
      onCancel(error)
    }, timeoutMs)

    return () => {
      clearTimeout(timeoutTimer)
    }
  }

  /**
   * Spawns the underlying Node.js child process with configured command, arguments, cwd, and env.
   *
   * Запускает дочерний процесс Node.js с настроенной командой, аргументами, рабочей директорией и окружением.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @param modelId resolved model identifier / итоговый идентификатор модели
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @returns spawned child process / запущенный дочерний процесс
   */
  protected createChildProcess(
    outputFormat: AiCliOutputFormat,
    modelId: string,
    promptText: string
  ): ChildProcess {
    if (!this.spawnFunction) {
      const descriptor = this.config.getDescriptor()
      const message = `${descriptor.displayName} spawn is not initialized. Call ensureSpawn() first.`

      ErrorCenter.on({
        group: descriptor.providerId,
        code: 'spawnNotInitialized',
        message
      })

      throw new Error(message)
    }

    const argumentsList = this.config.toArgs(outputFormat, modelId, promptText)

    return this.spawnFunction(this.config.getCommand(), argumentsList, {
      cwd: this.config.getCwd(),
      env: this.config.getEnv(),
      stdio: ['ignore', 'pipe', 'pipe']
    })
  }
}
