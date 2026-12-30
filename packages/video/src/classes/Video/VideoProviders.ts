import { ErrorCenter, isFilled, type ErrorCenterInstance } from '@dxtmisha/functional-basic'
import type {
  VideoOptions,
  VideoProviderMap,
  VideoProviderMatch,
  VideoProviderRegistration,
  VideoRegion
} from '../../types/videoTypes'
import type { VideoAbstract } from './VideoAbstract'

/**
 * Static registry storing video provider descriptors, mirroring the architecture of `AiProviders`.
 * Supports registering, removing, filtering by region, auto-detecting providers from URLs,
 * and instantiating the matching `VideoAbstract` controller.
 *
 * Статический класс-реестр описаний видеопровайдеров по аналогии с `AiProviders`.
 * Поддерживает регистрацию, удаление, фильтрацию по регионам, автоопределение по URL
 * и создание соответствующего контроллера `VideoAbstract`.
 */
export class VideoProviders {
  /** Registered provider descriptors keyed by canonical name / Зарегистрированные провайдеры по имени */
  protected static readonly items = /* #__PURE__ */ new Map<string, VideoProviderRegistration>()

  /** Cached priority-sorted provider list invalidated on mutation / Кэшированный список провайдеров по приоритету */
  protected static sortedItems?: VideoProviderRegistration[]

  /**
   * Checks whether a provider is registered under the specified name.
   *
   * Проверяет, зарегистрирован ли провайдер под указанным именем.
   * @param name provider identifier / идентификатор провайдера
   * @returns true if registered / true, если провайдер зарегистрирован
   */
  static has(name: string): boolean {
    return this.items.has(name)
  }

  /**
   * Returns a registered provider descriptor by name.
   *
   * Возвращает описание зарегистрированного провайдера по имени.
   * @param name provider identifier / идентификатор провайдера
   * @returns provider registration or undefined / регистрация провайдера или undefined
   */
  static get(name: string): VideoProviderRegistration | undefined {
    return this.items.get(name)
  }

  /**
   * Returns a shallow copy of all registered providers.
   *
   * Возвращает поверхностную копию словаря всех зарегистрированных провайдеров.
   * @returns provider map / словарь провайдеров
   */
  static getAll(): VideoProviderMap {
    const result: VideoProviderMap = {}

    for (const [name, registration] of this.items.entries()) {
      result[name] = registration
    }

    return result
  }

  /**
   * Returns registered providers popular in the specified geographic region.
   *
   * Возвращает зарегистрированных провайдеров для указанного региона.
   * @param region target region / целевой регион
   * @returns matching provider registrations / подходящие регистрации провайдеров
   */
  static getByRegion(region: VideoRegion): VideoProviderRegistration[] {
    return Array.from(this.items.values())
      .filter(registration => registration.regions.includes(region))
      .sort((first, second) => second.priority - first.priority)
  }

  /**
   * Returns all registered provider identifiers.
   *
   * Возвращает список имён всех зарегистрированных провайдеров.
   * @returns array of provider names / массив имён провайдеров
   */
  static getNames(): string[] {
    return Array.from(this.items.keys())
  }

  /**
   * Registers or replaces a video provider descriptor.
   *
   * Регистрирует или заменяет описание видеопровайдера.
   * @param registration provider registration descriptor / дескриптор регистрации провайдера
   * @returns `VideoProviders` class for chaining / класс `VideoProviders` для цепочки вызовов
   */
  static add(registration: VideoProviderRegistration): typeof VideoProviders {
    if (!isFilled(registration.name)) {
      return this
    }

    this.items.set(registration.name, registration)
    this.sortedItems = undefined
    return this
  }

  /**
   * Registers multiple video providers from a dictionary.
   *
   * Регистрирует несколько видеопровайдеров из словаря.
   * @param registrations provider descriptors record / словарь дескрипторов провайдеров
   * @returns `VideoProviders` class for chaining / класс `VideoProviders` для цепочки вызовов
   */
  static addList(registrations: VideoProviderMap): typeof VideoProviders {
    for (const registration of Object.values(registrations)) {
      this.add(registration)
    }

    return this
  }

  /**
   * Removes a registered provider by name.
   *
   * Удаляет зарегистрированный провайдер по имени.
   * @param name provider identifier / идентификатор провайдера
   * @returns `VideoProviders` class for chaining / класс `VideoProviders` для цепочки вызовов
   */
  static remove(name: string): typeof VideoProviders {
    this.items.delete(name)
    this.sortedItems = undefined
    return this
  }

  /**
   * Clears all registered providers.
   *
   * Удаляет все зарегистрированные провайдеры.
   * @returns `VideoProviders` class for chaining / класс `VideoProviders` для цепочки вызовов
   */
  static reset(): typeof VideoProviders {
    this.items.clear()
    this.sortedItems = undefined
    return this
  }

  /**
   * Instantiates the matching `VideoAbstract` controller for a URL using either `options.provider`
   * or automatic URL detection sorted by descending priority.
   *
   * Создаёт подходящий контроллер `VideoAbstract` для URL по явному `options.provider`
   * или через автоопределение с учётом приоритета.
   * @param source video URL or direct file URL / URL видео или файла
   * @param element optional DOM container element / опциональный DOM-контейнер
   * @param options video controller options / опции контроллера видео
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   * @returns provider controller instance or undefined / экземпляр контроллера или undefined
   */
  static create(
    source: string,
    element?: HTMLElement,
    options: VideoOptions = {},
    errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ): VideoAbstract | undefined {
    if (options.provider) {
      const registration = this.get(options.provider)
      return registration?.create(source, element, options, errorCenter)
    }

    const match = this.detect(source)
    return match?.registration.create(source, element, options, errorCenter)
  }

  /**
   * Detects the highest-priority registered provider capable of handling the source URL.
   *
   * Определяет зарегистрированный провайдер с наивысшим приоритетом для указанного URL.
   * @param source video URL or direct file URL / URL видео или файла
   * @returns matched provider descriptor and parsed metadata, or undefined / совпадение или undefined
   */
  static detect(source: string): VideoProviderMatch | undefined {
    if (!this.sortedItems) {
      this.sortedItems = Array.from(this.items.values())
        .sort((first, second) => second.priority - first.priority)
    }

    for (const registration of this.sortedItems) {
      if (!registration.canHandle(source)) {
        continue
      }

      const parsed = registration.parse(source)

      if (parsed) {
        return {
          name: registration.name,
          registration,
          parsed
        }
      }
    }

    return undefined
  }
}
