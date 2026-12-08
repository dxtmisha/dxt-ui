import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS external storage operations / Имя группы ошибок для операций внешнего хранилища CMS */
export const CMS_STORAGE_ERROR_GROUP = 'cms-storage'

/**
 * Error cause definitions for CMS external storage providers.
 *
 * Список описаний причин ошибок для провайдеров внешнего хранилища CMS.
 */
export const cmsStorageErrorCauseList: ErrorCenterCauseList = [
  // Storage provider configuration is missing or invalid / Отсутствует или некорректна конфигурация провайдера хранилища
  {
    group: CMS_STORAGE_ERROR_GROUP,
    code: 'config',
    label: 'Storage Configuration Error',
    message: 'Invalid or incomplete storage provider configuration.'
  },
  // Failed to read an entry from external storage / Ошибка чтения записи из внешнего хранилища
  {
    group: CMS_STORAGE_ERROR_GROUP,
    code: 'read',
    label: 'Storage Read Error',
    message: 'Failed to read value from external storage.'
  },
  // Failed to write an entry to external storage / Ошибка записи значения во внешнее хранилище
  {
    group: CMS_STORAGE_ERROR_GROUP,
    code: 'write',
    label: 'Storage Write Error',
    message: 'Failed to write value to external storage.'
  },
  // Failed to remove an entry from external storage / Ошибка удаления записи из внешнего хранилища
  {
    group: CMS_STORAGE_ERROR_GROUP,
    code: 'remove',
    label: 'Storage Remove Error',
    message: 'Failed to remove value from external storage.'
  },
  // Failed to clear entries from external storage / Ошибка очистки записей во внешнем хранилище
  {
    group: CMS_STORAGE_ERROR_GROUP,
    code: 'clear',
    label: 'Storage Clear Error',
    message: 'Failed to clear entries from external storage.'
  }
]
