import type { LanguageModel } from 'ai'
import { AiConfig } from './AiConfig'
import { AiLogger } from './AiLogger'
import { AiProviders } from './AiProviders'
import type { AiProviderFactory } from '../../types/aiTypes'

/**
 * Manages lazy Vercel AI SDK `LanguageModel` and provider factory resolution,
 * caching, and invalidation on configuration changes.
 *
 * Управляет ленивой инициализацией `LanguageModel` и фабрики провайдера Vercel AI SDK,
 * их кэшированием и сбросом при изменении конфигурации.
 */
export class AiModel {
  /** Resolved Vercel AI SDK language model instance / Инициализированный экземпляр языковой модели Vercel AI SDK */
  protected ai?: LanguageModel

  /** Resolved provider factory when wrapper returns a factory function / Фабрика провайдера, если обёртка возвращает функцию-фабрику */
  protected providerFactory?: AiProviderFactory

  /**
   * Constructor binds `AiModel` to `AiConfig` and `AiLogger`.
   *
   * Конструктор связывает `AiModel` с `AiConfig` и `AiLogger`.
   * @param config configuration manager instance / экземпляр менеджера конфигурации
   * @param logger diagnostic logger instance / экземпляр логгера диагностики
   */
  constructor(
    protected readonly config: AiConfig,
    protected readonly logger: AiLogger
  ) {
  }

  /**
   * Returns current initialized language model instance, if any.
   *
   * Возвращает текущий инициализированный экземпляр языковой модели, если он создан.
   * @returns language model instance or undefined / экземпляр языковой модели или undefined
   */
  get(): LanguageModel | undefined {
    return this.ai
  }

  /**
   * Lazily initializes and returns the language model instance if not already initialized.
   *
   * Лениво инициализирует и возвращает языковую модель, если она ещё не инициализирована.
   * @returns initialized language model or undefined / инициализированная языковая модель или undefined
   */
  async ensure(): Promise<LanguageModel | undefined> {
    if (!this.ai) {
      await this.init()

      if (this.ai) {
        this.logger.log(
          `Initialized AI client with model: ${this.config.getModel() ?? ''}${this.config.getDetails()}`
        )
      }
    }

    return this.ai
  }

  /**
   * Handles configuration invalidation by resetting the client or switching the active model on the cached factory.
   *
   * Обрабатывает сброс конфигурации, сбрасывая клиент или переключая активную модель у кэшированной фабрики.
   * @param resetClient whether to reset initialized client and factory / сбрасывать ли инициализированный клиент и фабрику
   */
  invalidate(resetClient?: boolean): void {
    if (resetClient) {
      this.ai = undefined
      this.providerFactory = undefined
      return
    }

    const model = this.config.getModel()

    if (
      this.providerFactory
      && model !== undefined
    ) {
      this.ai = this.providerFactory(model)
    } else if (!this.config.getProvider()) {
      this.ai = undefined
    }
  }

  /**
   * Initializes Vercel AI SDK `LanguageModel` from the resolved provider wrapper.
   *
   * Инициализирует `LanguageModel` Vercel AI SDK из выбранной функции-обёртки провайдера.
   */
  protected async init(): Promise<void> {
    const configOptions = this.config.get()
    const loaded = await AiProviders.resolve(configOptions)

    if (!loaded) {
      return
    }

    if (typeof loaded === 'function') {
      this.providerFactory = loaded
      this.ai = loaded(configOptions.model ?? '')
    } else {
      this.providerFactory = undefined
      this.ai = loaded
    }
  }
}
