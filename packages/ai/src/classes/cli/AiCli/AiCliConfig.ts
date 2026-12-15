import { isArray, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type { AiCliDescriptor, AiCliOutputFormat } from '../../../types/aiCliTypes'
import type { AiCallOptions } from '../../../types/aiTypes'

/**
 * Base configuration manager for CLI provider execution.
 * Extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions[descriptor.optionsKey]`,
 * supports updating and resetting settings, and builds CLI argument vectors.
 *
 * Базовый менеджер конфигурации запуска CLI-провайдера.
 * Извлекает `command`, `cwd`, `args`, `env` и `timeoutMs` из `providerOptions[descriptor.optionsKey]`,
 * поддерживает изменение и сброс параметров, а также формирует массив аргументов CLI.
 */
export class AiCliConfig {
  /** Path or name of the CLI executable / Путь или имя исполняемого файла CLI */
  protected command: string

  /** Working directory for spawning the CLI process / Рабочая директория для запуска процесса CLI */
  protected cwd?: string

  /** Additional CLI arguments passed to the executable / Дополнительные аргументы CLI для исполняемого файла */
  protected args?: string[]

  /** Merged environment variables for the child process / Объединённые переменные окружения для дочернего процесса */
  protected env?: NodeJS.ProcessEnv

  /** Optional execution timeout in milliseconds / Опциональный таймаут выполнения в миллисекундах */
  protected timeoutMs?: number

  /**
   * Constructor initializes CLI configuration from descriptor and `providerOptions`.
   *
   * Конструктор инициализирует конфигурацию CLI из дескриптора и `providerOptions`.
   * @param descriptor CLI provider metadata descriptor / дескриптор метаданных CLI-провайдера
   * @param providerOptions provider-specific options / опции конкретного провайдера
   */
  constructor(
    protected readonly descriptor: AiCliDescriptor,
    providerOptions?: AiCallOptions['providerOptions']
  ) {
    this.command = descriptor.defaultCommand
    this.set(providerOptions)
  }

  /**
   * Returns a shallow copy of additional CLI arguments, if set.
   *
   * Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.
   * @returns array of CLI arguments or undefined / массив аргументов CLI или undefined
   */
  getArgs(): string[] | undefined {
    return this.args ? [...this.args] : undefined
  }

  /**
   * Returns the configured CLI executable command.
   *
   * Возвращает настроенную команду запуска CLI.
   * @returns CLI command or path / команда или путь CLI
   */
  getCommand(): string {
    return this.command
  }

  /**
   * Returns the configured working directory for the CLI process, if set.
   *
   * Возвращает настроенную рабочую директорию для процесса CLI, если она задана.
   * @returns working directory or undefined / рабочая директория или undefined
   */
  getCwd(): string | undefined {
    return this.cwd
  }

  /**
   * Returns a shallow copy of the CLI provider metadata descriptor.
   *
   * Возвращает поверхностную копию дескриптора метаданных CLI-провайдера.
   * @returns CLI provider descriptor / дескриптор CLI-провайдера
   */
  getDescriptor(): AiCliDescriptor {
    return { ...this.descriptor }
  }

  /**
   * Returns a shallow copy of merged environment variables for the child process, if configured.
   *
   * Возвращает поверхностную копию объединённых переменных окружения для дочернего процесса, если они настроены.
   * @returns environment variables map or undefined / объект переменных окружения или undefined
   */
  getEnv(): NodeJS.ProcessEnv | undefined {
    return this.env ? { ...this.env } : undefined
  }

  /**
   * Returns the configured execution timeout in milliseconds, if set.
   *
   * Возвращает настроенный таймаут выполнения в миллисекундах, если он задан.
   * @returns timeout in milliseconds or undefined / таймаут в миллисекундах или undefined
   */
  getTimeoutMs(): number | undefined {
    return this.timeoutMs
  }

  /**
   * Applies CLI configuration from `providerOptions`.
   *
   * Применяет конфигурацию CLI из `providerOptions`.
   * @param providerOptions provider-specific options / опции конкретного провайдера
   * @returns current instance / текущий экземпляр
   */
  set(providerOptions?: AiCallOptions['providerOptions']): this {
    const rawOptions = providerOptions?.[this.descriptor.optionsKey]
    const cliOptions = isObjectNotArray(rawOptions) ? rawOptions : undefined

    this.setArgs(cliOptions?.args)
    this.setCommand(cliOptions?.command)
    this.setCwd(cliOptions?.cwd)
    this.setEnv(cliOptions?.env)
    this.setTimeoutMs(cliOptions?.timeoutMs)

    return this
  }

  /**
   * Sets additional CLI arguments passed to the executable.
   *
   * Устанавливает дополнительные аргументы CLI для исполняемого файла.
   * @param args array of CLI arguments / массив аргументов CLI
   * @returns current instance / текущий экземпляр
   */
  setArgs(args?: unknown): this {
    this.args = isArray(args)
      ? args.filter((item): item is string => isString(item))
      : undefined
    return this
  }

  /**
   * Sets the CLI executable command (defaults to `descriptor.defaultCommand` when empty or omitted).
   *
   * Устанавливает команду запуска CLI (по умолчанию `descriptor.defaultCommand`, если пусто или не задано).
   * @param command CLI command or path / команда или путь CLI
   * @returns current instance / текущий экземпляр
   */
  setCommand(command?: unknown): this {
    this.command = isString(command)
      ? command.trim() || this.descriptor.defaultCommand
      : this.descriptor.defaultCommand
    return this
  }

  /**
   * Sets the working directory for spawning the CLI process (empty or whitespace-only values clear it).
   *
   * Устанавливает рабочую директорию для запуска процесса CLI (пустые или пробельные значения сбрасывают её).
   * @param cwd working directory path / путь к рабочей директории
   * @returns current instance / текущий экземпляр
   */
  setCwd(cwd?: unknown): this {
    this.cwd = isString(cwd) ? (cwd.trim() || undefined) : undefined
    return this
  }

  /**
   * Sets custom environment variables merged with `process.env`.
   *
   * Устанавливает пользовательские переменные окружения, объединяемые с `process.env`.
   * @param env environment variables record / объект переменных окружения
   * @returns current instance / текущий экземпляр
   */
  setEnv(env?: unknown): this {
    this.env = this.toEnv(env)
    return this
  }

  /**
   * Sets the execution timeout in milliseconds (only positive finite values are stored).
   *
   * Устанавливает таймаут выполнения в миллисекундах (сохраняются только положительные конечные значения).
   * @param timeoutMs timeout in milliseconds / таймаут в миллисекундах
   * @returns current instance / текущий экземпляр
   */
  setTimeoutMs(timeoutMs?: unknown): this {
    this.timeoutMs = typeof timeoutMs === 'number'
      && Number.isFinite(timeoutMs)
      && timeoutMs > 0
      ? timeoutMs
      : undefined
    return this
  }

  /**
   * Resets all CLI configuration properties to their default values.
   *
   * Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.command = this.descriptor.defaultCommand
    this.cwd = undefined
    this.args = undefined
    this.env = undefined
    this.timeoutMs = undefined

    return this
  }

  /**
   * Builds the CLI argument vector for invoking the CLI executable.
   *
   * Формирует массив аргументов CLI для вызова исполняемого файла CLI.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @param modelId target model identifier / идентификатор целевой модели
   * @param promptText serialized prompt text / сериализованный текст prompt
   * @returns argument vector / массив аргументов
   */
  toArgs(
    outputFormat: AiCliOutputFormat,
    modelId: string,
    promptText: string
  ): string[] {
    const argumentsList: string[] = [...this.toFormatArgs(outputFormat)]
    const trimmedModelId = modelId.trim()

    if (trimmedModelId.length > 0) {
      argumentsList.push('--model', trimmedModelId)
    }

    if (this.args && this.args.length > 0) {
      argumentsList.push(...this.args)
    }

    argumentsList.push('-p', promptText)

    return argumentsList
  }

  /**
   * Normalizes and merges custom environment variables with `process.env`.
   *
   * Нормализует пользовательские переменные окружения и объединяет их с `process.env`.
   * @param rawEnv raw environment variables record / сырой объект переменных окружения
   * @returns merged environment variables map or undefined / объединённый объект переменных окружения или undefined
   */
  protected toEnv(rawEnv: unknown): NodeJS.ProcessEnv | undefined {
    if (!isObjectNotArray(rawEnv)) {
      return undefined
    }

    const envOption: Record<string, string> = {}

    for (const [key, value] of Object.entries(rawEnv)) {
      if (
        key !== '__proto__'
        && key !== 'constructor'
        && key !== 'prototype'
        && isString(value)
      ) {
        envOption[key] = value
      }
    }

    const baseEnv = typeof process !== 'undefined' ? process.env : {}

    return { ...baseEnv, ...envOption }
  }

  /**
   * Returns output format flags for the specified CLI output mode.
   * Subclasses may override this method to append additional format-specific flags.
   *
   * Возвращает флаги формата вывода для указанного режима вывода CLI.
   * Подклассы могут переопределить этот метод для добавления специфичных флагов формата.
   * @param outputFormat CLI output format (`json` or `stream-json`) / формат вывода CLI (`json` или `stream-json`)
   * @returns format-specific CLI flags / флаги формата CLI
   */
  protected toFormatArgs(outputFormat: AiCliOutputFormat): string[] {
    return ['--output-format', outputFormat]
  }
}
