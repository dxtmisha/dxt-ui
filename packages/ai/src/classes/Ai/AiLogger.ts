import { isFunction } from '@dxtmisha/functional-basic'
import type { AiConfig } from './AiConfig'
import type { AiLogLevel } from '../../types/aiTypes'

/** Default diagnostic prefix for `AiLogger` messages / Префикс диагностических сообщений `AiLogger` по умолчанию */
const AI_LOG_PREFIX = '[Ai]'

/**
 * Manages AI diagnostic logging (`error`, `log`) using settings from `AiConfig`.
 * Supports enabling, disabling, or replacing the output handler via `AiConfig`.
 *
 * Управляет диагностическим логированием AI (`error`, `log`) на основе настроек `AiConfig`.
 * Поддерживает включение, отключение или замену обработчика вывода через `AiConfig`.
 */
export class AiLogger {
  /**
   * Constructor binds `AiLogger` to an `AiConfig` instance.
   *
   * Конструктор связывает `AiLogger` с экземпляром `AiConfig`.
   * @param config configuration manager instance / экземпляр менеджера конфигурации
   */
  constructor(
    protected readonly config: AiConfig
  ) {
  }

  /**
   * Writes an error log message if logging is enabled.
   *
   * Выводит сообщение об ошибке, если логирование включено.
   * @param message error message text / текст сообщения об ошибке
   * @param args additional arguments / дополнительные аргументы
   */
  error(message: string, ...args: unknown[]): void {
    this.write('error', message, ...args)
  }

  /**
   * Writes an informational log message if logging is enabled.
   *
   * Выводит информационное сообщение, если логирование включено.
   * @param message message text / текст сообщения
   * @param args additional arguments / дополнительные аргументы
   */
  log(message: string, ...args: unknown[]): void {
    this.write('log', message, ...args)
  }

  /**
   * Dispatches a log entry to the configured handler or `console`.
   *
   * Отправляет запись лога в настроенный обработчик или `console`.
   * @param level log level / уровень логирования
   * @param message message text / текст сообщения
   * @param args additional arguments / дополнительные аргументы
   */
  protected write(
    level: AiLogLevel,
    message: string,
    ...args: unknown[]
  ): void {
    const logger = this.config.getLogger()

    if (logger === false) {
      return
    }

    const formatted = `${AI_LOG_PREFIX} ${message}`

    if (isFunction(logger)) {
      logger(level, formatted, ...args)
      return
    }

    console[level](formatted, ...args)
  }
}
