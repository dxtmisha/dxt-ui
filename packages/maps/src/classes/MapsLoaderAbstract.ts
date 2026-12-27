import {
  ErrorCenter,
  ErrorCenterThrowInstance,
  Geo,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { MapsLoaderOptions } from '../types/mapsTypes'

/**
 * Loads a map SDK on first use and shares one instance between all consumers.
 * The SDK is browser only, so loading on the server is rejected.
 *
 * Загружает SDK карт при первом обращении и отдаёт всем один экземпляр.
 * SDK работает только в браузере, поэтому загрузка на сервере отклоняется.
 */
export abstract class MapsLoaderAbstract<Sdk> {
  /** Loaded SDK / Загруженный SDK */
  private sdk?: Sdk

  /** Current loading promise / Текущий промис загрузки */
  private promise?: Promise<Sdk>

  /**
   * Constructor
   * @param options connection options / параметры подключения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly options: MapsLoaderOptions,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Checks whether the SDK is loaded.
   *
   * Проверяет, загружен ли SDK.
   * @returns true if loaded / true, если загружен
   */
  isLoaded(): boolean {
    return this.sdk !== undefined
  }

  /**
   * Returns the language of SDK responses.
   *
   * Возвращает язык ответов SDK.
   * @returns language code / код языка
   */
  getLanguage(): string {
    return this.options.language ?? Geo.getLanguage()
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
   * Loads the SDK. Parallel calls share one request, a failed load can be repeated.
   *
   * Загружает SDK. Параллельные вызовы используют один запрос, неудачную загрузку можно повторить.
   * @returns loaded SDK / загруженный SDK
   * @throws {ErrorCenterError} outside a browser or without an API key / вне браузера или без ключа API
   */
  async load(): Promise<Sdk> {
    if (this.sdk !== undefined) {
      return this.sdk
    }

    if (!this.promise) {
      this.promise = this.makeSdk()
        .catch((error: unknown) => {
          this.promise = undefined
          throw error
        })
    }

    return this.promise
  }

  /**
   * Connects to the SDK of a particular provider.
   *
   * Подключает SDK конкретного провайдера.
   * @returns loaded SDK / загруженный SDK
   */
  protected abstract initSdk(): Promise<Sdk>

  /**
   * Checks the environment and stores the loaded SDK.
   *
   * Проверяет окружение и сохраняет загруженный SDK.
   * @returns loaded SDK / загруженный SDK
   */
  private async makeSdk(): Promise<Sdk> {
    const thrower = new ErrorCenterThrowInstance(this.errorCenter)

    if (!isDomRuntime()) {
      thrower.on({ group: 'maps', code: 'browserRequired', message: 'Maps SDK can only be loaded in a browser' })
    }

    if (!this.options.apiKey) {
      thrower.on({ group: 'maps', code: 'apiKeyMissing', message: 'Maps API key is not set' })
    }

    this.sdk = await this.initSdk()
    return this.sdk
  }
}
