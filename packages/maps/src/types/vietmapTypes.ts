import type { MapLoaderOptions } from './mapsTypes'

/** Loader options for Vietmap (Vietnam) / Параметры загрузчика Vietmap (Вьетнам) */
export interface VietmapLoaderOptions extends MapLoaderOptions {
  /** Vietmap API key / Ключ API Vietmap */
  readonly apiKey: string
  /** Optional Vietmap REST API base URL / Необязательный базовый URL REST API Vietmap */
  readonly restUrl?: string
}

/** Administrative boundary entry returned by Vietmap / Элемент административного деления Vietmap */
export interface VietmapBoundaryItem {
  readonly type?: number
  readonly id?: number
  readonly name?: string
  readonly prefix?: string
  readonly full_name?: string
}

/** Raw place result returned by Vietmap API v3 / Сырой объект места от Vietmap API v3 */
export interface VietmapRawPlace {
  readonly ref_id?: string
  readonly name?: string
  readonly display?: string
  readonly address?: string
  readonly hs_num?: string
  readonly street?: string
  readonly ward?: string
  readonly district?: string
  readonly city?: string
  readonly lat?: number
  readonly lng?: number
  readonly distance?: number
  readonly categories?: readonly string[]
  readonly boundaries?: readonly VietmapBoundaryItem[]
}
