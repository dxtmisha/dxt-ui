import { eq } from 'drizzle-orm'
import type { PgColumn } from 'drizzle-orm/pg-core'
import {
  getObjectWithoutKeys,
  isNull,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { users } from '../../media/schema/users'
import { CmsDbUserPermissionAbstract } from '../abstract/CmsDbUserPermissionAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsFile } from '../CmsFile'
import { CmsPassword } from '../CmsPassword'
import { CmsVerification } from '../CmsVerification'
import type { CmsDbInstance } from '../CmsDbInstance'
import {
  type CmsDbUpdateValidator,
  CmsSystemStatus,
  type CmsUser,
  type CmsUserMetadata
} from '../../types/cmsDbTypes'
import type { CmsFileValue } from '../../types/cmsFileTypes'
import {
  type CmsUserPublic,
  CmsUserStatus
} from '../../types/cmsUserTypes'

/** Default file storage group for user avatars / Группа файлового хранилища по умолчанию для аватаров пользователей */
const USER_AVATAR_FILE_GROUP = 'user:avatar'

/** Set of valid CMS user account statuses / Набор допустимых статусов учётной записи пользователя CMS */
const USER_STATUS_SET = /* #__PURE__ */ new Set<unknown>(Object.values(CmsUserStatus))

/**
 * Represents a single CMS user entity and provides instance-level methods for reading, creating, editing, loading, deleting records, and checking assigned roles and permissions.
 *
 * Представляет конкретного пользователя CMS и предоставляет методы для чтения, создания, редактирования, загрузки, удаления записей и проверки назначенных ролей и прав доступа.
 */
export class CmsUserItem extends CmsDbUserPermissionAbstract<
  typeof users,
  CmsUserPublic,
  {
    getAvatar(): string | null
    getBio(): string | null
    getEmail(): string
    getEmailVerifiedAt(): Date | null
    getFirstName(): string
    getLastLoginAt(): Date | null
    getLastName(): string | null
    getMetadata(): CmsUserMetadata
    getMiddleName(): string | null
    getPhone(): string | null
    getPhoneVerifiedAt(): Date | null
    getStatus(): CmsUserStatus
    getTwoFactorEnabled(): boolean
    getUsername(): string | null
  }
> {
  /** ErrorCenter group name for user errors / Имя группы ошибок ErrorCenter для пользователей */
  protected readonly errorGroup = CMS_USER_ERROR_GROUP

  /**
   * Initializes a user entity wrapper with optional record data and database instance manager.
   *
   * Инициализирует обёртку конкретного пользователя с необязательными данными и менеджером БД.
   * @param data Optional user record snapshot / Необязательный снимок записи пользователя
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    data?: Partial<CmsUser>,
    databaseInstance?: CmsDbInstance
  ) {
    super(users, data, databaseInstance)
  }

  /**
   * Checks whether the user account is active (`status === CmsUserStatus.active`) and the record system status is active (`systemStatus === CmsSystemStatus.active`).
   *
   * Проверяет, активна ли учётная запись пользователя (`status === CmsUserStatus.active`) и активен ли системный статус записи (`systemStatus === CmsSystemStatus.active`).
   * @returns True if user and system status are active / True, если пользователь и системный статус активны
   */
  isActive(): boolean {
    return this.getStatus() === CmsUserStatus.active
      && this.getSystemStatus() === CmsSystemStatus.active
  }

  /**
   * Checks whether a non-empty password hash is stored in the local user snapshot.
   *
   * Проверяет, хранится ли непустой хэш пароля в локальном снимке пользователя.
   * @returns True if a password hash is present / True, если хэш пароля присутствует
   */
  hasPassword(): boolean {
    const passwordHash = this.getPasswordHash()

    return isString(passwordHash) && passwordHash.length > 0
  }

  /**
   * Returns the user's avatar URL or file identifier from the local snapshot.
   *
   * Возвращает ссылку или идентификатор файла аватара пользователя из локального снимка данных.
   * @returns Avatar string, null, or undefined / Аватар, null или undefined
   */
  getAvatar(): string | null | undefined {
    return this.data?.avatar
  }

  /**
   * Returns the user's biography or position description from the local snapshot.
   *
   * Возвращает описание профиля или должность пользователя из локального снимка данных.
   * @returns Biography string, null, or undefined / Описание, null или undefined
   */
  getBio(): string | null | undefined {
    return this.data?.bio
  }

  /**
   * Returns a shallow cloned public snapshot of the user record without `passwordHash` and with a cloned `metadata` object.
   *
   * Возвращает неглубокую публичную копию записи пользователя без `passwordHash` и с клонированным объектом `metadata`.
   * @returns Public user record snapshot or undefined / Публичная копия записи пользователя или undefined
   */
  override getData(): CmsUserPublic | undefined {
    const data = super.getData()
    if (!data) {
      return undefined
    }

    const publicData = getObjectWithoutKeys(
      data as unknown as Record<string, unknown>,
      ['passwordHash']
    ) as unknown as CmsUserPublic

    if (isObjectNotArray(publicData.metadata)) {
      return {
        ...publicData,
        metadata: { ...publicData.metadata }
      }
    }

    return publicData
  }

  /**
   * Returns the user's email address from the local snapshot.
   *
   * Возвращает адрес электронной почты пользователя из локального снимка данных.
   * @returns User email or undefined / Электронная почта пользователя или undefined
   */
  getEmail(): string | undefined {
    return this.data?.email
  }

  /**
   * Returns the email verification timestamp from the local snapshot.
   *
   * Возвращает дату подтверждения электронной почты из локального снимка данных.
   * @returns Email verification timestamp, null, or undefined / Дата подтверждения email, null или undefined
   */
  getEmailVerifiedAt(): Date | null | undefined {
    return this.data?.emailVerifiedAt
  }

  /**
   * Returns the user's first name from the local snapshot.
   *
   * Возвращает имя пользователя из локального снимка данных.
   * @returns First name or undefined / Имя пользователя или undefined
   */
  getFirstName(): string | undefined {
    return this.data?.firstName
  }

  /**
   * Returns the last login timestamp from the local snapshot.
   *
   * Возвращает дату последнего входа пользователя из локального снимка данных.
   * @returns Last login timestamp, null, or undefined / Дата последнего входа, null или undefined
   */
  getLastLoginAt(): Date | null | undefined {
    return this.data?.lastLoginAt
  }

  /**
   * Returns the user's last name from the local snapshot.
   *
   * Возвращает фамилию пользователя из локального снимка данных.
   * @returns Last name, null, or undefined / Фамилия пользователя, null или undefined
   */
  getLastName(): string | null | undefined {
    return this.data?.lastName
  }

  /**
   * Returns a shallow copy of the user's metadata from the local snapshot.
   *
   * Возвращает неглубокую копию метаданных пользователя из локального снимка данных.
   * @returns User metadata object or undefined / Объект метаданных пользователя или undefined
   */
  getMetadata(): CmsUserMetadata | undefined {
    return isObjectNotArray(this.data?.metadata)
      ? { ...this.data.metadata }
      : undefined
  }

  /**
   * Returns the user's middle name or patronymic from the local snapshot.
   *
   * Возвращает отчество или второе имя пользователя из локального снимка данных.
   * @returns Middle name, null, or undefined / Отчество пользователя, null или undefined
   */
  getMiddleName(): string | null | undefined {
    return this.data?.middleName
  }

  /**
   * Returns the user's international phone number (E.164 digits without +) from the local snapshot.
   *
   * Возвращает международный номер телефона пользователя (цифры E.164 без +) из локального снимка данных.
   * @returns Phone number, null, or undefined / Номер телефона, null или undefined
   */
  getPhone(): string | null | undefined {
    return this.data?.phone
  }

  /**
   * Returns the phone verification timestamp from the local snapshot.
   *
   * Возвращает дату подтверждения телефона из локального снимка данных.
   * @returns Phone verification timestamp, null, or undefined / Дата подтверждения телефона, null или undefined
   */
  getPhoneVerifiedAt(): Date | null | undefined {
    return this.data?.phoneVerifiedAt
  }

  /**
   * Returns the user's account status from the local snapshot.
   *
   * Возвращает статус учётной записи пользователя из локального снимка данных.
   * @returns Account status or undefined / Статус учётной записи или undefined
   */
  getStatus(): CmsUserStatus | undefined {
    return this.data?.status
  }

  /**
   * Returns whether two-factor authentication is enabled for the user from the local snapshot.
   *
   * Возвращает признак включённой двухфакторной аутентификации пользователя из локального снимка данных.
   * @returns Two-factor flag or undefined / Флаг 2FA или undefined
   */
  getTwoFactorEnabled(): boolean | undefined {
    return this.data?.twoFactorEnabled
  }

  /**
   * Returns the user's unique username from the local snapshot.
   *
   * Возвращает уникальный логин пользователя из локального снимка данных.
   * @returns Username, null, or undefined / Логин пользователя, null или undefined
   */
  getUsername(): string | null | undefined {
    return this.data?.username
  }

  /**
   * Uploads and stores a user avatar file via `CmsFile` (removing the previous stored avatar when replaced or cleared with `null`) and updates `avatar` in the local snapshot and unsaved changes.
   *
   * Загружает и сохраняет файл аватара пользователя через `CmsFile` (удаляя прежний сохранённый аватар при замене или очистке через `null`) и обновляет поле `avatar` в локальном снимке и несохранённых изменениях.
   * @param file Avatar file payload (`File`, `Blob`, buffer, path/base64, or object), `null` to remove, or `undefined` to skip / Файл аватара (`File`, `Blob`, буфер, путь/base64 или объект), `null` для удаления или `undefined` для пропуска
   * @param group Optional logical file group (defaults to `'user:avatar'`) / Необязательная логическая группа файла (по умолчанию `'user:avatar'`)
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async setAvatar(
    file?: CmsFileValue | null,
    group: string | null = USER_AVATAR_FILE_GROUP
  ): Promise<this> {
    if (file === undefined) {
      return this
    }

    const previousAvatar = this.getAvatar()

    if (isNull(file)) {
      if (isString(previousAvatar) && previousAvatar.length > 0) {
        await CmsFile.remove(previousAvatar, group)
      }

      return this.setData({ avatar: null })
    }

    const avatar = await CmsFile.add(file, group)
    if (!avatar) {
      return this
    }

    if (
      isString(previousAvatar)
      && previousAvatar.length > 0
      && previousAvatar !== avatar
    ) {
      await CmsFile.remove(previousAvatar, group)
    }

    return this.setData({ avatar })
  }

  /**
   * Updates the local record snapshot by merging allowed partial user fields (including optional `passwordHash` for persistence) while ignoring forbidden columns and prototype keys.
   *
   * Обновляет локальный снимок записи, объединяя разрешённые поля пользователя (включая необязательный `passwordHash` для сохранения в БД) и игнорируя запрещённые колонки и ключи прототипа.
   * @param data Optional partial or full user record data / Необязательные частичные или полные данные записи пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  override setData(data?: Partial<CmsUser>): this {
    return super.setData(data)
  }

  /**
   * Hashes a plain-text password via CmsPassword and stores the resulting `passwordHash` in the local snapshot and unsaved changes.
   *
   * Хэширует пароль в открытом виде через CmsPassword и сохраняет полученный `passwordHash` в локальном снимке и несохранённых изменениях.
   * @param password Plain-text password to hash / Исходный пароль для хэширования
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async setPassword(password: string): Promise<this> {
    const passwordHash = await CmsPassword.hash(password)

    return this.setData({ passwordHash })
  }

  /**
   * Loads a user record by normalized lowercase email from the database into the local snapshot.
   *
   * Загружает запись пользователя по нормализованному email в нижнем регистре из базы данных в локальный снимок.
   * @param email User email address / Адрес электронной почты пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async loadByEmail(email: string): Promise<this> {
    return this.loadByField(
      users.email,
      CmsVerification.normalizeEmail(email, false)
    )
  }

  /**
   * Loads a user record by normalized international phone number (E.164 digits without +) from the database into the local snapshot.
   *
   * Загружает запись пользователя по нормализованному международному номеру телефона (цифры E.164 без +) из базы данных в локальный снимок.
   * @param phone User phone number / Номер телефона пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async loadByPhone(phone: string): Promise<this> {
    return this.loadByField(
      users.phone,
      CmsVerification.normalizePhone(phone, false)
    )
  }

  /**
   * Loads a user record by trimmed username from the database into the local snapshot.
   *
   * Загружает запись пользователя по очищенному логину из базы данных в локальный снимок.
   * @param username Unique username / Уникальный логин пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async loadByUsername(username: string): Promise<this> {
    return this.loadByField(
      users.username,
      CmsVerification.normalizeOptionalText(username)
    )
  }

  /**
   * Verifies a plain-text password candidate against the stored `passwordHash` in the local user snapshot using CmsPassword.
   *
   * Проверяет соответствие пароля сохранённому в локальном снимке пользователя `passwordHash` с помощью CmsPassword.
   * @param password Plain-text password candidate / Проверяемый пароль
   * @returns True if the password matches the stored hash, otherwise false / True, если пароль соответствует хэшу, иначе false
   */
  async verifyPassword(password?: unknown): Promise<boolean> {
    return await CmsPassword.verify(password, this.getPasswordHash())
  }

  /**
   * Checks whether a value is a valid CmsUserStatus enum member.
   *
   * Проверяет, является ли значение допустимым значением enum CmsUserStatus.
   * @param value Value to validate / Проверяемое значение
   * @returns True if the value is a valid user status / True, если значение является допустимым статусом пользователя
   */
  protected isStatus(value: unknown): value is CmsUserStatus {
    return USER_STATUS_SET.has(value)
  }

  /**
   * Returns column validators for user create payloads including email, firstName, phone, optional text fields, account status, and metadata sanitization.
   *
   * Возвращает валидаторы колонок для данных создания пользователя, включая email, firstName, phone, необязательные текстовые поля, статус учётной записи и очистку метаданных.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      email: value => CmsVerification.normalizeEmail(value),
      firstName: value => CmsVerification.normalizeName(value),
      username: value => CmsVerification.normalizeOptionalText(value),
      phone: value => CmsVerification.normalizePhone(value),
      lastName: value => CmsVerification.normalizeOptionalText(value),
      middleName: value => CmsVerification.normalizeOptionalText(value),
      avatar: value => CmsVerification.normalizeOptionalText(value),
      bio: value => CmsVerification.normalizeOptionalText(value),
      status: value => (this.isStatus(value) ? value : CmsUserStatus.active),
      metadata: value => CmsVerification.normalizeMetadata<CmsUserMetadata>(value)
    }
  }

  /**
   * Returns the internal password hash from the local snapshot for persistence and subclass verification without exposing it via public `getData()`.
   *
   * Возвращает внутренний хэш пароля из локального снимка данных для сохранения в БД и проверки в наследниках без раскрытия через публичный `getData()`.
   * @returns Password hash, null, or undefined / Хэш пароля, null или undefined
   */
  protected getPasswordHash(): string | null | undefined {
    return (this.data as Partial<CmsUser> | undefined)?.passwordHash
  }

  /**
   * Returns column validators for user update payloads, omitting invalid account status values.
   *
   * Возвращает валидаторы колонок для данных обновления пользователя, исключая недопустимые значения статуса учётной записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getUpdateValidators(),
      status: value => (this.isStatus(value) ? value : undefined)
    }
  }

  /**
   * Returns the list of column names required during user record creation, including `email` and `firstName`.
   *
   * Возвращает список имён колонок, обязательных при создании записи пользователя, включая `email` и `firstName`.
   * @returns List of required column names / Список обязательных имён колонок
   */
  protected override getRequiredCreateColumns(): readonly string[] {
    return [
      ...super.getRequiredCreateColumns(),
      'email',
      'firstName'
    ]
  }

  /**
   * Loads a user record matching a non-empty normalized column value from the database into the local snapshot, or resets the item when empty.
   *
   * Загружает запись пользователя по непустому нормализованному значению колонки из базы данных в локальный снимок или сбрасывает экземпляр при пустом значении.
   * @param column Drizzle column to filter by / Колонка Drizzle для фильтрации
   * @param value Normalized string value, null, or undefined / Нормализованное строковое значение, null или undefined
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  protected async loadByField(
    column: PgColumn,
    value: string | null | undefined
  ): Promise<this> {
    if (!value) {
      return this.reset()
    }

    this.data = await CmsDbQuery.findOne<CmsUserPublic>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      eq(column, value),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Preserves draft `passwordHash` when building create values from a non-persisted item whose `getData()` strips `passwordHash`.
   *
   * Сохраняет черновой `passwordHash` при формировании данных создания для несохранённой записи, чей `getData()` скрывает `passwordHash`.
   * @param values Validated Drizzle insert payload / Провалидированные поля для вставки
   * @returns Final Drizzle insert payload / Итоговые поля для вставки
   */
  protected override processCreateValues(
    values: Partial<typeof users.$inferInsert>
  ): Partial<typeof users.$inferInsert> {
    const nextValues = super.processCreateValues(values)
    const passwordHash = this.getPasswordHash()

    if (
      !this.hasId()
      && passwordHash !== undefined
      && nextValues.passwordHash === undefined
    ) {
      return {
        ...nextValues,
        passwordHash
      }
    }

    return nextValues
  }
}
