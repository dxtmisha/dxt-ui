import { CmsAuth } from '../classes/auth/CmsAuth'
import { CmsAuthPasswordReset } from '../classes/auth/CmsAuthPasswordReset'
import { CmsEmail } from '../classes/CmsEmail'
import { CmsFile } from '../classes/CmsFile'
import { CmsPassword } from '../classes/CmsPassword'
import { CmsProviderAbstract } from '../classes/abstract/CmsProviderAbstract'
import { CmsSms } from '../classes/CmsSms'
import { CmsStorage } from '../classes/CmsStorage'
import { useCmsDb } from '../composables/useCmsDb'
import { registerCmsErrorCauses } from './registerCmsErrorCauses'
import { seedCmsDatabase } from './seed/seedCmsDatabase'
import type {
  CmsInitOptions,
  CmsSeedResult
} from '../types/cmsDbTypes'
import type { CmsFileProvider } from '../types/cmsFileTypes'
import type {
  CmsEmailMessage,
  CmsEmailNormalizedMessage,
  CmsNotificationProvider,
  CmsSmsMessage,
  CmsSmsNormalizedMessage
} from '../types/cmsNotificationTypes'
import type { CmsStorageProvider } from '../types/cmsStorageTypes'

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
    if (CmsProviderAbstract.isProvider<CmsFileProvider>(options.file)) {
      CmsFile.init(options.file)
    } else {
      CmsFile.init(
        options.file.add,
        options.file.remove,
        options.file.get
      )
    }
  }

  // Email delivery provider (SMTP, Resend, SES, etc.) / Провайдер отправки email
  if (options.email) {
    if (CmsProviderAbstract.isProvider<CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>>(options.email)) {
      CmsEmail.init(options.email)
    } else {
      CmsEmail.init(options.email.send, options.email.defaultFrom)
    }
  }

  // SMS delivery provider (Twilio, Vonage, SNS, etc.) / Провайдер отправки SMS
  if (options.sms) {
    if (CmsProviderAbstract.isProvider<CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>>(options.sms)) {
      CmsSms.init(options.sms)
    } else {
      CmsSms.init(options.sms.send, options.sms.defaultFrom)
    }
  }

  // Key-value storage provider (Redis, KV, in-memory) / Провайдер KV-хранилища (Redis, KV, in-memory)
  if (options.storage) {
    if (CmsProviderAbstract.isProvider<CmsStorageProvider>(options.storage)) {
      CmsStorage.init(options.storage)
    } else {
      CmsStorage.init(
        options.storage.get,
        options.storage.set,
        options.storage.remove,
        options.storage.clear,
        options.storage.consume
      )
    }
  }

  // Session authentication configuration / Конфигурация сессионной аутентификации
  if (options.auth) {
    CmsAuth.init(options.auth)
  }

  // Password reset configuration / Конфигурация сброса пароля
  if (options.passwordReset) {
    CmsAuthPasswordReset.init(options.passwordReset)
  }

  // Database connection URI / Строка подключения к базе данных
  if (options.connectionString !== undefined) {
    useCmsDb().setCmsDbConnectionString(options.connectionString)
  }

  // Database resolution and initial seeding / Получение экземпляра БД и начальное заполнение записей
  const database = options.database ?? useCmsDb().getCmsDb()

  return await seedCmsDatabase(database)
}
