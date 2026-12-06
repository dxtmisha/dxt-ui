import { CmsAuth } from '../classes/auth/CmsAuth'
import { CmsFile } from '../classes/CmsFile'
import { CmsPassword } from '../classes/CmsPassword'
import { CmsStorage } from '../classes/CmsStorage'
import { useCmsDb } from '../composables/useCmsDb'
import { registerCmsErrorCauses } from './registerCmsErrorCauses'
import { seedCmsDatabase } from './seed/seedCmsDatabase'
import type {
  CmsInitOptions,
  CmsSeedResult
} from '../types/cmsDbTypes'

/**
 * Initializes CMS runtime infrastructure: registers error causes, applies custom database/password/file/storage/auth settings, and seeds default CMS database records idempotently.
 *
 * Инициализирует инфраструктуру CMS: регистрирует описания ошибок, применяет пользовательские настройки БД, паролей, файлов, хранилища и аутентификации и идемпотентно заполняет стандартные записи базы данных CMS.
 * @param options Optional initialization configuration / Необязательные параметры инициализации
 * @returns Seeded created origins, permissions, roles, and administrator user / Результаты инициализации записей базы данных CMS
 */
export async function initCms(
  options: CmsInitOptions = {}
): Promise<CmsSeedResult> {
  // Error causes / Регистрация описаний ошибок CMS
  registerCmsErrorCauses(options.errorCenter, options.causes)

  // Password hashing and verification / Провайдер хэширования и проверки паролей
  if (options.password) {
    CmsPassword.init(options.password.hash, options.password.verify)
  }

  // File storage provider (S3, R2, local disk) / Провайдер файлового хранилища (S3, R2, локальный диск)
  if (options.file) {
    CmsFile.init(
      options.file.add,
      options.file.remove,
      options.file.get
    )
  }

  // Key-value storage provider (Redis, KV, in-memory) / Провайдер KV-хранилища (Redis, KV, in-memory)
  if (options.storage) {
    CmsStorage.init(
      options.storage.get,
      options.storage.set,
      options.storage.remove,
      options.storage.clear
    )
  }

  // Session authentication configuration / Конфигурация сессионной аутентификации
  if (options.auth) {
    CmsAuth.init(options.auth)
  }

  // Database connection URI / Строка подключения к базе данных
  if (options.connectionString !== undefined) {
    useCmsDb().setCmsDbConnectionString(options.connectionString)
  }

  // Database resolution and initial seeding / Получение экземпляра БД и начальное заполнение записей
  const database = options.database ?? useCmsDb().getCmsDb()

  return await seedCmsDatabase(database)
}
