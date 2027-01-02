/** Default CMS API base path, relative to the `Api` base URL (`/api/`) / Базовый путь CMS API по умолчанию, относительно базового URL `Api` (`/api/`) */
export const DEFAULT_CMS_BASE_PATH = 'cms'

/**
 * Map of CMS API endpoint codes to relative or absolute URLs /
 * Карта соответствия кодов конечных точек CMS API их относительным или абсолютным URL
 */
export type CmsApiPathList = Record<string, string>
