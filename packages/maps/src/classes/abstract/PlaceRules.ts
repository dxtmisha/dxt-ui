import { Geo, isFunction, toArray } from '@dxtmisha/functional-basic'

import { isPointInPolygon } from '../../functions/isPointInPolygon'
import type { PlaceAbstract } from './PlaceAbstract'
import type {
  PlaceRule,
  PlaceRuleMatch,
  PlaceRuleSet
} from '../../types/mapsTypes'

/**
 * Normalizes places using declarative project rules (for example renaming regions or handling disputed territories).
 * Rules are selected by the current user country; the first matching rule wins.
 * Polygon matching is performed purely in TypeScript so rules work uniformly across all map providers.
 *
 * Нормализует места по декларативным правилам проекта (например, переименование регионов).
 * Набор правил выбирается по текущей стране пользователя; применяется первое подходящее правило.
 * Проверка вхождения в многоугольник выполняется на чистом TypeScript и работает со всеми провайдерами.
 */
export class PlaceRules<RawPlace, Place extends PlaceAbstract<RawPlace>> {
  /**
   * Constructor
   * @param ruleSets rule sets grouped by user country / наборы правил по странам пользователя
   */
  constructor(
    protected readonly ruleSets: readonly PlaceRuleSet<Place>[] = []
  ) {
  }

  /**
   * Returns the requested country code plus any secondary country codes configured for it.
   *
   * Возвращает запрошенный код страны и дополнительные страны для совместного поиска.
   * @param countryCode requested ISO 3166-1 alpha-2 code / запрошенный код страны
   * @returns combined list of country codes / объединённый список кодов стран
   */
  getSecondaryCountryCodes(countryCode: string): string[] {
    const normalizedCode = countryCode.toUpperCase()
    const secondary = this.getRuleSet()
      ?.secondaryCountries
      ?.find(item => this.isMatch(item.countryCode, normalizedCode))

    return [normalizedCode, ...(secondary?.secondaryCountryCodes ?? []).map(code => code.toUpperCase())]
  }

  /**
   * Applies the first matching rule to a place.
   *
   * Применяет первое подходящее правило к месту.
   * @param place target place / целевое место
   * @param resolveNeutralPlace optional loader returning the place in a neutral language / загрузчик места на нейтральном языке
   * @returns the same place instance / тот же экземпляр места
   */
  async apply(
    place: Place,
    resolveNeutralPlace?: (place: Place) => Promise<Place>
  ): Promise<Place> {
    const rules = this.getRuleSet()?.rules

    if (rules?.length && place.hasData()) {
      const target = resolveNeutralPlace ? await resolveNeutralPlace(place) : place

      for (const rule of rules) {
        if (this.isRuleMatched(rule, target)) {
          this.applyOverride(rule, place)
          break
        }
      }
    }

    return place
  }

  /**
   * Applies rules to a list of places and drops empty entries.
   *
   * Применяет правила к списку мест и отбрасывает пустые элементы.
   * @param places list of places / список мест
   * @param resolveNeutralPlace optional loader returning each place in a neutral language / загрузчик места на нейтральном языке
   * @returns filtered list of places with data / отфильтрованный список мест с данными
   */
  async applyList(
    places: readonly Place[],
    resolveNeutralPlace?: (place: Place) => Promise<Place>
  ): Promise<Place[]> {
    return Promise.all(
      places
        .filter(place => place.hasData())
        .map(place => this.apply(place, resolveNeutralPlace))
    )
  }

  /**
   * Compares a field value against a rule matcher. Undefined matches everything.
   *
   * Сравнивает значение поля с условием правила. `undefined` подходит для любого значения.
   * @param match condition / условие
   * @param value field value / значение поля
   * @returns true if matched / true, если условие выполнено
   */
  protected isMatch(match: PlaceRuleMatch | undefined, value: string): boolean {
    if (match === undefined) {
      return true
    }

    if (match instanceof RegExp) {
      return value.search(match) !== -1
    }

    return (toArray(match) as string[]).includes(value)
  }

  /**
   * Evaluates all conditions of a rule.
   *
   * Проверяет все условия правила.
   * @param rule checked rule / проверяемое правило
   * @param place place evaluated against the rule / проверяемое место
   * @returns true if every condition matches / true, если все условия совпали
   */
  protected isRuleMatched(rule: PlaceRule<Place>, place: Place): boolean {
    if (
      !this.isMatch(rule.country, place.getCountry())
      || !this.isMatch(rule.countryCode, place.getCountryCode())
      || !this.isMatch(rule.region, place.getRegion())
      || !this.isMatch(rule.city, place.getCity())
      || !this.isMatch(rule.district, place.getDistrict())
      || !this.isMatch(rule.postalCode, place.getPostalCode())
      || rule.verify?.(place) === false
    ) {
      return false
    }

    if (rule.polygon) {
      const coordinates = place.getCoordinates()
      return coordinates !== undefined && isPointInPolygon(coordinates, rule.polygon)
    }

    return true
  }

  /**
   * Returns the rule set matching the current user country.
   *
   * Возвращает набор правил для текущей страны пользователя.
   * @returns rule set or undefined / набор правил или undefined
   */
  protected getRuleSet(): PlaceRuleSet<Place> | undefined {
    const country = Geo.getCountry().toUpperCase()
    return this.ruleSets.find(item => item.userCountryCode.toUpperCase() === country)
  }

  /**
   * Applies field overrides or a custom override callback to a place.
   *
   * Применяет переопределения полей или пользовательскую функцию к месту.
   * @param rule matched rule / сработавшее правило
   * @param place target place / целевое место
   */
  protected applyOverride(rule: PlaceRule<Place>, place: Place): void {
    const override = rule.override

    if (isFunction(override)) {
      override(place)
      return
    }

    if (!override) {
      return
    }

    // Apply countryName after countryCode so an explicit name takes precedence
    if (override.countryCode !== undefined) {
      place.setCountryCode(override.countryCode)
    }

    if (override.country !== undefined) {
      place.setCountry(override.country)
    }

    if (override.region !== undefined) {
      place.setRegion(override.region)
    }

    if (override.city !== undefined) {
      place.setCity(override.city)
    }

    if (override.district !== undefined) {
      place.setDistrict(override.district)
    }

    if (override.street !== undefined) {
      place.setStreet(override.street)
    }

    if (override.houseNumber !== undefined) {
      place.setHouseNumber(override.houseNumber)
    }

    if (override.postalCode !== undefined) {
      place.setPostalCode(override.postalCode)
    }

    if (override.formattedAddress !== undefined) {
      place.setFormattedAddress(override.formattedAddress)
    }
  }
}
