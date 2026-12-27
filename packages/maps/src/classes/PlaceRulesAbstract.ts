import { Geo, isFunction, toArray } from '@dxtmisha/functional-basic'

import type { PlaceAbstract } from './PlaceAbstract'
import type {
  MapsCoordinates,
  PlaceRule,
  PlaceRuleMatch,
  PlaceRuleSet
} from '../types/mapsTypes'

/**
 * Normalizes places by project rules, for example to rename a region returned by the provider.
 * The rules are chosen by the current country of the user. The first matching rule wins.
 * Conditions are checked against the place in a neutral language, changes go to the original one.
 *
 * Приводит места к правилам проекта, например переименовывает область, полученную от провайдера.
 * Набор правил выбирается по текущей стране пользователя. Применяется первое подходящее правило.
 * Условия проверяются по месту на нейтральном языке, изменения вносятся в исходное.
 */
export abstract class PlaceRulesAbstract<T, Place extends PlaceAbstract<T>> {
  /**
   * Constructor
   * @param ruleSets rules by the country of the user / правила по странам пользователя
   */
  constructor(
    protected readonly ruleSets: readonly PlaceRuleSet<Place>[] = []
  ) {
  }

  /**
   * Returns the country and the additional countries that have to be searched with it.
   *
   * Возвращает страну и дополнительные страны, в которых нужно искать вместе с ней.
   * @param countryCode requested country / запрошенная страна
   * @returns list of country codes / список кодов стран
   */
  getSecondaryCountryCodes(countryCode: string): string[] {
    const secondary = this.getRuleSet()
      ?.secondaryCountries
      ?.find(item => this.isMatch(item.countryCode, countryCode))

    return [countryCode, ...secondary?.secondaryCountryCodes ?? []]
  }

  /**
   * Applies the first matching rule to a place.
   *
   * Применяет к месту первое подходящее правило.
   * @param place place to change / изменяемое место
   * @returns the same place / то же место
   */
  async apply(place: Place): Promise<Place> {
    const rules = this.getRuleSet()?.rules

    if (rules?.length && place.is()) {
      const neutralPlace = await this.getNeutralPlace(place)

      for (const rule of rules) {
        if (await this.isRuleMatched(rule, neutralPlace)) {
          this.applyOverride(rule, place)
          break
        }
      }
    }

    return place
  }

  /**
   * Applies the rules to a list of places and drops empty ones.
   *
   * Применяет правила к списку мест и отбрасывает пустые.
   * @param places list of places / список мест
   * @returns list of places with data / список мест с данными
   */
  async applyList(places: readonly Place[]): Promise<Place[]> {
    return Promise.all(
      places
        .filter(place => place.is())
        .map(place => this.apply(place))
    )
  }

  /**
   * Checks whether a point is inside a polygon. Must return false if it cannot be checked.
   *
   * Проверяет, находится ли точка в многоугольнике. Если проверить нельзя, должен вернуть false.
   * @param coordinates point / точка
   * @param polygon vertices of the polygon / вершины многоугольника
   */
  protected abstract isInPolygon(
    coordinates: MapsCoordinates,
    polygon: readonly MapsCoordinates[]
  ): Promise<boolean>

  /**
   * Compares a value with a condition. A missing condition matches everything.
   *
   * Сравнивает значение с условием. Отсутствующее условие подходит для любого значения.
   * @param match condition / условие
   * @param value checked value / проверяемое значение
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
   * Checks all conditions of a rule. The expensive polygon check runs last.
   *
   * Проверяет все условия правила. Затратная проверка многоугольника выполняется последней.
   * @param rule checked rule / проверяемое правило
   * @param place place in a neutral language / место на нейтральном языке
   */
  protected async isRuleMatched(rule: PlaceRule<Place>, place: Place): Promise<boolean> {
    if (
      !this.isMatch(rule.country, place.getCountry())
      || !this.isMatch(rule.countryCode, place.getCountryCode())
      || !this.isMatch(rule.region, place.getRegion())
      || !this.isMatch(rule.city, place.getCity())
      || rule.verify?.(place) === false
    ) {
      return false
    }

    if (rule.polygon) {
      const coordinates = place.getCoordinates()
      return coordinates !== undefined && this.isInPolygon(coordinates, rule.polygon)
    }

    return true
  }

  /**
   * Returns the place in a neutral language.
   *
   * Возвращает место на нейтральном языке.
   * @param place original place / исходное место
   */
  protected abstract getNeutralPlace(place: Place): Promise<Place>

  /**
   * Returns the rules for the current country of the user.
   *
   * Возвращает правила для текущей страны пользователя.
   * @returns rule set / набор правил
   */
  protected getRuleSet(): PlaceRuleSet<Place> | undefined {
    const country = Geo.getCountry()
    return this.ruleSets.find(item => item.userCountryCode === country)
  }

  /**
   * Writes the new values of a rule into a place.
   *
   * Записывает в место новые значения из правила.
   * @param rule matched rule / подошедшее правило
   * @param place changed place / изменяемое место
   */
  protected applyOverride(rule: PlaceRule<Place>, place: Place): void {
    const override = rule.override

    if (isFunction(override)) {
      override(place)
    } else if (override) {
      // The country name is set after the code, so an explicit name wins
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
    }
  }
}
