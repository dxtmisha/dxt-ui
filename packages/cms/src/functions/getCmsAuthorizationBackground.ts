import {
  Geo,
  type GeoClimate,
  type GeoRegion,
  type GeoSeason
} from '@dxtmisha/functional-basic'

import authorizationBackground from '../assets/authorization-background.svg'

import type {
  CmsLandscapeBiome,
  CmsLandscapeKey
} from '../types/cmsLandscapeTypes'

type LandscapeLoader = () => Promise<{ default: string }>

const LANDSCAPE_LOADERS: Record<CmsLandscapeKey, LandscapeLoader> = {
  'africa-savanna-autumn': () => import('../assets/landscapes/africa-savanna-autumn.svg'),
  'africa-savanna-spring': () => import('../assets/landscapes/africa-savanna-spring.svg'),
  'africa-savanna-summer': () => import('../assets/landscapes/africa-savanna-summer.svg'),
  'africa-savanna-winter': () => import('../assets/landscapes/africa-savanna-winter.svg'),

  'asia-temperate-autumn': () => import('../assets/landscapes/asia-temperate-autumn.svg'),
  'asia-temperate-spring': () => import('../assets/landscapes/asia-temperate-spring.svg'),
  'asia-temperate-summer': () => import('../assets/landscapes/asia-temperate-summer.svg'),
  'asia-temperate-winter': () => import('../assets/landscapes/asia-temperate-winter.svg'),

  'asia-tropical-autumn': () => import('../assets/landscapes/asia-tropical-autumn.svg'),
  'asia-tropical-spring': () => import('../assets/landscapes/asia-tropical-spring.svg'),
  'asia-tropical-summer': () => import('../assets/landscapes/asia-tropical-summer.svg'),
  'asia-tropical-winter': () => import('../assets/landscapes/asia-tropical-winter.svg'),

  'europe-mediterranean-autumn': () => import('../assets/landscapes/europe-mediterranean-autumn.svg'),
  'europe-mediterranean-spring': () => import('../assets/landscapes/europe-mediterranean-spring.svg'),
  'europe-mediterranean-summer': () => import('../assets/landscapes/europe-mediterranean-summer.svg'),
  'europe-mediterranean-winter': () => import('../assets/landscapes/europe-mediterranean-winter.svg'),

  'europe-temperate-autumn': () => import('../assets/landscapes/europe-temperate-autumn.svg'),
  'europe-temperate-spring': () => import('../assets/landscapes/europe-temperate-spring.svg'),
  'europe-temperate-summer': () => import('../assets/landscapes/europe-temperate-summer.svg'),
  'europe-temperate-winter': () => import('../assets/landscapes/europe-temperate-winter.svg'),

  'middle-east-arid-autumn': () => import('../assets/landscapes/middle-east-arid-autumn.svg'),
  'middle-east-arid-spring': () => import('../assets/landscapes/middle-east-arid-spring.svg'),
  'middle-east-arid-summer': () => import('../assets/landscapes/middle-east-arid-summer.svg'),
  'middle-east-arid-winter': () => import('../assets/landscapes/middle-east-arid-winter.svg'),

  'north-america-autumn': () => import('../assets/landscapes/north-america-autumn.svg'),
  'north-america-spring': () => import('../assets/landscapes/north-america-spring.svg'),
  'north-america-summer': () => import('../assets/landscapes/north-america-summer.svg'),
  'north-america-winter': () => import('../assets/landscapes/north-america-winter.svg'),

  'oceania-autumn': () => import('../assets/landscapes/oceania-autumn.svg'),
  'oceania-spring': () => import('../assets/landscapes/oceania-spring.svg'),
  'oceania-summer': () => import('../assets/landscapes/oceania-summer.svg'),
  'oceania-winter': () => import('../assets/landscapes/oceania-winter.svg'),

  'polar-autumn': () => import('../assets/landscapes/polar-autumn.svg'),
  'polar-spring': () => import('../assets/landscapes/polar-spring.svg'),
  'polar-summer': () => import('../assets/landscapes/polar-summer.svg'),
  'polar-winter': () => import('../assets/landscapes/polar-winter.svg'),

  'south-america-autumn': () => import('../assets/landscapes/south-america-autumn.svg'),
  'south-america-spring': () => import('../assets/landscapes/south-america-spring.svg'),
  'south-america-summer': () => import('../assets/landscapes/south-america-summer.svg'),
  'south-america-winter': () => import('../assets/landscapes/south-america-winter.svg')
}

/**
 * Resolves the landscape biome from geographic region and climatic belt.
 *
 * Определяет биом пейзажа по географическому региону и климатическому поясу.
 * @param region geographic region (defaults to `Geo.getRegion()`) / географический регион (по умолчанию `Geo.getRegion()`)
 * @param climate climatic belt (defaults to `Geo.getClimate()`) / климатический пояс (по умолчанию `Geo.getClimate()`)
 * @returns matching landscape biome / подходящий биом пейзажа
 */
export function getCmsLandscapeBiome(
  region: GeoRegion = Geo.getRegion(),
  climate: GeoClimate = Geo.getClimate()
): CmsLandscapeBiome {
  if (climate === 'polar' || region === 'antarctica') {
    return 'polar'
  }

  if (climate === 'arid' || region === 'middle-east') {
    return 'middle-east-arid'
  }

  if (region === 'asia') {
    return climate === 'equatorial' || climate === 'tropical'
      ? 'asia-tropical'
      : 'asia-temperate'
  }

  if (region === 'europe') {
    return climate === 'subtropical'
      ? 'europe-mediterranean'
      : 'europe-temperate'
  }

  if (region === 'africa') {
    return 'africa-savanna'
  }

  if (region === 'north-america') {
    return 'north-america'
  }

  if (region === 'south-america') {
    return 'south-america'
  }

  if (region === 'oceania') {
    return 'oceania'
  }

  return 'europe-temperate'
}

/**
 * Builds the landscape asset key combining biome and season for the current country and date.
 *
 * Формирует ключ пейзажа из биома и сезона для текущей страны и даты.
 * @param date reference date (defaults to current date) / дата для расчёта сезона (по умолчанию текущая)
 * @param region optional region override / опциональное переопределение региона
 * @param climate optional climate override / опциональное переопределение климата
 * @param season optional season override / опциональное переопределение сезона
 * @returns landscape key (`<biome>-<season>`) / ключ пейзажа (`<biome>-<season>`)
 */
export function getCmsLandscapeKey(
  date?: Date,
  region: GeoRegion = Geo.getRegion(),
  climate: GeoClimate = Geo.getClimate(),
  season: GeoSeason = Geo.getSeason(date)
): CmsLandscapeKey {
  return `${getCmsLandscapeBiome(region, climate)}-${season}`
}

/**
 * Lazily loads the vector landscape background matching the current `Geo` region, climate, and season.
 *
 * Лениво загружает векторный пейзажный фон, соответствующий текущему региону, климату и сезону `Geo`.
 * @param date optional reference date / опциональная дата для расчёта сезона
 * @returns resolved SVG URL or data URI / URL или data URI загруженного SVG
 */
export async function getCmsAuthorizationBackground(date?: Date): Promise<string> {
  const key = getCmsLandscapeKey(date)
  const loader = LANDSCAPE_LOADERS[key]

  if (!loader) {
    return authorizationBackground
  }

  const module = await loader()
  return module.default || authorizationBackground
}
