import {
  ErrorCenter,
  ErrorCenterThrowInstance,
  Geo,
  getObjectNoUndefined,
  isArray,
  isFunction,
  isObjectNotArray,
  isPrototypeKey,
  isString,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { PlaceAbstract } from './abstract/PlaceAbstract'
import { PlaceRules } from './abstract/PlaceRules'
import {
  MapProvider,
  type MapLoaderOptions,
  type MapViewOptions,
  type PlaceRule,
  type PlaceRuleSet
} from '../types/mapsTypes'
import type {
  BuiltInMapProviderName,
  CustomMapProviderOptions,
  MapCustomProviderDefinition,
  MapCustomProvidersRegistry,
  MapLoaderOptionsMap,
  MapPlaceRulesInput,
  MapProviderByCountry,
  MapProviderName,
  MapProviderOptionsByProvider,
  MapProviderOptionsMap,
  MapProviderSelection,
  MapProvidersOptions,
  MapsInitOptions,
  PlaceRulesContract
} from '../types/mapsConfigTypes'

/** Default map provider used when no provider or fallback is configured / Провайдер карт по умолчанию, когда провайдер не настроен */
export const DEFAULT_MAP_PROVIDER: MapProvider = MapProvider.openStreetMap

/** Key used for the fallback entry inside country-to-provider maps / Ключ провайдера по умолчанию в карте стран */
const DEFAULT_COUNTRY_KEY = 'default'

/** Set of all built-in canonical map provider identifiers / Набор всех встроенных идентификаторов провайдеров карт */
const BUILT_IN_MAP_PROVIDERS: ReadonlySet<string> = /* #__PURE__ */ new Set<string>([
  MapProvider.google,
  MapProvider.openStreetMap,
  MapProvider.mapbox,
  MapProvider.yandex,
  MapProvider.twoGis,
  MapProvider.amap,
  MapProvider.baidu,
  MapProvider.goong,
  MapProvider.vietmap
])

/**
 * Global static configuration storage for `@dxtmisha/maps`.
 * Stores the active map provider selection (a single provider identifier or a country-to-provider map with `default`),
 * per-provider connection options, custom provider factory definitions, shared loader and view defaults, place rules, and error center.
 * Resolves the active provider dynamically against `Geo.getCountry()` (request-isolated in SSR via `ServerStorage`).
 *
 * Глобальное статическое хранилище конфигурации `@dxtmisha/maps`.
 * Хранит выбор активного провайдера карт (одно имя провайдера или карту стран с `default`),
 * параметры подключения провайдеров, пользовательские определения провайдеров, общие настройки загрузчика и карты, правила мест и центр ошибок.
 * Динамически определяет активного провайдера через `Geo.getCountry()` (с изоляцией запросов в SSR через `ServerStorage`).
 */
export class MapConfig {
  /** Whether configuration has been initialized / Инициализирована ли конфигурация */
  protected static configured = false

  /** Normalized provider selection (single provider or country map) / Нормализованный выбор провайдера (строка или карта стран) */
  protected static provider?: MapProviderName | Record<string, MapProviderName>

  /** Stored per-provider options keyed by built-in or custom provider name / Сохранённые параметры провайдеров */
  protected static providers: Record<string, Record<string, unknown>> = {}

  /** Registered custom provider factory definitions / Зарегистрированные пользовательские определения провайдеров */
  protected static customProviders: Record<string, MapCustomProviderDefinition> = {}

  /** Shared base loader options applied to all providers / Общие параметры загрузчика для всех провайдеров */
  protected static loaderOptions?: MapLoaderOptions

  /** Shared default map view options / Общие параметры отображения карты по умолчанию */
  protected static viewOptions?: MapViewOptions

  /** Declarative place normalization rule sets / Декларативные наборы правил нормализации мест */
  protected static rules: readonly PlaceRuleSet<PlaceAbstract<unknown>>[] = []

  /** Optional custom PlaceRules / PlaceRulesContract instance registered directly / Необязательный пользовательский экземпляр PlaceRules / PlaceRulesContract */
  protected static placeRules?: PlaceRulesContract<PlaceAbstract<unknown>>

  /** Optional custom error center instance / Необязательный пользовательский экземпляр центра ошибок */
  protected static errorCenter?: ErrorCenterInstance

  /** Monotonic revision incremented on every configuration mutation for service cache invalidation / Монотонный счётчик ревизий для инвалидации кеша сервисов */
  protected static revision = 0

  /**
   * Protected constructor for static configuration class /
   * Защищённый конструктор для статического класса конфигурации
   */
  protected constructor() {}

  /**
   * Checks whether a value is one of the built-in `MapProvider` enum identifiers.
   *
   * Проверяет, является ли значение одним из встроенных идентификаторов `MapProvider`.
   * @param value candidate value / проверяемое значение
   * @returns true if the value is a built-in `MapProvider` / true, если значение — встроенный `MapProvider`
   */
  static isBuiltInProvider(value: unknown): value is MapProvider {
    return isString(value) && BUILT_IN_MAP_PROVIDERS.has(value)
  }

  /**
   * Checks whether `initMaps` or a `MapConfig` setter has configured the library.
   *
   * Проверяет, была ли выполнена инициализация через `initMaps` или сеттеры `MapConfig`.
   * @returns true if configured / true, если конфигурация задана
   */
  static isConfigured(): boolean {
    return this.configured
  }

  /**
   * Checks whether a value is a currently registered custom provider name.
   *
   * Проверяет, является ли значение именем зарегистрированного пользовательского провайдера.
   * @param value candidate value / проверяемое значение
   * @returns true if registered as a custom provider / true, если зарегистрирован как пользовательский провайдер
   */
  static isCustomProvider(value: unknown): boolean {
    return isString(value) && !isPrototypeKey(value) && Object.hasOwn(this.customProviders, value)
  }

  /**
   * Type guard checking whether an unknown value implements `PlaceRulesContract` (including `PlaceRules` instances and subclasses).
   *
   * Защитник типа, проверяющий, реализует ли значение контракт `PlaceRulesContract` (включая экземпляры и подклассы `PlaceRules`).
   * @param value candidate value / проверяемое значение
   * @returns true if value implements `PlaceRulesContract` / true, если значение реализует `PlaceRulesContract`
   */
  static isPlaceRulesContract<
    Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>
  >(value: unknown): value is PlaceRulesContract<Place> {
    if (value instanceof PlaceRules) {
      return true
    }

    if (!isObjectNotArray(value)) {
      return false
    }

    const candidate = value as Record<string, unknown>

    return isFunction(candidate.apply)
      && isFunction(candidate.applyList)
      && isFunction(candidate.getSecondaryCountryCodes)
      && isFunction(candidate.getRuleSets)
  }

  /**
   * Type guard checking whether an unknown value is a supported built-in or registered custom provider.
   *
   * Защитник типа, проверяющий, является ли значение встроенным или зарегистрированным пользовательским провайдером.
   * @param value candidate value / проверяемое значение
   * @returns true if the value is a valid provider identifier / true, если значение — допустимый провайдер
   */
  static isProvider(value: unknown): value is MapProviderName {
    return this.isBuiltInProvider(value) || this.isCustomProvider(value)
  }

  /**
   * Checks whether a custom provider definition is registered under the specified name.
   *
   * Проверяет, зарегистрировано ли пользовательское определение провайдера под указанным именем.
   * @param name provider identifier / идентификатор провайдера
   * @returns true if registered / true, если зарегистрировано
   */
  static hasCustomProvider(name: string): boolean {
    return this.isCustomProvider(name)
  }

  /**
   * Checks whether a loader factory is available for the given provider (either built-in or custom `createLoader`).
   *
   * Проверяет, доступна ли фабрика загрузчика для указанного провайдера (встроенная или пользовательская `createLoader`).
   * @param provider map provider identifier / идентификатор провайдера карт
   * @returns true if a loader can be instantiated / true, если загрузчик может быть создан
   */
  static hasLoaderFactory(provider: MapProviderName): boolean {
    const normalizedProvider = this.normalizeProvider(provider)
    return this.isBuiltInProvider(normalizedProvider)
      || isFunction(this.getCustomProviderDefinition(normalizedProvider)?.createLoader)
  }

  /**
   * Checks whether provider-specific options are stored for the specified provider (in `providers` or `customProviders[name].options`).
   *
   * Проверяет, заданы ли индивидуальные параметры для указанного провайдера (в `providers` или `customProviders[name].options`).
   * @param provider map provider identifier / идентификатор провайдера карт
   * @returns true if options exist / true, если параметры заданы
   */
  static hasProviderOptions(provider: MapProviderName): boolean {
    const normalizedProvider = this.normalizeProvider(provider)
    return (Object.hasOwn(this.providers, normalizedProvider) && this.providers[normalizedProvider] !== undefined)
      || this.getCustomProviderDefinition(normalizedProvider)?.options !== undefined
  }

  /**
   * Checks whether any place normalization rules or a custom `PlaceRules` instance are configured.
   *
   * Проверяет, заданы ли правила нормализации мест или пользовательский экземпляр `PlaceRules`.
   * @returns true if rules are configured / true, если правила заданы
   */
  static hasRules(): boolean {
    return this.placeRules !== undefined || this.rules.length > 0
  }

  /**
   * Returns a defensive snapshot of the current maps configuration.
   *
   * Возвращает защитную копию текущей конфигурации карт.
   * @returns configuration snapshot / снимок конфигурации
   */
  static get(): MapsInitOptions {
    return {
      provider: this.getProviderSelection(),
      providers: this.cloneProvidersOutput(),
      customProviders: this.getCustomProviders(),
      loaderOptions: this.getSharedLoaderOptions(),
      viewOptions: this.getViewOptions(),
      rules: this.placeRules ?? this.getRules(),
      errorCenter: this.errorCenter
    }
  }

  /**
   * Returns a defensive copy of a registered custom provider definition by name.
   *
   * Возвращает защитную копию зарегистрированного пользовательского определения провайдера по имени.
   * @param name provider identifier / идентификатор провайдера
   * @returns custom provider definition or undefined / определение провайдера или undefined
   */
  static getCustomProvider(name: string): MapCustomProviderDefinition | undefined {
    if (!this.isCustomProvider(name)) {
      return undefined
    }

    return this.cloneCustomProviderDefinition(this.customProviders[name])
  }

  /**
   * Returns a list of all registered custom provider names.
   *
   * Возвращает список имён всех зарегистрированных пользовательских провайдеров.
   * @returns array of custom provider names / массив имён пользовательских провайдеров
   */
  static getCustomProviderNames(): string[] {
    return Object.keys(this.customProviders)
  }

  /**
   * Returns a defensive copy of all registered custom provider definitions.
   *
   * Возвращает защитную копию всех зарегистрированных пользовательских определений провайдеров.
   * @returns registry of custom providers / реестр пользовательских провайдеров
   */
  static getCustomProviders(): MapCustomProvidersRegistry {
    const result: Record<string, MapCustomProviderDefinition> = {}

    for (const [providerName, definition] of Object.entries(this.customProviders)) {
      if (!isPrototypeKey(providerName)) {
        result[providerName] = this.cloneCustomProviderDefinition(definition)
      }
    }

    return result
  }

  /**
   * Returns the configured `ErrorCenterInstance`, or the active request-isolated `ErrorCenter.getItem()`.
   *
   * Возвращает настроенный `ErrorCenterInstance` или текущий изолированный `ErrorCenter.getItem()`.
   * @returns error center instance / экземпляр центра ошибок
   */
  static getErrorCenter(): ErrorCenterInstance {
    return this.errorCenter ?? ErrorCenter.getItem()
  }

  /**
   * Returns merged loader options (`loaderOptions` + custom definition `options` + `providers[provider]`)
   * for the specified or active provider.
   * Ensures built-in key-requiring providers always receive a string `apiKey` (defaulting to `''` when omitted).
   *
   * Возвращает объединённые параметры загрузчика (`loaderOptions` + `customProviders[provider].options` + `providers[provider]`)
   * для указанного или активного провайдера.
   * Гарантирует строковый `apiKey` (по умолчанию `''`) для встроенных провайдеров, которым требуется ключ.
   * @param provider target provider identifier (defaults to resolved active provider) / целевой провайдер (по умолчанию текущий активный)
   * @returns merged loader options / объединённые параметры загрузчика
   */
  static getLoaderOptions<Provider extends BuiltInMapProviderName>(
    provider: Provider
  ): MapLoaderOptionsMap[Provider]
  static getLoaderOptions(
    provider?: MapProviderName
  ): CustomMapProviderOptions
  static getLoaderOptions(
    provider?: MapProviderName
  ): CustomMapProviderOptions {
    const targetProvider = provider !== undefined
      ? this.normalizeProvider(provider)
      : this.getProvider()
    const baseOptions = this.getSharedLoaderOptions()
    const customDefaultOptions = this.cloneSingleProviderOptions(
      this.getCustomProviderDefinition(targetProvider)?.options
    )
    const providerOptions = this.cloneSingleProviderOptions(
      Object.hasOwn(this.providers, targetProvider) ? this.providers[targetProvider] : undefined
    )
    const merged: Record<string, unknown> = {
      ...getObjectNoUndefined(baseOptions),
      ...getObjectNoUndefined(customDefaultOptions),
      ...getObjectNoUndefined(providerOptions)
    }

    if (targetProvider === MapProvider.google) {
      delete merged.mapId
    }

    if (
      this.isBuiltInProvider(targetProvider)
      && targetProvider !== MapProvider.openStreetMap
      && !isString(merged.apiKey)
    ) {
      merged.apiKey = ''
    }

    return merged as CustomMapProviderOptions
  }

  /**
   * Returns the configured custom `PlaceRules` instance, or constructs a `PlaceRules` instance from stored rule sets.
   * Returns `undefined` when neither a custom `PlaceRules` instance nor rule sets are configured.
   *
   * Возвращает настроенный пользовательский экземпляр `PlaceRules` либо создаёт `PlaceRules` из сохранённых наборов правил.
   * Возвращает `undefined`, если ни экземпляр `PlaceRules`, ни наборы правил не заданы.
   * @returns `PlaceRules` instance or undefined / экземпляр `PlaceRules` или undefined
   */
  static getPlaceRules<
    RawPlace = unknown,
    Place extends PlaceAbstract<RawPlace> = PlaceAbstract<RawPlace>
  >(): PlaceRulesContract<Place> | undefined {
    if (this.placeRules) {
      return this.placeRules as unknown as PlaceRulesContract<Place>
    }

    if (this.rules.length > 0) {
      return new PlaceRules<RawPlace, Place>(
        this.cloneRuleSets(this.rules) as unknown as readonly PlaceRuleSet<Place>[]
      )
    }

    return undefined
  }

  /**
   * Resolves the active provider identifier for the given country code or `Geo.getCountry()`.
   * When a single provider is configured, returns it directly (if still valid).
   * When a country map is configured, matches the uppercase country code, then falls back to `default`,
   * and finally to `DEFAULT_MAP_PROVIDER` (`MapProvider.openStreetMap`).
   *
   * Определяет активный идентификатор провайдера для указанного кода страны или `Geo.getCountry()`.
   * Если задан один провайдер — возвращает его напрямую (если он действителен).
   * Если задана карта стран — ищет по коду страны в верхнем регистре, затем по ключу `default`,
   * а при отсутствии совпадений возвращает `DEFAULT_MAP_PROVIDER` (`MapProvider.openStreetMap`).
   * @param countryCode optional ISO 3166-1 alpha-2 country code override / необязательный код страны ISO 3166-1 alpha-2
   * @returns resolved provider identifier / определённый идентификатор провайдера карт
   */
  static getProvider(countryCode?: string): MapProviderName {
    if (this.provider === undefined) {
      return DEFAULT_MAP_PROVIDER
    }

    if (isString(this.provider)) {
      return this.isProvider(this.provider) ? this.provider : DEFAULT_MAP_PROVIDER
    }

    const normalizedCountry = (countryCode ?? Geo.getCountry()).trim().toUpperCase()

    if (
      normalizedCountry
      && !isPrototypeKey(normalizedCountry)
      && Object.hasOwn(this.provider, normalizedCountry)
    ) {
      const countryProvider = this.provider[normalizedCountry]
      if (this.isProvider(countryProvider)) {
        return countryProvider
      }
    }

    if (Object.hasOwn(this.provider, DEFAULT_COUNTRY_KEY)) {
      const defaultProvider = this.provider[DEFAULT_COUNTRY_KEY]
      if (this.isProvider(defaultProvider)) {
        return defaultProvider
      }
    }

    return DEFAULT_MAP_PROVIDER
  }

  /**
   * Returns a defensive copy of the stored provider-specific options for the specified provider
   * (merging `customProviders[provider].options` with `providers[provider]` when both exist).
   *
   * Возвращает защитную копию сохранённых параметров конкретного провайдера
   * (объединяя `customProviders[provider].options` с `providers[provider]`, если заданы оба).
   * @param provider map provider identifier / идентификатор провайдера карт
   * @returns provider options copy or undefined / копия параметров провайдера или undefined
   */
  static getProviderOptions<Provider extends BuiltInMapProviderName>(
    provider: Provider
  ): MapProviderOptionsMap[Provider] | undefined
  static getProviderOptions(
    provider: MapProviderName
  ): CustomMapProviderOptions | undefined
  static getProviderOptions(
    provider: MapProviderName
  ): CustomMapProviderOptions | undefined {
    const normalizedProvider = this.normalizeProvider(provider)
    const customDefaultOptions = this.cloneSingleProviderOptions(
      this.getCustomProviderDefinition(normalizedProvider)?.options
    )
    const explicitOptions = this.cloneSingleProviderOptions(
      Object.hasOwn(this.providers, normalizedProvider) ? this.providers[normalizedProvider] : undefined
    )

    if (!customDefaultOptions && !explicitOptions) {
      return undefined
    }

    return {
      ...getObjectNoUndefined(customDefaultOptions),
      ...getObjectNoUndefined(explicitOptions)
    } as CustomMapProviderOptions
  }

  /**
   * Returns a defensive copy of the raw stored provider selection (single provider string or country map).
   *
   * Возвращает защитную копию сохранённого параметра выбора провайдера (строка или карта стран).
   * @returns stored provider selection or undefined / сохранённый выбор провайдера или undefined
   */
  static getProviderSelection(): MapProviderSelection | undefined {
    if (this.provider === undefined) {
      return undefined
    }

    if (isString(this.provider)) {
      return this.provider
    }

    return { ...this.provider }
  }

  /**
   * Returns the current monotonic configuration revision used by hooks to invalidate cached instances.
   *
   * Возвращает текущую ревизию конфигурации, используемую хуками для инвалидации кешированных экземпляров.
   * @returns revision number / номер ревизии
   */
  static getRevision(): number {
    return this.revision
  }

  /**
   * Returns a defensive copy of the configured declarative place normalization rule sets
   * (extracting rule sets from a custom `PlaceRules` instance when one was registered).
   *
   * Возвращает защитную копию настроенных декларативных наборов правил нормализации мест
   * (извлекая наборы из пользовательского экземпляра `PlaceRules`, если он был передан).
   * @returns array of place rule sets / массив наборов правил мест
   */
  static getRules(): readonly PlaceRuleSet<PlaceAbstract<unknown>>[] {
    if (this.placeRules) {
      return this.cloneRuleSets(this.placeRules.getRuleSets())
    }

    return this.cloneRuleSets(this.rules)
  }

  /**
   * Returns a defensive copy of the shared default map view options.
   *
   * Возвращает защитную копию общих параметров отображения карты по умолчанию.
   * @returns default view options or undefined / параметры карты по умолчанию или undefined
   */
  static getViewOptions(): MapViewOptions | undefined {
    return this.cloneViewOptions(this.viewOptions)
  }

  /**
   * Atomically validates and replaces the entire stored maps configuration.
   * Validates `customProviders` first so `provider` and `providers` may reference newly registered custom providers.
   * If validation fails, previously stored configuration remains unchanged.
   *
   * Атомарно проверяет и заменяет всю сохранённую конфигурацию карт.
   * Сначала проверяет `customProviders`, чтобы `provider` и `providers` могли ссылаться на новые пользовательские провайдеры.
   * При ошибке валидации предыдущая конфигурация остаётся неизменной.
   * @param options complete maps configuration / полная конфигурация карт
   * @returns `MapConfig` class reference for chaining / ссылка на класс `MapConfig` для цепочки вызовов
   */
  static set(options: MapsInitOptions = {}): typeof MapConfig {
    const validationErrorCenter = options.errorCenter ?? this.errorCenter ?? ErrorCenter.getItem()
    const nextCustomProviders = this.normalizeCustomProvidersInput(
      options.customProviders,
      validationErrorCenter
    )
    const nextProvider = options.provider !== undefined
      ? this.normalizeProviderSelection(options.provider, validationErrorCenter, nextCustomProviders)
      : undefined
    const nextProviders = this.cloneProvidersInput(
      options.providers,
      validationErrorCenter,
      nextCustomProviders
    )
    const nextLoaderOptions = this.cloneLoaderOptions(options.loaderOptions)
    const nextViewOptions = this.cloneViewOptions(options.viewOptions)
    const nextRulesState = this.normalizeRulesInput(options.rules, validationErrorCenter)

    this.configured = true
    this.customProviders = nextCustomProviders
    this.provider = nextProvider
    this.providers = nextProviders
    this.loaderOptions = nextLoaderOptions
    this.viewOptions = nextViewOptions
    this.rules = nextRulesState.rules
    this.placeRules = nextRulesState.placeRules
    this.errorCenter = options.errorCenter
    this.revision++

    return this
  }

  /**
   * Replaces all registered custom map provider definitions.
   *
   * Полностью заменяет все зарегистрированные пользовательские определения провайдеров карт.
   * @param customProviders registry of custom provider definitions / реестр пользовательских определений провайдеров
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setCustomProviders(customProviders?: MapCustomProvidersRegistry): typeof MapConfig {
    this.customProviders = this.normalizeCustomProvidersInput(customProviders)
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Sets or clears the custom `ErrorCenterInstance`.
   *
   * Устанавливает или сбрасывает пользовательский экземпляр `ErrorCenterInstance`.
   * @param errorCenter custom error center instance / пользовательский экземпляр центра ошибок
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setErrorCenter(errorCenter?: ErrorCenterInstance): typeof MapConfig {
    this.configured = true
    this.errorCenter = errorCenter
    this.revision++
    return this
  }

  /**
   * Sets or clears the shared base loader options applied to all providers.
   *
   * Устанавливает или очищает общие параметры загрузчика для всех провайдеров.
   * @param options base loader options / общие параметры загрузчика
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setLoaderOptions(options?: MapLoaderOptions): typeof MapConfig {
    this.configured = true
    this.loaderOptions = this.cloneLoaderOptions(options)
    this.revision++
    return this
  }

  /**
   * Sets the active map provider selection (a single provider identifier or a country-to-provider map).
   *
   * Устанавливает выбор активного провайдера карт (одно имя провайдера или карту стран).
   * @param provider single provider name, country map, or undefined to reset selection / имя провайдера, карта стран или undefined
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setProvider(provider?: MapProviderSelection): typeof MapConfig {
    const nextProvider = provider !== undefined
      ? this.normalizeProviderSelection(provider)
      : undefined

    this.configured = true
    this.provider = nextProvider
    this.revision++
    return this
  }

  /**
   * Adds or updates a provider mapping for a single country code (or `'default'`).
   * If a single global provider was previously set, it is preserved as `'default'` in the resulting country map.
   *
   * Добавляет или обновляет привязку провайдера для одного кода страны (или `'default'`).
   * Если ранее был задан один глобальный провайдер, он сохраняется в поле `'default'` новой карты стран.
   * @param countryCode ISO 3166-1 alpha-2 country code or `'default'` / код страны ISO 3166-1 alpha-2 или `'default'`
   * @param provider target map provider identifier / целевой идентификатор провайдера карт
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setProviderByCountry(
    countryCode: string,
    provider: MapProviderName
  ): typeof MapConfig {
    const normalizedProvider = this.normalizeProvider(provider)
    const normalizedKey = this.normalizeCountryKey(countryCode)

    if (!normalizedKey) {
      return this
    }

    const nextMap: Record<string, MapProviderName> = isString(this.provider)
      ? { [DEFAULT_COUNTRY_KEY]: this.provider }
      : { ...(this.provider ?? {}) }

    nextMap[normalizedKey] = normalizedProvider

    this.configured = true
    this.provider = nextMap
    this.revision++
    return this
  }

  /**
   * Sets or clears connection options for a single built-in or custom map provider.
   *
   * Устанавливает или очищает параметры подключения для одного встроенного или пользовательского провайдера карт.
   * @param provider map provider identifier / идентификатор провайдера карт
   * @param options provider-specific options or undefined to remove / параметры провайдера или undefined для удаления
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setProviderOptions<Provider extends MapProviderName>(
    provider: Provider,
    options?: MapProviderOptionsByProvider<Provider>
  ): typeof MapConfig {
    const normalizedProvider = this.normalizeProvider(provider)
    const nextProviders = { ...this.providers }

    if (options === undefined) {
      delete nextProviders[normalizedProvider]
    } else {
      const cloned = this.cloneSingleProviderOptions(options)
      if (cloned) {
        nextProviders[normalizedProvider] = cloned
      }
    }

    this.configured = true
    this.providers = nextProviders
    this.revision++
    return this
  }

  /**
   * Replaces all stored per-provider connection options.
   *
   * Полностью заменяет сохранённые параметры подключения всех провайдеров.
   * @param providers per-provider options map / карта параметров по провайдерам
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setProviders(providers?: MapProvidersOptions): typeof MapConfig {
    this.providers = this.cloneProvidersInput(providers)
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Sets place normalization rules shared across places services.
   * Accepts a `PlaceRules` instance (including custom subclasses), a single `PlaceRuleSet`,
   * an array of `PlaceRuleSet` items, or `undefined` to clear stored rules.
   *
   * Устанавливает правила нормализации мест для сервисов мест.
   * Принимает экземпляр `PlaceRules` (включая пользовательские подклассы), один `PlaceRuleSet`,
   * массив `PlaceRuleSet` или `undefined` для очистки.
   * @param rules place rules input or undefined / правила нормализации мест или undefined
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setRules(rules?: MapPlaceRulesInput): typeof MapConfig {
    const normalized = this.normalizeRulesInput(rules)

    this.configured = true
    this.rules = normalized.rules
    this.placeRules = normalized.placeRules
    this.revision++
    return this
  }

  /**
   * Sets or clears the shared default map view options merged into `useMapView`.
   *
   * Устанавливает или очищает общие параметры отображения карты для `useMapView`.
   * @param options default map view options / параметры карты по умолчанию
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static setViewOptions(options?: MapViewOptions): typeof MapConfig {
    this.configured = true
    this.viewOptions = this.cloneViewOptions(options)
    this.revision++
    return this
  }

  /**
   * Registers or replaces a single custom map provider definition.
   *
   * Регистрирует или заменяет одно пользовательское определение провайдера карт.
   * @param name custom provider identifier (or built-in provider name to override factories) / имя пользовательского провайдера (или встроенного для переопределения фабрик)
   * @param definition custom provider factory definition / описание фабрик провайдера
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static addCustomProvider(
    name: string,
    definition: MapCustomProviderDefinition
  ): typeof MapConfig {
    const normalizedName = this.normalizeCustomProviderName(name)
    const validatedDefinition = this.validateCustomProviderDefinition(normalizedName, definition)

    this.customProviders = {
      ...this.customProviders,
      [normalizedName]: validatedDefinition
    }
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Registers or replaces multiple custom map provider definitions atomically.
   *
   * Атомарно регистрирует или заменяет несколько пользовательских определений провайдеров карт.
   * @param customProviders registry of custom provider definitions / реестр пользовательских определений провайдеров
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static addCustomProviders(customProviders: MapCustomProvidersRegistry): typeof MapConfig {
    const normalized = this.normalizeCustomProvidersInput(customProviders)

    this.customProviders = {
      ...this.customProviders,
      ...normalized
    }
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Appends a single `PlaceRule` to the rule set for the specified `userCountryCode`
   * (or `'default'` / `'*'`), creating the country rule set if it does not yet exist.
   * Replaces any previously registered custom `PlaceRules` subclass with merged declarative rules.
   *
   * Добавляет одно правило `PlaceRule` в набор правил для указанной страны `userCountryCode`
   * (или `'default'` / `'*'`), создавая набор страны при его отсутствии.
   * Заменяет ранее зарегистрированный пользовательский подкласс `PlaceRules` объединёнными декларативными правилами.
   * @param userCountryCode ISO 3166-1 alpha-2 country code, `'default'`, or `'*'` / код страны пользователя, `'default'` или `'*'`
   * @param rule place normalization rule / правило нормализации места
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static addRule(
    userCountryCode: string,
    rule: PlaceRule<PlaceAbstract<unknown>>
  ): typeof MapConfig {
    const errorCenter = this.getErrorCenter()
    const normalizedCountry = this.normalizeRuleCountryKey(userCountryCode, errorCenter)

    if (!isObjectNotArray(rule)) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidRules',
        message: 'Place rule must be a plain object'
      })
    }

    const baseRules = this.getRules()
    this.rules = this.mergeRuleSets(baseRules, [
      {
        userCountryCode: normalizedCountry,
        rules: [rule]
      }
    ])
    this.placeRules = undefined
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Appends and merges one or more `PlaceRuleSet` definitions (or rule sets from a `PlaceRules` instance)
   * into the currently stored rules, merging entries that share the same `userCountryCode`.
   * Replaces any previously registered custom `PlaceRules` subclass with merged declarative rules.
   *
   * Добавляет и объединяет один или несколько наборов `PlaceRuleSet` (или наборы из экземпляра `PlaceRules`)
   * с уже сохранёнными правилами, объединяя записи с одинаковым `userCountryCode`.
   * Заменяет ранее зарегистрированный пользовательский подкласс `PlaceRules` объединёнными декларативными правилами.
   * @param rules rule set, array of rule sets, or `PlaceRules` instance / набор правил, массив наборов или экземпляр `PlaceRules`
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static addRules(rules: MapPlaceRulesInput): typeof MapConfig {
    const normalized = this.normalizeRulesInput(rules)

    if (normalized.rules.length === 0) {
      return this
    }

    const baseRules = this.getRules()
    this.rules = this.mergeRuleSets(baseRules, normalized.rules)
    this.placeRules = undefined
    this.configured = true
    this.revision++
    return this
  }

  /**
   * Unregisters a custom map provider definition by name.
   *
   * Удаляет регистрацию пользовательского определения провайдера карт по имени.
   * @param name custom provider identifier / идентификатор пользовательского провайдера
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static removeCustomProvider(name: string): typeof MapConfig {
    if (!isString(name)) {
      return this
    }

    const trimmed = name.trim()

    if (!trimmed || !this.isCustomProvider(trimmed)) {
      return this
    }

    const nextCustomProviders = { ...this.customProviders }
    delete nextCustomProviders[trimmed]

    this.customProviders = nextCustomProviders
    this.revision++
    return this
  }

  /**
   * Removes a country override (or `'default'`) from the country-to-provider map.
   * Does nothing when no country map is configured or the key is absent.
   *
   * Удаляет переопределение страны (или `'default'`) из карты соответствия стран и провайдеров.
   * Ничего не делает, если карта стран не задана или ключ отсутствует.
   * @param countryCode ISO 3166-1 alpha-2 country code or `'default'` / код страны ISO 3166-1 alpha-2 или `'default'`
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static removeProviderByCountry(countryCode: string): typeof MapConfig {
    if (!this.provider || isString(this.provider)) {
      return this
    }

    const normalizedKey = this.normalizeCountryKey(countryCode)

    if (!normalizedKey || !Object.hasOwn(this.provider, normalizedKey)) {
      return this
    }

    const nextMap: Record<string, MapProviderName> = { ...this.provider }
    delete nextMap[normalizedKey]

    this.provider = Object.keys(nextMap).length > 0 ? nextMap : undefined
    this.revision++
    return this
  }

  /**
   * Removes all stored place normalization rules for the specified `userCountryCode` (or `'default'` / `'*'`).
   * Does nothing when no matching rule set exists.
   * Replaces any previously registered custom `PlaceRules` subclass with remaining declarative rules.
   *
   * Удаляет все сохранённые правила нормализации мест для указанной страны `userCountryCode` (или `'default'` / `'*'`).
   * Ничего не делает, если подходящего набора правил нет.
   * Заменяет ранее зарегистрированный пользовательский подкласс `PlaceRules` оставшимися декларативными правилами.
   * @param userCountryCode ISO 3166-1 alpha-2 country code, `'default'`, or `'*'` / код страны пользователя, `'default'` или `'*'`
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static removeRulesByCountry(userCountryCode: string): typeof MapConfig {
    const normalizedKey = this.formatRuleCountryKey(userCountryCode)

    if (!normalizedKey) {
      return this
    }

    const currentRules = this.getRules()
    const nextRules = currentRules.filter(
      item => this.formatRuleCountryKey(item.userCountryCode) !== normalizedKey
    )

    if (nextRules.length === currentRules.length) {
      return this
    }

    this.rules = nextRules
    this.placeRules = undefined
    this.revision++
    return this
  }

  /**
   * Resets all stored configuration (including custom providers) back to uninitialized defaults and invalidates service caches.
   *
   * Сбрасывает всю сохранённую конфигурацию (включая пользовательские провайдеры) к начальному состоянию и инвалидирует кеш сервисов.
   * @returns `MapConfig` class reference / ссылка на класс `MapConfig`
   */
  static reset(): typeof MapConfig {
    this.configured = false
    this.provider = undefined
    this.providers = {}
    this.customProviders = {}
    this.loaderOptions = undefined
    this.viewOptions = undefined
    this.rules = []
    this.placeRules = undefined
    this.errorCenter = undefined
    this.revision++
    return this
  }

  /**
   * Validates and normalizes a provider identifier against built-in and registered custom providers.
   * Reports and throws an `ErrorCenterError` (`group: 'maps'`, `code: 'invalidProvider'`) on unknown values.
   *
   * Проверяет и нормализует идентификатор провайдера среди встроенных и зарегистрированных пользовательских провайдеров.
   * При неизвестном значении отправляет и выбрасывает `ErrorCenterError` (`group: 'maps'`, `code: 'invalidProvider'`).
   * @param provider candidate provider identifier / проверяемый идентификатор провайдера
   * @param errorCenter optional error center instance / необязательный экземпляр центра ошибок
   * @returns validated provider identifier / проверенный идентификатор провайдера
   */
  static normalizeProvider(
    provider: MapProviderName,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): MapProviderName {
    return this.normalizeProviderWithRegistry(provider, this.customProviders, errorCenter)
  }

  /**
   * Checks whether a value is a plain JavaScript object (`Object.prototype` or `null` prototype) rather than a class instance.
   *
   * Проверяет, является ли значение простым объектом (`Object.prototype` или `null`), а не экземпляром класса.
   * @param value candidate value / проверяемое значение
   * @returns true if plain object / true, если простой объект
   */
  protected static isPlainObject(value: unknown): value is Record<string, unknown> {
    if (!isObjectNotArray(value)) {
      return false
    }

    const prototype = Object.getPrototypeOf(value)
    return prototype === Object.prototype || prototype === null
  }

  /**
   * Safely retrieves a stored custom provider definition using own-property lookup.
   *
   * Безопасно возвращает сохранённое определение пользовательского провайдера через проверку собственного свойства.
   * @param name provider identifier / идентификатор провайдера
   * @returns stored definition or undefined / сохранённое определение или undefined
   */
  protected static getCustomProviderDefinition(name: string): MapCustomProviderDefinition | undefined {
    return this.isCustomProvider(name) ? this.customProviders[name] : undefined
  }

  /**
   * Returns a defensive copy of the shared base loader options.
   *
   * Возвращает защитную копию общих параметров загрузчика.
   * @returns cloned base loader options or undefined / копия общих параметров загрузчика или undefined
   */
  protected static getSharedLoaderOptions(): MapLoaderOptions | undefined {
    return this.cloneLoaderOptions(this.loaderOptions)
  }

  /**
   * Creates a defensive shallow copy of a `MapCustomProviderDefinition` including its nested `options`.
   *
   * Создаёт защитную копию `MapCustomProviderDefinition`, включая вложенное поле `options`.
   * @param definition source custom provider definition / исходное определение провайдера
   * @returns cloned definition / копия определения провайдера
   */
  protected static cloneCustomProviderDefinition(
    definition: MapCustomProviderDefinition
  ): MapCustomProviderDefinition {
    const clonedOptions = this.cloneSingleProviderOptions(definition.options) as CustomMapProviderOptions | undefined

    return {
      ...(clonedOptions ? { options: clonedOptions } : {}),
      ...(definition.createLoader ? { createLoader: definition.createLoader } : {}),
      ...(definition.createView ? { createView: definition.createView } : {}),
      ...(definition.createPlacesService ? { createPlacesService: definition.createPlacesService } : {})
    }
  }

  /**
   * Creates a defensive shallow copy of `MapLoaderOptions` without prototype keys.
   *
   * Создаёт защитную копию `MapLoaderOptions` без ключей прототипа.
   * @param options source loader options / исходные параметры загрузчика
   * @returns cloned loader options or undefined / копия параметров загрузчика или undefined
   */
  protected static cloneLoaderOptions(options?: MapLoaderOptions): MapLoaderOptions | undefined {
    if (!isObjectNotArray(options)) {
      return undefined
    }

    return getObjectNoUndefined(options) as MapLoaderOptions
  }

  /**
   * Recursively clones plain objects and arrays while stripping prototype keys and preserving class instances.
   *
   * Рекурсивно клонирует простые объекты и массивы, удаляя ключи прототипа и сохраняя экземпляры классов.
   * @param value source value / исходное значение
   * @param seen visited objects for cycle protection / посещённые объекты для защиты от циклов
   * @returns defensively cloned value / защитная копия значения
   */
  protected static cloneOptionValue(
    value: unknown,
    seen: WeakSet<object> = new WeakSet<object>()
  ): unknown {
    if (isArray(value)) {
      if (seen.has(value)) {
        return value
      }

      seen.add(value)
      return value.map(item => this.cloneOptionValue(item, seen))
    }

    if (this.isPlainObject(value)) {
      if (seen.has(value)) {
        return value
      }

      seen.add(value)
      const cloned: Record<string, unknown> = {}

      for (const [key, entryValue] of Object.entries(value)) {
        if (!isPrototypeKey(key) && entryValue !== undefined) {
          cloned[key] = this.cloneOptionValue(entryValue, seen)
        }
      }

      return cloned
    }

    return value
  }

  /**
   * Validates and clones incoming `MapProvidersOptions` into the internal provider map.
   *
   * Проверяет и клонирует входящие `MapProvidersOptions` во внутреннюю карту провайдеров.
   * @param providers source providers map / исходная карта параметров провайдеров
   * @param errorCenter error center for validation failures / центр ошибок для сообщений валидации
   * @param customRegistry active custom provider registry used for validation / реестр пользовательских провайдеров для валидации
   * @returns validated cloned provider map / проверенная копия карты провайдеров
   */
  protected static cloneProvidersInput(
    providers?: MapProvidersOptions,
    errorCenter: ErrorCenterInstance = this.getErrorCenter(),
    customRegistry: Record<string, MapCustomProviderDefinition> = this.customProviders
  ): Record<string, Record<string, unknown>> {
    const result: Record<string, Record<string, unknown>> = {}

    if (!isObjectNotArray(providers)) {
      return result
    }

    for (const [providerKey, providerOptions] of Object.entries(providers)) {
      if (isPrototypeKey(providerKey) || providerOptions === undefined) {
        continue
      }

      const normalizedProvider = this.normalizeProviderWithRegistry(
        providerKey,
        customRegistry,
        errorCenter
      )
      const cloned = this.cloneSingleProviderOptions(providerOptions)

      if (cloned) {
        result[normalizedProvider] = cloned
      }
    }

    return result
  }

  /**
   * Builds a defensive copy of all stored provider options typed as `MapProvidersOptions`.
   *
   * Создаёт защитную копию всех сохранённых параметров провайдеров в типе `MapProvidersOptions`.
   * @returns cloned `MapProvidersOptions` / копия `MapProvidersOptions`
   */
  protected static cloneProvidersOutput(): MapProvidersOptions {
    const result: Record<string, unknown> = {}

    for (const [providerKey, providerOptions] of Object.entries(this.providers)) {
      if (!isPrototypeKey(providerKey) && providerOptions !== undefined) {
        result[providerKey] = this.cloneSingleProviderOptions(providerOptions)
      }
    }

    return result as MapProvidersOptions
  }

  /**
   * Creates a defensive copy of a single `PlaceRule` including nested `override`, `polygon`, and array matchers.
   *
   * Создаёт защитную копию одного `PlaceRule`, включая вложенные `override`, `polygon` и массивы условий.
   * @param rule source place rule / исходное правило места
   * @returns cloned place rule / копия правила места
   */
  protected static cloneRule(
    rule: PlaceRule<PlaceAbstract<unknown>>
  ): PlaceRule<PlaceAbstract<unknown>> {
    const cloned: Record<string, unknown> = {}

    for (const [key, value] of Object.entries(rule)) {
      if (isPrototypeKey(key) || value === undefined) {
        continue
      }

      if (key === 'polygon' && isArray(value)) {
        cloned[key] = value.map(point => (
          this.isPlainObject(point) ? { ...point } : point
        ))
      } else if (key === 'override' && this.isPlainObject(value)) {
        cloned[key] = getObjectNoUndefined(value)
      } else if (isArray(value)) {
        cloned[key] = [...value]
      } else {
        cloned[key] = value
      }
    }

    return cloned as PlaceRule<PlaceAbstract<unknown>>
  }

  /**
   * Creates a defensive copy of a single `PlaceRuleSet`.
   *
   * Создаёт защитную копию одного `PlaceRuleSet`.
   * @param ruleSet source rule set / исходный набор правил
   * @returns cloned rule set / копия набора правил
   */
  protected static cloneRuleSet(
    ruleSet: PlaceRuleSet<PlaceAbstract<unknown>>
  ): PlaceRuleSet<PlaceAbstract<unknown>> {
    return {
      userCountryCode: this.formatRuleCountryKey(ruleSet.userCountryCode) ?? ruleSet.userCountryCode.trim(),
      ...(ruleSet.rules ? { rules: ruleSet.rules.map(rule => this.cloneRule(rule)) } : {}),
      ...(ruleSet.secondaryCountries
        ? {
            secondaryCountries: ruleSet.secondaryCountries.map(entry => this.cloneSecondaryCountry(entry))
          }
        : {})
    }
  }

  /**
   * Creates a defensive copy of an array of `PlaceRuleSet` items.
   *
   * Создаёт защитную копию массива наборов `PlaceRuleSet`.
   * @param ruleSets source rule sets / исходные наборы правил
   * @returns cloned rule sets / копия наборов правил
   */
  protected static cloneRuleSets(
    ruleSets: readonly PlaceRuleSet<PlaceAbstract<unknown>>[]
  ): PlaceRuleSet<PlaceAbstract<unknown>>[] {
    return ruleSets.map(ruleSet => this.cloneRuleSet(ruleSet))
  }

  /**
   * Creates a defensive copy of a secondary country rule entry.
   *
   * Создаёт защитную копию записи дополнительных стран для поиска.
   * @param entry source secondary countries entry / исходная запись дополнительных стран
   * @returns cloned entry / копия записи
   */
  protected static cloneSecondaryCountry(
    entry: NonNullable<PlaceRuleSet<PlaceAbstract<unknown>>['secondaryCountries']>[number]
  ): NonNullable<PlaceRuleSet<PlaceAbstract<unknown>>['secondaryCountries']>[number] {
    return {
      countryCode: isString(entry.countryCode) || entry.countryCode instanceof RegExp
        ? entry.countryCode
        : [...entry.countryCode],
      secondaryCountryCodes: [...entry.secondaryCountryCodes]
    }
  }

  /**
   * Deeply clones a single provider's options record (including nested arrays and plain objects) without prototype keys,
   * preserving non-plain class instances (such as `URL`, `Headers`, or custom clients).
   *
   * Глубоко клонирует объект параметров одного провайдера (включая вложенные массивы и простые объекты) без ключей прототипа,
   * сохраняя экземпляры классов (например, `URL`, `Headers` или пользовательские клиенты).
   * @param options provider options record / объект параметров провайдера
   * @returns cloned options record or undefined / копия параметров или undefined
   */
  protected static cloneSingleProviderOptions(
    options: unknown
  ): Record<string, unknown> | undefined {
    if (!isObjectNotArray(options)) {
      return undefined
    }

    const seen = new WeakSet<object>([options])
    const cloned: Record<string, unknown> = {}

    for (const [key, value] of Object.entries(options)) {
      if (isPrototypeKey(key) || value === undefined) {
        continue
      }

      cloned[key] = this.cloneOptionValue(value, seen)
    }

    return cloned
  }

  /**
   * Creates a defensive copy of `MapViewOptions` including nested `center` and `controls`.
   *
   * Создаёт защитную копию `MapViewOptions`, включая вложенные `center` и `controls`.
   * @param options source map view options / исходные параметры карты
   * @returns cloned view options or undefined / копия параметров карты или undefined
   */
  protected static cloneViewOptions(options?: MapViewOptions): MapViewOptions | undefined {
    if (!isObjectNotArray(options)) {
      return undefined
    }

    const cleaned = getObjectNoUndefined(options) as MapViewOptions

    return {
      ...cleaned,
      ...(isObjectNotArray(cleaned.center) ? { center: { ...cleaned.center } } : {}),
      ...(isObjectNotArray(cleaned.controls) ? { controls: getObjectNoUndefined(cleaned.controls) } : {})
    }
  }

  /**
   * Formats a rule country key (`'default'`, `'*'`, or uppercase ISO 3166-1 alpha-2) without throwing.
   *
   * Форматирует ключ страны правила (`'default'`, `'*'` или ISO-код в верхнем регистре) без выброса исключения.
   * @param countryCode raw country code / исходный код страны
   * @returns formatted key or undefined / отформатированный ключ или undefined
   */
  protected static formatRuleCountryKey(countryCode: string): string | undefined {
    if (!isString(countryCode)) {
      return undefined
    }

    const trimmed = countryCode.trim()

    if (!trimmed || isPrototypeKey(trimmed)) {
      return undefined
    }

    if (trimmed === '*') {
      return '*'
    }

    if (trimmed.toLowerCase() === DEFAULT_COUNTRY_KEY) {
      return DEFAULT_COUNTRY_KEY
    }

    const uppercased = trimmed.toUpperCase()
    return isPrototypeKey(uppercased) ? undefined : uppercased
  }

  /**
   * Merges incoming `PlaceRuleSet` entries into base rule sets by normalized `userCountryCode`.
   *
   * Объединяет входящие наборы `PlaceRuleSet` с базовыми по нормализованному `userCountryCode`.
   * @param baseRules existing rule sets / существующие наборы правил
   * @param incomingRules incoming rule sets / добавляемые наборы правил
   * @returns merged rule sets / объединённый массив наборов правил
   */
  protected static mergeRuleSets(
    baseRules: readonly PlaceRuleSet<PlaceAbstract<unknown>>[],
    incomingRules: readonly PlaceRuleSet<PlaceAbstract<unknown>>[]
  ): PlaceRuleSet<PlaceAbstract<unknown>>[] {
    const merged = this.cloneRuleSets(baseRules)

    for (const incoming of incomingRules) {
      const incomingKey = this.formatRuleCountryKey(incoming.userCountryCode) ?? incoming.userCountryCode
      const existingIndex = merged.findIndex(
        item => (this.formatRuleCountryKey(item.userCountryCode) ?? item.userCountryCode) === incomingKey
      )

      if (existingIndex === -1) {
        merged.push(this.cloneRuleSet(incoming))
        continue
      }

      const existing = merged[existingIndex]
      const combinedRules = [
        ...(existing.rules ?? []),
        ...(incoming.rules ?? []).map(rule => this.cloneRule(rule))
      ]
      const combinedSecondary = [
        ...(existing.secondaryCountries ?? []),
        ...(incoming.secondaryCountries ?? []).map(entry => this.cloneSecondaryCountry(entry))
      ]

      merged[existingIndex] = {
        userCountryCode: existing.userCountryCode,
        ...(combinedRules.length > 0 ? { rules: combinedRules } : {}),
        ...(combinedSecondary.length > 0 ? { secondaryCountries: combinedSecondary } : {})
      }
    }

    return merged
  }

  /**
   * Normalizes a country code key into `'default'` or uppercase ISO 3166-1 alpha-2, rejecting empty or prototype keys.
   *
   * Нормализует ключ страны в `'default'` или верхний регистр ISO 3166-1 alpha-2, отбрасывая пустые и небезопасные ключи.
   * @param countryCode raw country code or `'default'` / исходный код страны или `'default'`
   * @returns normalized key or undefined / нормализованный ключ или undefined
   */
  protected static normalizeCountryKey(countryCode: string): string | undefined {
    if (!isString(countryCode)) {
      return undefined
    }

    const trimmed = countryCode.trim()

    if (!trimmed || isPrototypeKey(trimmed)) {
      return undefined
    }

    if (trimmed.toLowerCase() === DEFAULT_COUNTRY_KEY) {
      return DEFAULT_COUNTRY_KEY
    }

    const uppercased = trimmed.toUpperCase()
    return isPrototypeKey(uppercased) ? undefined : uppercased
  }

  /**
   * Validates and trims a custom provider identifier, rejecting empty strings and prototype pollution keys.
   *
   * Проверяет и нормализует имя пользовательского провайдера, отклоняя пустые строки и небезопасные ключи прототипа.
   * @param name candidate provider name / проверяемое имя провайдера
   * @param errorCenter error center for validation failures / центр ошибок для сообщений валидации
   * @returns validated trimmed provider name / проверенное имя провайдера
   */
  protected static normalizeCustomProviderName(
    name: string,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): string {
    const trimmed = isString(name) ? name.trim() : ''

    if (!trimmed || isPrototypeKey(trimmed)) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidCustomProvider',
        message: `Invalid custom map provider name "${String(name)}"`
      })
    }

    return trimmed
  }

  /**
   * Validates and clones an incoming `MapCustomProvidersRegistry`.
   *
   * Проверяет и клонирует входящий реестр `MapCustomProvidersRegistry`.
   * @param customProviders registry input / входной реестр провайдеров
   * @param errorCenter error center for validation failures / центр ошибок для сообщений валидации
   * @returns validated custom provider map / проверенная карта пользовательских провайдеров
   */
  protected static normalizeCustomProvidersInput(
    customProviders?: MapCustomProvidersRegistry,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): Record<string, MapCustomProviderDefinition> {
    const result: Record<string, MapCustomProviderDefinition> = {}

    if (customProviders === undefined) {
      return result
    }

    if (!isObjectNotArray(customProviders)) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidCustomProvider',
        message: 'Custom map providers registry must be a plain object'
      })
    }

    for (const [rawName, definition] of Object.entries(customProviders)) {
      if (isPrototypeKey(rawName) || definition === undefined) {
        continue
      }

      const normalizedName = this.normalizeCustomProviderName(rawName, errorCenter)
      result[normalizedName] = this.validateCustomProviderDefinition(
        normalizedName,
        definition,
        errorCenter
      )
    }

    return result
  }

  /**
   * Validates and normalizes a `MapProviderSelection` (either a single provider string or a country map).
   *
   * Проверяет и нормализует `MapProviderSelection` (одну строку провайдера или карту стран).
   * @param selection provider selection input / входной параметр выбора провайдера
   * @param errorCenter error center for validation failures / центр ошибок для сообщений валидации
   * @param customRegistry active custom provider registry used for validation / реестр пользовательских провайдеров для валидации
   * @returns normalized provider or country map / нормализованный провайдер или карта стран
   */
  protected static normalizeProviderSelection(
    selection: MapProviderSelection,
    errorCenter: ErrorCenterInstance = this.getErrorCenter(),
    customRegistry: Record<string, MapCustomProviderDefinition> = this.customProviders
  ): MapProviderName | Record<string, MapProviderName> {
    if (isString(selection)) {
      return this.normalizeProviderWithRegistry(selection, customRegistry, errorCenter)
    }

    if (!isObjectNotArray(selection)) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidProvider',
        message: 'Map provider configuration must be a provider name or a country-to-provider map'
      })
    }

    const normalizedMap: Record<string, MapProviderName> = {}

    for (const [rawKey, rawProvider] of Object.entries(selection as MapProviderByCountry)) {
      if (rawProvider === undefined) {
        continue
      }

      const normalizedKey = this.normalizeCountryKey(rawKey)

      if (!normalizedKey) {
        continue
      }

      normalizedMap[normalizedKey] = this.normalizeProviderWithRegistry(
        rawProvider,
        customRegistry,
        errorCenter
      )
    }

    return normalizedMap
  }

  /**
   * Validates a provider identifier against built-in providers and a specific custom provider registry.
   *
   * Проверяет идентификатор провайдера среди встроенных провайдеров и указанного реестра пользовательских провайдеров.
   * @param provider candidate provider identifier / проверяемый идентификатор провайдера
   * @param customRegistry custom provider registry / реестр пользовательских провайдеров
   * @param errorCenter error center instance / экземпляр центра ошибок
   * @returns validated provider identifier / проверенный идентификатор провайдера
   */
  protected static normalizeProviderWithRegistry(
    provider: MapProviderName,
    customRegistry: Record<string, MapCustomProviderDefinition>,
    errorCenter: ErrorCenterInstance
  ): MapProviderName {
    if (this.isBuiltInProvider(provider)) {
      return provider
    }

    if (isString(provider) && !isPrototypeKey(provider) && Object.hasOwn(customRegistry, provider)) {
      return provider
    }

    return new ErrorCenterThrowInstance(errorCenter).on({
      group: 'maps',
      code: 'invalidProvider',
      message: `Unsupported map provider "${String(provider)}"`
    })
  }

  /**
   * Validates and formats a rule country key, throwing `ErrorCenterError` (`code: 'invalidRules'`) on invalid input.
   *
   * Проверяет и форматирует ключ страны правила, выбрасывая `ErrorCenterError` (`code: 'invalidRules'`) при ошибке.
   * @param countryCode candidate country code / проверяемый код страны
   * @param errorCenter error center instance / экземпляр центра ошибок
   * @returns validated key / проверенный ключ
   */
  protected static normalizeRuleCountryKey(
    countryCode: string,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): string {
    const formatted = this.formatRuleCountryKey(countryCode)

    if (!formatted) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidRules',
        message: `Invalid place rule userCountryCode "${String(countryCode)}"`
      })
    }

    return formatted
  }

  /**
   * Validates and normalizes `MapPlaceRulesInput` into stored `rules` and optional custom `placeRules` instance.
   *
   * Проверяет и нормализует `MapPlaceRulesInput` в сохранённый массив `rules` и необязательный экземпляр `placeRules`.
   * @param input raw rules input / входные правила
   * @param errorCenter error center for validation failures / центр ошибок для сообщений валидации
   * @returns normalized rules state / нормализованное состояние правил
   */
  protected static normalizeRulesInput(
    input?: MapPlaceRulesInput,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): {
    readonly placeRules?: PlaceRulesContract<PlaceAbstract<unknown>>
    readonly rules: PlaceRuleSet<PlaceAbstract<unknown>>[]
  } {
    if (input === undefined) {
      return {
        placeRules: undefined,
        rules: []
      }
    }

    if (this.isPlaceRulesContract(input)) {
      return {
        placeRules: input,
        rules: this.cloneRuleSets(input.getRuleSets())
      }
    }

    if (isArray(input)) {
      const normalized = input.map(item => this.validateRuleSet(item, errorCenter))
      return {
        placeRules: undefined,
        rules: normalized
      }
    }

    if (isObjectNotArray(input)) {
      return {
        placeRules: undefined,
        rules: [this.validateRuleSet(input, errorCenter)]
      }
    }

    return new ErrorCenterThrowInstance(errorCenter).on({
      group: 'maps',
      code: 'invalidRules',
      message: 'Map place rules must be a PlaceRules instance, a PlaceRuleSet object, or an array of PlaceRuleSet items'
    })
  }

  /**
   * Validates a custom provider definition, ensuring it is an object with at least one valid factory function.
   *
   * Проверяет определение пользовательского провайдера, убеждаясь, что это объект с хотя бы одной функцией-фабрикой.
   * @param name validated provider name / проверенное имя провайдера
   * @param definition candidate definition / проверяемое определение
   * @param errorCenter error center instance / экземпляр центра ошибок
   * @returns cloned validated definition / клонированное проверенное определение
   */
  protected static validateCustomProviderDefinition(
    name: string,
    definition: MapCustomProviderDefinition,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): MapCustomProviderDefinition {
    const thrower = new ErrorCenterThrowInstance(errorCenter)

    if (!isObjectNotArray(definition)) {
      return thrower.on({
        group: 'maps',
        code: 'invalidCustomProvider',
        message: `Custom map provider "${name}" definition must be an object`
      })
    }

    const hasValidLoader = definition.createLoader === undefined || isFunction(definition.createLoader)
    const hasValidView = definition.createView === undefined || isFunction(definition.createView)
    const hasValidPlaces = definition.createPlacesService === undefined || isFunction(definition.createPlacesService)

    if (!hasValidLoader || !hasValidView || !hasValidPlaces) {
      return thrower.on({
        group: 'maps',
        code: 'invalidCustomProvider',
        message: `Custom map provider "${name}" factories must be functions`
      })
    }

    if (!definition.createLoader && !definition.createView && !definition.createPlacesService) {
      return thrower.on({
        group: 'maps',
        code: 'invalidCustomProvider',
        message: `Custom map provider "${name}" must provide at least one factory (createLoader, createView, or createPlacesService)`
      })
    }

    return this.cloneCustomProviderDefinition(definition)
  }

  /**
   * Validates a single `PlaceRuleSet` definition and returns a defensive copy.
   *
   * Проверяет одно описание `PlaceRuleSet` и возвращает его защитную копию.
   * @param ruleSet candidate rule set / проверяемый набор правил
   * @param errorCenter error center instance / экземпляр центра ошибок
   * @returns validated cloned rule set / проверенная копия набора правил
   */
  protected static validateRuleSet(
    ruleSet: unknown,
    errorCenter: ErrorCenterInstance = this.getErrorCenter()
  ): PlaceRuleSet<PlaceAbstract<unknown>> {
    if (!isObjectNotArray(ruleSet)) {
      return new ErrorCenterThrowInstance(errorCenter).on({
        group: 'maps',
        code: 'invalidRules',
        message: 'Each place rule set must be a plain object with userCountryCode'
      })
    }

    const candidate = ruleSet as Partial<PlaceRuleSet<PlaceAbstract<unknown>>>
    const normalizedCountry = this.normalizeRuleCountryKey(
      candidate.userCountryCode as string,
      errorCenter
    )

    if (candidate.rules !== undefined) {
      if (!isArray(candidate.rules)) {
        return new ErrorCenterThrowInstance(errorCenter).on({
          group: 'maps',
          code: 'invalidRules',
          message: `Place rule set for "${normalizedCountry}" must provide "rules" as an array`
        })
      }

      for (const rule of candidate.rules) {
        if (!isObjectNotArray(rule)) {
          return new ErrorCenterThrowInstance(errorCenter).on({
            group: 'maps',
            code: 'invalidRules',
            message: `Each place rule for "${normalizedCountry}" must be a plain object`
          })
        }
      }
    }

    if (candidate.secondaryCountries !== undefined) {
      if (!isArray(candidate.secondaryCountries)) {
        return new ErrorCenterThrowInstance(errorCenter).on({
          group: 'maps',
          code: 'invalidRules',
          message: `Place rule set for "${normalizedCountry}" must provide "secondaryCountries" as an array`
        })
      }

      for (const entry of candidate.secondaryCountries) {
        if (!isObjectNotArray(entry) || !isArray(entry.secondaryCountryCodes)) {
          return new ErrorCenterThrowInstance(errorCenter).on({
            group: 'maps',
            code: 'invalidRules',
            message: `Each secondaryCountries entry for "${normalizedCountry}" must be an object with a "secondaryCountryCodes" array`
          })
        }
      }
    }

    return this.cloneRuleSet({
      userCountryCode: normalizedCountry,
      ...(candidate.rules ? { rules: candidate.rules } : {}),
      ...(candidate.secondaryCountries ? { secondaryCountries: candidate.secondaryCountries } : {})
    })
  }
}
