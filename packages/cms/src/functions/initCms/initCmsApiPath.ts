import { CmsApiPath } from '../../classes/CmsApiPath'

import type { CmsApiPathList } from '../../types/cmsApiPathTypes'

/**
 * Initializes CMS API path configuration by applying optional base path and endpoint overrides to `CmsApiPath`.
 *
 * Инициализирует конфигурацию путей CMS API, применяя необязательные переопределения базового пути и карты конечных точек в `CmsApiPath`.
 * @param apiBasePath Optional base CMS API path prefix / Необязательный базовый префикс пути CMS API
 * @param apiPathList Optional endpoint code-to-URL overrides / Необязательные переопределения карты URL конечных точек
 */
export function initCmsApiPath(
  apiBasePath?: string,
  apiPathList?: Readonly<CmsApiPathList>
): void {
  if (apiBasePath !== undefined) {
    CmsApiPath.setBasePath(apiBasePath)
  }

  if (apiPathList) {
    CmsApiPath.setList(apiPathList)
  }
}
