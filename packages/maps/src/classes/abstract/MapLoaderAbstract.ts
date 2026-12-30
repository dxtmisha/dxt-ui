import {
  ErrorCenter,
  ErrorCenterThrowInstance,
  Geo,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { MapLoaderOptions } from '../../types/mapsTypes'
import type { MapProviderName } from '../../types/mapsConfigTypes'

/**
 * Loads a map SDK on first use and shares one instance between all consumers.
 * The SDK is browser only, so loading on the server is rejected.
 *
 * Загружает SDK карт при первом обращении и отдаёт всем один экземпляр.
 * SDK работает только в браузере, поэтому загрузка на сервере отклоняется.
 */
export abstract class MapLoaderAbstract<
  Sdk,
  Options extends MapLoaderOptions = MapLoaderOptions
> {
  /** Loaded SDK instance / Загруженный экземпляр SDK */
  private sdk?: Sdk

  /** In-flight loading promise / Текущий промис загрузки */
  private promise?: Promise<Sdk>

  /** Revision counter invalidating in-flight loads after reset / Счётчик ревизий для защиты от гонок после reset */
  private revision = 0

  /**
   * Constructor
   * @param options connection options / параметры подключения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly options: Options,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Checks whether the SDK has finished loading.
   *
   * Проверяет, загружен ли SDK.
   * @returns true if loaded / true, если загружен
   */
  isLoaded(): boolean {
    return this.sdk !== undefined
  }

  /**
   * Returns the configured language of SDK responses.
   *
   * Возвращает язык ответов SDK.
   * @returns language code / код языка
   */
  getLanguage(): string {
    return this.options.language ?? Geo.getLanguage()
  }

  /**
   * Returns the raw loader options.
   *
   * Возвращает исходные параметры загрузчика.
   * @returns loader options / параметры загрузчика
   */
  getOptions(): Options {
    return this.options
  }

  /**
   * Returns the provider identifier.
   *
   * Возвращает идентификатор провайдера.
   * @returns map provider identifier / идентификатор провайдера карт
   */
  getProvider(): MapProviderName {
    return this.getProviderName()
  }

  /**
   * Returns the country used as region bias.
   *
   * Возвращает страну, результаты из которой приоритетнее.
   * @returns country code / код страны
   */
  getRegion(): string {
    return this.options.region ?? Geo.getCountry()
  }

  /**
   * Clears the cached SDK reference so a subsequent `load()` initializes it again.
   *
   * Сбрасывает кешированную ссылку на SDK для повторной инициализации.
   */
  reset(): this {
    this.revision++
    this.sdk = undefined
    this.promise = undefined
    return this
  }

  /**
   * Loads the SDK. Parallel calls share one request; a failed load can be repeated.
   *
   * Загружает SDK. Параллельные вызовы используют один запрос, неудачную загрузку можно повторить.
   * @returns loaded SDK / загруженный SDK
   * @throws {ErrorCenterError} outside a browser or when a required API key is missing / вне браузера или без обязательного ключа API
   */
  async load(): Promise<Sdk> {
    if (this.sdk !== undefined) {
      return this.sdk
    }

    if (!this.promise) {
      const currentRevision = this.revision
      const currentPromise = this.makeSdk(currentRevision)
        .catch((error: unknown) => {
          if (this.promise === currentPromise) {
            this.promise = undefined
          }

          throw error
        })
      this.promise = currentPromise
    }

    return this.promise
  }

  /**
   * Returns the canonical provider identifier.
   *
   * Возвращает канонический идентификатор провайдера.
   * @returns provider name / имя провайдера
   */
  protected abstract getProviderName(): MapProviderName

  /**
   * Connects to the SDK of a particular provider.
   *
   * Подключает SDK конкретного провайдера.
   * @returns loaded SDK / загруженный SDK
   */
  protected abstract initSdk(): Promise<Sdk>

  /**
   * Indicates whether this provider requires an API key to load its SDK.
   *
   * Указывает, требуется ли провайдеру ключ API для загрузки SDK.
   * @returns true if required / true, если ключ обязателен
   */
  protected requiresApiKey(): boolean {
    return true
  }

  /**
   * Validates the runtime environment and stores the loaded SDK.
   *
   * Проверяет окружение и сохраняет загруженный SDK.
   * @param revision load revision snapshot / номер ревизии на момент старта загрузки
   * @returns loaded SDK / загруженный SDK
   */
  private async makeSdk(revision: number): Promise<Sdk> {
    const thrower = new ErrorCenterThrowInstance(this.errorCenter)

    if (!isDomRuntime()) {
      thrower.on({
        group: 'maps',
        code: 'browserRequired',
        message: 'Maps SDK can only be loaded in a browser'
      })
    }

    if (this.requiresApiKey() && !this.options.apiKey?.trim()) {
      thrower.on({
        group: 'maps',
        code: 'apiKeyMissing',
        message: `API key is required for map provider "${this.getProviderName()}"`
      })
    }

    const loadedSdk = await this.initSdk()

    if (revision === this.revision) {
      this.sdk = loadedSdk
    }

    return loadedSdk
  }
}
