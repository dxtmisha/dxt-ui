import type { GeoSeason } from '@dxtmisha/functional-basic'

/** Landscape biome identifier for CMS backgrounds / Идентификатор биома пейзажа для фонов CMS */
export type CmsLandscapeBiome
  = 'africa-savanna'
    | 'asia-temperate'
    | 'asia-tropical'
    | 'europe-mediterranean'
    | 'europe-temperate'
    | 'middle-east-arid'
    | 'north-america'
    | 'oceania'
    | 'polar'
    | 'south-america'

/** Full landscape key combining biome and season / Полный ключ пейзажа из биома и сезона */
export type CmsLandscapeKey = `${CmsLandscapeBiome}-${GeoSeason}`
