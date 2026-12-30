import { MapConfig } from '../classes/MapConfig'
import type { MapsInitOptions } from '../types/mapsConfigTypes'

/**
 * Initializes global maps configuration for `@dxtmisha/maps`.
 * Accepts a single map provider name or a country-to-provider map (`{ default, VN, RU, CN, ... }`),
 * per-provider connection options, custom provider factory definitions (`customProviders`),
 * shared loader and view defaults, place normalization rules (`PlaceRules` instance, single `PlaceRuleSet`, or array),
 * and error center.
 *
 * Инициализирует глобальную конфигурацию карт `@dxtmisha/maps`.
 * Принимает имя одного провайдера или карту соответствия стран и провайдеров (`{ default, VN, RU, CN, ... }`),
 * параметры подключения провайдеров, пользовательские определения провайдеров (`customProviders`),
 * общие настройки загрузчика и карты, правила нормализации мест (`PlaceRules`, один `PlaceRuleSet` или массив)
 * и центр ошибок.
 * @param options Maps initialization configuration / Параметры инициализации карт
 * @returns `MapConfig` class reference / Ссылка на класс `MapConfig`
 */
export function initMaps(options: MapsInitOptions = {}): typeof MapConfig {
  return MapConfig.set(options)
}
