import { CmsProviderAbstract } from './abstract/CmsProviderAbstract'
import { CmsSmsAbstract } from './abstract/CmsSmsAbstract'
import type {
  CmsNotificationProvider,
  CmsNotificationResult,
  CmsSmsMessage,
  CmsSmsNormalizedMessage,
  CmsSmsSendListener
} from '../types/cmsNotificationTypes'

/** Internal SMS provider delegating delivery to the listener registered on `CmsSms` / Внутренний провайдер SMS для статического фасада `CmsSms` */
class CmsSmsFacadeProvider extends CmsSmsAbstract {
  /**
   * Creates an internal SMS facade provider bound to the given listener.
   *
   * Создаёт внутренний провайдер SMS-фасада с переданным обработчиком отправки.
   * @param listener Custom SMS delivery handler / Пользовательский обработчик отправки SMS
   * @param defaultFrom Optional default sender ID or phone number / Необязательный отправитель по умолчанию
   */
  constructor(
    private readonly listener: CmsSmsSendListener,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  /**
   * Forwards the normalized SMS message to the registered listener.
   *
   * Передаёт нормализованное SMS-сообщение зарегистрированному обработчику.
   * @param message Normalized SMS payload / Нормализованное SMS-сообщение
   * @returns Listener delivery result / Результат отправки обработчика
   */
  protected override sendRaw(
    message: CmsSmsNormalizedMessage
  ): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void {
    return this.listener(message)
  }
}

/**
 * Static utility class for sending SMS messages with pluggable external providers (Twilio, Vonage, AWS SNS, etc.).
 * Mirrors the facade pattern of `CmsFile`, `CmsStorage`, and `CmsPassword`: when no listener is configured via `init()`,
 * `send()` performs no side effects and returns `{ sent: false }`.
 *
 * Статический класс для отправки SMS-сообщений с возможностью подключения внешних провайдеров (Twilio, Vonage, AWS SNS и др.).
 * Повторяет паттерн фасадов `CmsFile`, `CmsStorage` и `CmsPassword`: при отсутствии подключённого обработчика `send()` не выполняет действий и возвращает `{ sent: false }`.
 */
export class CmsSms {
  /** Active provider instance handling SMS delivery / Активный экземпляр провайдера отправки SMS */
  protected static provider?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>

  /**
   * Checks whether an SMS provider or send listener is currently configured.
   *
   * Проверяет, настроен ли провайдер или обработчик отправки SMS.
   * @returns True if an SMS provider or listener is registered / True, если провайдер или обработчик отправки SMS зарегистрирован
   */
  static isConfigured(): boolean {
    return this.provider !== undefined
  }

  /**
   * Resets the configured SMS delivery provider/listener and default sender back to the inactive no-op state.
   *
   * Сбрасывает подключённый провайдер/обработчик отправки SMS и отправителя по умолчанию в неактивное состояние.
   */
  static reset(): void {
    this.provider = undefined
  }

  /**
   * Registers an SMS provider instance directly (single validation/normalization pass).
   *
   * Регистрирует экземпляр SMS-провайдера напрямую (один проход валидации и нормализации).
   * @param provider SMS provider implementing `send()` and `toInitOptions()` / Экземпляр SMS-провайдера
   * @param defaultFrom Optional default sender override / Необязательное переопределение отправителя по умолчанию
   * @returns `CmsSms` class reference / Ссылка на класс `CmsSms`
   */
  static init(
    provider: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>,
    defaultFrom?: string
  ): typeof CmsSms
  /**
   * Registers an optional external SMS delivery listener and optional default sender ID or phone number.
   * Passing `undefined` resets the channel back to the inactive no-op state.
   *
   * Регистрирует внешний обработчик отправки SMS и необязательное имя или номер отправителя по умолчанию.
   * Передача `undefined` переводит канал в неактивное состояние.
   * @param sendListener Custom SMS delivery handler / Пользовательский обработчик отправки SMS
   * @param defaultFrom Optional default sender ID or phone number / Необязательный отправитель по умолчанию
   * @returns `CmsSms` class reference / Ссылка на класс `CmsSms`
   */
  static init(
    sendListener?: CmsSmsSendListener,
    defaultFrom?: string
  ): typeof CmsSms
  static init(
    providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener,
    defaultFrom?: string
  ): typeof CmsSms {
    if (!providerOrListener) {
      this.provider = undefined
      return this
    }

    if (CmsProviderAbstract.isProvider<CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>>(providerOrListener)) {
      this.provider = defaultFrom === undefined
        ? providerOrListener
        : new CmsSmsFacadeProvider(providerOrListener.toInitOptions().send, defaultFrom)
      return this
    }

    this.provider = new CmsSmsFacadeProvider(providerOrListener, defaultFrom)
    return this
  }

  /**
   * Validates, normalizes, and sends an SMS message through the configured provider listener.
   * Returns `{ sent: false }` safely when no listener is configured via `init()`.
   *
   * Проверяет, нормализует и отправляет SMS-сообщение через подключённый обработчик.
   * Безопасно возвращает `{ sent: false }`, если обработчик не настроен через `init()`.
   * @param message Outgoing SMS message / Исходящее SMS-сообщение
   * @returns Normalized delivery result / Нормализованный результат отправки
   */
  static async send(message: CmsSmsMessage): Promise<CmsNotificationResult> {
    if (!this.provider) {
      return { sent: false }
    }

    return await this.provider.send(message)
  }
}
