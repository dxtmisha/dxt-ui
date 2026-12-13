import { AiConfig } from './AiConfig'
import type { AiLogLevel } from '../../types/aiTypes'

/**
 * Manages AI diagnostic logging (`log`, `error`) using settings from `AiConfig`.
 * Supports enabling, disabling, or replacing the output handler via `AiConfig`.
 *
 * Управляет диагностическим логированием AI (`log`, `error`) на основе настроек `AiConfig`.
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

    const formatted = `[Ai] ${message}`

    if (typeof logger === 'function') {
      logger(level, formatted, ...args)
      return
    }

    console[level](formatted, ...args)
  }
}
