import {
  ErrorCenter,
  isArray,
  isFilled,
  isObjectNotArray,
  isString,
  type ListRecord
} from '@dxtmisha/functional'
import {
  MapConfig,
  type MapPlaceData,
  type MapPlaceRulesInput,
  type MapProviderName,
  type PlaceAbstract,
  type PlaceAutocompleteOptions,
  type PlacesServiceContract,
  type PlaceSuggestion,
  type PlaceType,
  useMapPlacesService
} from '@dxtmisha/maps'

import type { InputPlacePropsBasic } from './props'

/**
 * Service adapter for InputPlace.
 * Resolves the map places service, composes hidden prefix queries, extracts typed field values,
 * builds fallback MapPlaceData snapshots, and converts suggestions to Menu list records.
 *
 * Сервисный адаптер для InputPlace.
 * Разрешает сервис поиска мест, формирует запросы со скрытыми префиксами, извлекает типизированные значения,
 * создаёт резервные снимки MapPlaceData и преобразует подсказки в записи списка Menu.
 */
export class InputPlaceService {
  /**
   * Checks whether a value is a structured MapPlaceData object.
   *
   * Проверяет, является ли значение структурированным объектом MapPlaceData.
   * @param value candidate value / проверяемое значение
   * @returns true if value matches MapPlaceData shape / true, если значение имеет структуру MapPlaceData
   */
  static isPlaceData(value: unknown): value is MapPlaceData {
    return isObjectNotArray(value)
      && 'formattedAddress' in value
      && 'country' in value
      && 'city' in value
      && isString(value.formattedAddress)
      && isString(value.country)
      && isString(value.city)
  }

  /**
   * Memoized places service cache for explicit `rules` overrides /
   * Кеш мемоизированного сервиса мест для явных переопределений `rules`
   */
  protected cachedRulesService?: {
    readonly revision: number
    readonly rules: MapPlaceRulesInput
    readonly provider?: MapProviderName
    readonly providerCountryCode?: string
    readonly language?: string
    readonly service: PlacesServiceContract
  }

  /**
   * Constructor for InputPlaceService.
   *
   * Конструктор для InputPlaceService.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<InputPlacePropsBasic>
  ) {}

  /**
   * Returns active target place type.
   *
   * Возвращает активный тип искомого места.
   * @returns resolved PlaceType / определённый тип места
   */
  getPlaceType(): PlaceType {
    return this.props.placeType ?? 'city'
  }

  /**
   * Builds provider autocomplete options from component props.
   *
   * Формирует параметры автодополнения провайдера из свойств компонента.
   * @returns autocomplete options / параметры автодополнения
   */
  buildAutocompleteOptions(): PlaceAutocompleteOptions {
    return {
      ...(isFilled(this.props.countryCode) ? { countryCode: this.props.countryCode } : {}),
      ...(this.props.strict !== false ? { type: this.getPlaceType() } : {}),
      ...(isFilled(this.props.city) ? { city: this.props.city } : {}),
      ...(this.props.limit !== undefined ? { limit: this.props.limit } : {}),
      ...(isFilled(this.props.language) ? { language: this.props.language } : {}),
      ...(this.props.near ? { near: this.props.near } : {}),
      ...(this.props.radius !== undefined ? { radius: this.props.radius } : {}),
      ...(this.props.bounds ? { bounds: this.props.bounds } : {})
    }
  }

  /**
   * Composes the outgoing server query by prepending hidden context props (`queryPrefix`, `country`,
   * `region`, `city`, `district`, `street`) to the user's visible input without duplicating segments
   * already present in the input text.
   *
   * Формирует исходящий запрос на сервер, добавляя скрытые префиксы (`queryPrefix`, `country`,
   * `region`, `city`, `district`, `street`) к видимому вводу пользователя без дублирования уже введённых частей.
   * @param visibleQuery visible text entered by the user / видимый текст, введённый пользователем
   * @returns composed query string sent to the places service / сформированная строка запроса для сервиса мест
   */
  buildServerQuery(visibleQuery: string): string {
    const trimmedQuery = visibleQuery.trim()

    if (!trimmedQuery) {
      return ''
    }

    const separator = this.props.querySeparator ?? ', '
    const lowerQuery = trimmedQuery.toLowerCase()
    const hiddenParts = this.getHiddenPrefixParts()
    const uniqueParts: string[] = []
    const seen = new Set<string>()

    for (const part of hiddenParts) {
      const normalized = part.trim()

      if (!normalized) {
        continue
      }

      const lowerPart = normalized.toLowerCase()

      if (seen.has(lowerPart) || lowerQuery.includes(lowerPart)) {
        continue
      }

      seen.add(lowerPart)
      uniqueParts.push(normalized)
    }

    uniqueParts.push(trimmedQuery)

    return uniqueParts.join(separator)
  }

  /**
   * Synthesizes a fallback `MapPlaceData` snapshot from a suggestion and configured hidden context
   * when full place details are disabled or unavailable.
   *
   * Формирует резервный снимок `MapPlaceData` из подсказки и скрытого контекста,
   * когда загрузка полных данных отключена или недоступна.
   * @param suggestion selected autocomplete suggestion / выбранная подсказка автодополнения
   * @returns fallback place data snapshot / резервный снимок данных места
   */
  createFallbackData(suggestion: PlaceSuggestion): MapPlaceData {
    const placeType = this.getPlaceType()
    const primary = this.extractValueFromSuggestion(suggestion, placeType)

    return {
      id: suggestion.id,
      name: suggestion.title || primary,
      formattedAddress: suggestion.fullText || suggestion.title || primary,
      country: placeType === 'country' ? primary : (this.props.country ?? ''),
      countryCode: this.props.countryCode ?? '',
      region: placeType === 'region' ? primary : (this.props.region ?? ''),
      city: placeType === 'city' ? primary : (this.props.city ?? ''),
      district: placeType === 'district' ? primary : (this.props.district ?? ''),
      street: placeType === 'street' ? primary : (this.props.street ?? ''),
      houseNumber: '',
      postalCode: '',
      ...(suggestion.coordinates ? { coordinates: suggestion.coordinates } : {}),
      types: suggestion.types ?? []
    }
  }

  /**
   * Extracts the specific string value corresponding to `placeType` from a `MapPlaceData` snapshot.
   *
   * Извлекает конкретное строковое значение, соответствующее `placeType`, из снимка `MapPlaceData`.
   * @param data place data snapshot / снимок данных о месте
   * @param placeType optional place type override / необязательное переопределение типа места
   * @returns extracted display/specific value / извлечённое строковое значение
   */
  extractValueFromData(
    data: MapPlaceData,
    placeType: PlaceType = this.getPlaceType()
  ): string {
    switch (placeType) {
      case 'country':
        return data.country || data.name || data.formattedAddress
      case 'region':
        return data.region || data.name || data.formattedAddress
      case 'city':
        return data.city || data.name || data.formattedAddress
      case 'district':
        return data.district || data.name || data.formattedAddress
      case 'street':
        return data.street || data.name || data.formattedAddress
      case 'address': {
        if (data.formattedAddress) {
          return data.formattedAddress
        }

        const streetLine = [data.street, data.houseNumber].filter(Boolean).join(' ')
        return streetLine || data.name || data.city
      }
      case 'pointOfInterest':
        return data.name || data.formattedAddress
    }
  }

  /**
   * Extracts the specific string value corresponding to `placeType` from an autocomplete suggestion.
   *
   * Извлекает конкретное строковое значение, соответствующее `placeType`, из подсказки автодополнения.
   * @param suggestion autocomplete suggestion / подсказка автодополнения
   * @param placeType optional place type override / необязательное переопределение типа места
   * @returns extracted string value / извлечённое строковое значение
   */
  extractValueFromSuggestion(
    suggestion: PlaceSuggestion,
    placeType: PlaceType = this.getPlaceType()
  ): string {
    if (placeType === 'address') {
      return suggestion.fullText || suggestion.title
    }

    return suggestion.title || suggestion.fullText
  }

  /**
   * Normalizes a loaded `PlaceAbstract` model into a `MapPlaceData` snapshot, falling back to
   * suggestion data when the provider returns an empty place.
   *
   * Нормализует загруженную модель `PlaceAbstract` в снимок `MapPlaceData`, используя данные подсказки
   * при пустом ответе провайдера.
   * @param place loaded place model / загруженная модель места
   * @param suggestion optional source suggestion / необязательная исходная подсказка
   * @returns normalized place data / нормализованный снимок данных места
   */
  resolvePlaceData(
    place?: PlaceAbstract<unknown>,
    suggestion?: PlaceSuggestion
  ): MapPlaceData | undefined {
    if (place && place.hasData()) {
      const snapshot = place.toJSON()

      if (suggestion) {
        return {
          ...snapshot,
          id: snapshot.id || suggestion.id,
          name: snapshot.name || suggestion.title,
          formattedAddress: snapshot.formattedAddress || suggestion.fullText || suggestion.title,
          coordinates: snapshot.coordinates ?? suggestion.coordinates
        }
      }

      return snapshot
    }

    if (suggestion) {
      return this.createFallbackData(suggestion)
    }

    return undefined
  }

  /**
   * Resolves the active map places service from explicit `placesService` prop or `useMapPlacesService`.
   * Memoizes the created service when `rules` is specified so repeated keystrokes reuse the same instance
   * until `rules`, `provider`, `providerCountryCode`, `language`, or `MapConfig` revision changes.
   *
   * Возвращает активный сервис поиска мест из пропа `placesService` или через `useMapPlacesService`.
   * Мемоизирует созданный сервис при передаче `rules`, чтобы повторные запросы переиспользовали экземпляр
   * до изменения `rules`, `provider`, `providerCountryCode`, `language` или ревизии `MapConfig`.
   * @returns places service contract or undefined / контракт сервиса мест или undefined
   */
  resolveService(): PlacesServiceContract | undefined {
    if (this.props.placesService) {
      return this.props.placesService
    }

    const rules = this.props.rules
    const provider = this.props.provider
    const providerCountryCode = this.props.providerCountryCode
    const language = this.props.language

    if (rules !== undefined) {
      const revision = MapConfig.getRevision()

      if (
        this.cachedRulesService
        && this.cachedRulesService.revision === revision
        && this.cachedRulesService.rules === rules
        && this.cachedRulesService.provider === provider
        && this.cachedRulesService.providerCountryCode === providerCountryCode
        && this.cachedRulesService.language === language
      ) {
        return this.cachedRulesService.service
      }

      try {
        const service = useMapPlacesService({
          provider,
          countryCode: providerCountryCode,
          rules
        })

        this.cachedRulesService = {
          revision,
          rules,
          provider,
          providerCountryCode,
          language,
          service
        }

        return service
      } catch (error) {
        ErrorCenter.on({
          group: 'maps',
          code: 'placesServiceResolve',
          details: error
        })

        return undefined
      }
    }

    this.cachedRulesService = undefined

    try {
      return useMapPlacesService({
        provider,
        countryCode: providerCountryCode
      })
    } catch (error) {
      ErrorCenter.on({
        group: 'maps',
        code: 'placesServiceResolve',
        details: error
      })

      return undefined
    }
  }

  /**
   * Converts autocomplete suggestions into a Menu-compatible `ListRecord`.
   *
   * Преобразует подсказки автодополнения в список `ListRecord`, совместимый с Menu.
   * @param suggestions autocomplete suggestions / подсказки автодополнения
   * @returns menu list record / список элементов меню
   */
  toMenuList(suggestions: readonly PlaceSuggestion[]): ListRecord {
    return suggestions.map(suggestion => ({
      index: suggestion.id,
      label: suggestion.title || suggestion.fullText,
      ...(suggestion.subtitle ? { description: suggestion.subtitle } : {}),
      value: suggestion.id,
      detail: {
        suggestion
      }
    }))
  }

  /**
   * Collects ordered hidden context prefix segments from props.
   *
   * Собирает упорядоченный список скрытых префиксов контекста из свойств компонента.
   * @returns array of hidden prefix segments / массив скрытых сегментов префикса
   */
  protected getHiddenPrefixParts(): string[] {
    const parts: string[] = []
    const prefix = this.props.queryPrefix

    if (isArray(prefix)) {
      for (const item of prefix) {
        if (isString(item) && item.trim()) {
          parts.push(item)
        }
      }
    } else if (isString(prefix) && prefix.trim()) {
      parts.push(prefix)
    }

    const contextFields = [
      this.props.country,
      this.props.region,
      this.props.city,
      this.props.district,
      this.props.street
    ]

    for (const field of contextFields) {
      if (isString(field) && field.trim()) {
        parts.push(field)
      }
    }

    return parts
  }
}
