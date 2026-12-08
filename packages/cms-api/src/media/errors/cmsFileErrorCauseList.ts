import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS file storage operations / Имя группы ошибок для операций файлового хранилища CMS */
export const CMS_FILE_ERROR_GROUP = 'cms-file'

/**
 * Error cause definitions for CMS file storage providers.
 *
 * Список описаний причин ошибок для провайдеров файлового хранилища CMS.
 */
export const cmsFileErrorCauseList: ErrorCenterCauseList = [
  // File storage provider configuration is missing or invalid / Отсутствует или некорректна конфигурация провайдера файлового хранилища
  {
    group: CMS_FILE_ERROR_GROUP,
    code: 'config',
    label: 'File Storage Configuration Error',
    message: 'Invalid or incomplete file storage provider configuration.'
  },
  // Failed to add or upload a file to external storage / Ошибка добавления или загрузки файла во внешнее хранилище
  {
    group: CMS_FILE_ERROR_GROUP,
    code: 'add',
    label: 'File Upload Error',
    message: 'Failed to store file in external storage.'
  },
  // Failed to resolve a file URL or identifier from external storage / Ошибка получения ссылки или идентификатора файла из внешнего хранилища
  {
    group: CMS_FILE_ERROR_GROUP,
    code: 'get',
    label: 'File Resolve Error',
    message: 'Failed to resolve file from external storage.'
  },
  // Failed to remove a file from external storage / Ошибка удаления файла из внешнего хранилища
  {
    group: CMS_FILE_ERROR_GROUP,
    code: 'remove',
    label: 'File Remove Error',
    message: 'Failed to remove file from external storage.'
  }
]
