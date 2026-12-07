import { isString } from '@dxtmisha/functional-basic'

import { CMS_NITRO_DEFAULT_BASE_PATH } from '../types/cmsNitroTypes'

/**
 * Normalizes a base URL path prefix for CMS API routes.
 *
 * Нормализует базовый префикс URL для API-маршрутов CMS.
 * @param basePath Raw base path option / Исходное значение базового пути
 * @returns Normalized path prefix without duplicate or trailing slashes (empty string for root `/`) / Нормализованный префикс пути без дублирующихся и завершающих слэшей (пустая строка для корня `/`)
 */
export function resolveCmsBasePath(basePath?: string | null): string {
  if (!isString(basePath)) {
    return CMS_NITRO_DEFAULT_BASE_PATH
  }

  const trimmed = basePath.trim()
  if (trimmed.length === 0) {
    return CMS_NITRO_DEFAULT_BASE_PATH
  }

  const segments = trimmed.split('/').filter(Boolean)
  return segments.length > 0 ? `/${segments.join('/')}` : ''
}
