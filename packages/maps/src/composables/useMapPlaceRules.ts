import { ServerStorage, toArray } from '@dxtmisha/functional-basic'

import { MapConfig } from '../classes/MapConfig'
import { PlaceRules } from '../classes/abstract/PlaceRules'
import type { PlaceAbstract } from '../classes/abstract/PlaceAbstract'
import type { MapPlaceRulesInput, PlaceRulesContract } from '../types/mapsConfigTypes'
import type { PlaceRuleSet } from '../types/mapsTypes'

/** ServerStorage key for cached place rules / Ключ ServerStorage для кеша правил нормализации мест */
const MAPS_PLACE_RULES_CACHE_KEY = '__ui:maps-place-rules-cache__'

/** Internal cache entry for default PlaceRules / Внутренняя структура кеша PlaceRules */
interface MapPlaceRulesCache {
  /** Configuration revision at cache creation / Ревизия конфигурации при создании кеша */
  revision: number
  /** Cached PlaceRulesContract instance / Кешированный экземпляр PlaceRulesContract */
  instance: PlaceRulesContract<PlaceAbstract<unknown>>
}

/**
 * Resolves the active default `PlaceRulesContract` instance from `MapConfig`
 * (returning the registered custom `PlaceRules` / `PlaceRulesContract` instance when present, or creating a `PlaceRules` from stored rule sets).
 *
 * Возвращает активный экземпляр `PlaceRulesContract` из `MapConfig`
 * (возвращая зарегистрированный пользовательский экземпляр `PlaceRules` / `PlaceRulesContract` или создавая `PlaceRules` из сохранённых наборов).
 * @returns resolved `PlaceRulesContract` instance / экземпляр `PlaceRulesContract`
 */
function resolveConfiguredPlaceRules(): PlaceRulesContract<PlaceAbstract<unknown>> {
  return MapConfig.getPlaceRules() ?? new PlaceRules<unknown, PlaceAbstract<unknown>>()
}

/**
 * Returns a `PlaceRulesContract` instance initialized with the rules stored in `MapConfig`
 * (preserving custom `PlaceRules` subclasses or contract objects passed to `initMaps` / `MapConfig.setRules`),
 * or initialized from an explicit `rules` override (`PlaceRules` / `PlaceRulesContract`, single `PlaceRuleSet`, or array of rule sets).
 * Default instances are cached per request/session in `ServerStorage` and invalidated when `MapConfig` changes.
 *
 * Возвращает экземпляр `PlaceRulesContract` с правилами нормализации мест из `MapConfig`
 * (сохраняя пользовательские подклассы `PlaceRules` и реализации контракта, переданные в `initMaps` / `MapConfig.setRules`),
 * либо с явно переданным переопределением `rules` (`PlaceRules` / `PlaceRulesContract`, один `PlaceRuleSet` или массив наборов).
 * Экземпляры по умолчанию кешируются в `ServerStorage` и сбрасываются при изменении `MapConfig`.
 * @param rules optional custom rules override (`PlaceRules` / `PlaceRulesContract`, single `PlaceRuleSet`, or array) / необязательные пользовательские правила, переопределяющие `MapConfig`
 * @returns `PlaceRulesContract` instance / экземпляр `PlaceRulesContract`
 */
export function useMapPlaceRules(): PlaceRulesContract<PlaceAbstract<unknown>>
export function useMapPlaceRules<
  RawPlace,
  Place extends PlaceAbstract<RawPlace>
>(
  rules: PlaceRulesContract<Place> | PlaceRuleSet<Place> | readonly PlaceRuleSet<Place>[]
): PlaceRulesContract<Place>
export function useMapPlaceRules(
  rules?: MapPlaceRulesInput
): PlaceRulesContract<PlaceAbstract<unknown>>
export function useMapPlaceRules<
  RawPlace = unknown,
  Place extends PlaceAbstract<RawPlace> = PlaceAbstract<RawPlace>
>(
  rules?: PlaceRulesContract<Place> | PlaceRuleSet<Place> | readonly PlaceRuleSet<Place>[]
): PlaceRulesContract<Place> | PlaceRulesContract<PlaceAbstract<unknown>> {
  if (rules !== undefined) {
    if (MapConfig.isPlaceRulesContract<Place>(rules)) {
      return rules
    }

    return new PlaceRules<RawPlace, Place>(toArray(rules))
  }

  const currentRevision = MapConfig.getRevision()
  const cache = ServerStorage.get<MapPlaceRulesCache>(
    MAPS_PLACE_RULES_CACHE_KEY,
    () => ({
      revision: currentRevision,
      instance: resolveConfiguredPlaceRules()
    }),
    false,
    false
  )

  if (cache.revision !== currentRevision) {
    cache.instance = resolveConfiguredPlaceRules()
    cache.revision = currentRevision
  }

  return cache.instance
}
