import { CmsEmailAbstract } from './abstract/CmsEmailAbstract'
import { CmsProviderAbstract } from './abstract/CmsProviderAbstract'
import type {
  CmsEmailMessage,
  CmsEmailNormalizedMessage,
  CmsEmailSendListener,
  CmsNotificationProvider,
  CmsNotificationResult
} from '../types/cmsNotificationTypes'

/** Internal email provider delegating delivery to the listener registered on `CmsEmail` / Внутренний провайдер email для статического фасада `CmsEmail` */
class CmsEmailFacadeProvider extends CmsEmailAbstract {
  /**
   * Creates an internal email facade provider bound to the given listener.
   *
   * Создаёт внутренний провайдер email-фасада с переданным обработчиком отправки.
   * @param listener Custom email delivery handler / Пользовательский обработчик отправки email
   * @param defaultFrom Optional default sender email address / Необязательный адрес отправителя по умолчанию
   */
  constructor(
    private readonly listener: CmsEmailSendListener,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  /**
   * Forwards the normalized email message to the registered listener.
   *
   * Передаёт нормализованное email-сообщение зарегистрированному обработчику.
   * @param message Normalized email payload / Нормализованное email-сообщение
   * @returns Listener delivery result / Результат отправки обработчика
   */
  protected override sendRaw(
    message: CmsEmailNormalizedMessage
  ): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void {
    return this.listener(message)
  }
}

/**
 * Static utility class for sending emails with pluggable external providers (SMTP, Resend, SendGrid, AWS SES, etc.).
 * Mirrors the facade pattern of `CmsFile`, `CmsStorage`, and `CmsPassword`: when no listener is configured via `init()`,
 * `send()` performs no side effects and returns `{ sent: false }`.
 *
 * Статический класс для отправки email-сообщений с возможностью подключения внешних провайдеров (SMTP, Resend, SendGrid, AWS SES и др.).
 * Повторяет паттерн фасадов `CmsFile`, `CmsStorage` и `CmsPassword`: при отсутствии подключённого обработчика `send()` не выполняет действий и возвращает `{ sent: false }`.
 */
export class CmsEmail {
  /** Active provider instance handling email delivery / Активный экземпляр провайдера отправки email */
  protected static provider?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>

  /**
   * Checks whether an email provider or send listener is currently configured.
   *
   * Проверяет, настроен ли провайдер или обработчик отправки email.
   * @returns True if an email provider or listener is registered / True, если провайдер или обработчик отправки email зарегистрирован
   */
  static isConfigured(): boolean {
    return this.provider !== undefined
  }

  /**
   * Resets the configured email delivery provider/listener and default sender back to the inactive no-op state.
   *
   * Сбрасывает подключённый провайдер/обработчик отправки email и адрес отправителя по умолчанию в неактивное состояние.
   */
  static reset(): void {
    this.provider = undefined
  }

  /**
   * Registers an email provider instance directly (single validation/normalization pass).
   *
   * Регистрирует экземпляр email-провайдера напрямую (один проход валидации и нормализации).
   * @param provider Email provider implementing `send()` and `toInitOptions()` / Экземпляр email-провайдера
   * @param defaultFrom Optional default sender override / Необязательное переопределение отправителя по умолчанию
   * @returns `CmsEmail` class reference / Ссылка на класс `CmsEmail`
   */
  static init(
    provider: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>,
    defaultFrom?: string
  ): typeof CmsEmail
  /**
   * Registers an optional external email delivery listener and optional default sender email address.
   * Passing `undefined` resets the channel back to the inactive no-op state.
   *
   * Регистрирует внешний обработчик отправки email и необязательный адрес отправителя по умолчанию.
   * Передача `undefined` переводит канал в неактивное состояние.
   * @param sendListener Custom email delivery handler / Пользовательский обработчик отправки email
   * @param defaultFrom Optional default sender email address / Необязательный email-адрес отправителя по умолчанию
   * @returns `CmsEmail` class reference / Ссылка на класс `CmsEmail`
   */
  static init(
    sendListener?: CmsEmailSendListener,
    defaultFrom?: string
  ): typeof CmsEmail
  static init(
    providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener,
    defaultFrom?: string
  ): typeof CmsEmail {
    if (!providerOrListener) {
      this.provider = undefined
      return this
    }

    if (CmsProviderAbstract.isProvider<CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>>(providerOrListener)) {
      this.provider = defaultFrom === undefined
        ? providerOrListener
        : new CmsEmailFacadeProvider(providerOrListener.toInitOptions().send, defaultFrom)
      return this
    }

    this.provider = new CmsEmailFacadeProvider(providerOrListener, defaultFrom)
    return this
  }

  /**
   * Validates, normalizes, and sends an email message through the configured provider listener.
   * Returns `{ sent: false }` safely when no listener is configured via `init()`.
   *
   * Проверяет, нормализует и отправляет email-сообщение через подключённый обработчик.
   * Безопасно возвращает `{ sent: false }`, если обработчик не настроен через `init()`.
   * @param message Outgoing email message / Исходящее email-сообщение
   * @returns Normalized delivery result / Нормализованный результат отправки
   */
  static async send(message: CmsEmailMessage): Promise<CmsNotificationResult> {
    if (!this.provider) {
      return { sent: false }
    }

    return await this.provider.send(message)
  }
}
