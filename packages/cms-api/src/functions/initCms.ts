import { CmsPassword } from '../classes/CmsPassword'
import { useCmsDb } from '../composables/useCmsDb'
import { registerCmsErrorCauses } from './registerCmsErrorCauses'
import { seedCmsDatabase } from './seed/seedCmsDatabase'
import type {
  CmsInitOptions,
  CmsSeedResult
} from '../types/cmsDbTypes'

/**
 * Initializes CMS runtime infrastructure: registers error causes, applies custom database/password settings, and seeds default CMS database records idempotently.
 *
 * Инициализирует инфраструктуру CMS: регистрирует описания ошибок, применяет пользовательские настройки БД и паролей и идемпотентно заполняет стандартные записи базы данных CMS.
 * @param options Optional initialization configuration / Необязательные параметры инициализации
 * @returns Seeded created origins, permissions, roles, and administrator user / Результаты инициализации записей базы данных CMS
 */
export async function initCms(
  options: CmsInitOptions = {}
): Promise<CmsSeedResult> {
  registerCmsErrorCauses(options.errorCenter, options.causes)

  if (options.password) {
    CmsPassword.init(options.password.hash, options.password.verify)
  }

  if (options.connectionString !== undefined) {
    useCmsDb().setCmsDbConnectionString(options.connectionString)
  }

  const database = options.database ?? useCmsDb().getCmsDb()

  return await seedCmsDatabase(database)
}
