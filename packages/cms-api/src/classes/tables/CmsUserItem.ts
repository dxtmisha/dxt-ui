import { eq } from 'drizzle-orm'
import {
  ErrorCenterThrow,
  getObjectWithoutKeys,
  isNull,
  isObjectNotArray,
  isPrototypeKey,
  isString
} from '@dxtmisha/functional-basic'

import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { roles } from '../../media/schema/roles'
import { userRoles } from '../../media/schema/userRoles'
import { users } from '../../media/schema/users'
import { CmsDbCreatedOriginAbstract } from '../abstract/CmsDbCreatedOriginAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsVerification } from '../CmsVerification'
import { CmsRoleItem } from './CmsRoleItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsPermissionItem } from './CmsPermissionItem'
import {
  type CmsDbUpdateValidator,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus,
  type CmsUser,
  type CmsUserMetadata,
  type CmsUserStatus
} from '../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../types/cmsRoleTypes'
import type {
  CmsUserJson,
  CmsUserPublic
} from '../../types/cmsUserTypes'

/** Set of valid CMS user account statuses / Набор допустимых статусов учётной записи пользователя CMS */
const USER_STATUS_SET = /* #__PURE__ */ new Set<unknown>(['active', 'invited', 'blocked', 'suspended'])

/**
 * Represents a single CMS user entity and provides instance-level methods for reading, creating, editing, loading, deleting records, and checking assigned roles and permissions.
 *
 * Представляет конкретного пользователя CMS и предоставляет методы для чтения, создания, редактирования, загрузки, удаления записей и проверки назначенных ролей и прав доступа.
 */
export class CmsUserItem extends CmsDbCreatedOriginAbstract<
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
    getPhone(): number | null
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
   * Checks whether the user account is active (`status === 'active'`) and the record system status is active (`systemStatus === CmsSystemStatus.active`).
   *
   * Проверяет, активна ли учётная запись пользователя (`status === 'active'`) и активен ли системный статус записи (`systemStatus === CmsSystemStatus.active`).
   * @returns True if user and system status are active / True, если пользователь и системный статус активны
   */
  isActive(): boolean {
    return this.getStatus() === 'active'
      && this.getSystemStatus() === CmsSystemStatus.active
  }

  /**
   * Checks whether the user has all of the specified permission codes through assigned roles.
   *
   * Проверяет, есть ли у пользователя все указанные коды прав доступа через назначенные роли.
   * @param permissionCodes List of permission codes / Список кодов прав доступа
   * @returns True if all permissions are granted / True, если назначены все права доступа
   */
  async hasAllPermissions(permissionCodes: readonly string[]): Promise<boolean> {
    if (permissionCodes.length === 0) {
      return true
    }

    const normalizedCodes = CmsVerification.normalizeCodes(permissionCodes, false)
    if (normalizedCodes.some(code => code.length === 0)) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return normalizedCodes.every(code => assignedCodeSet.has(code))
  }

  /**
   * Checks whether the user has at least one of the specified permission codes through assigned roles.
   *
   * Проверяет, есть ли у пользователя хотя бы один из указанных кодов прав доступа через назначенные роли.
   * @param permissionCodes List of permission codes / Список кодов прав доступа
   * @returns True if any permission is granted / True, если назначено хотя бы одно право доступа
   */
  async hasAnyPermission(permissionCodes: readonly string[]): Promise<boolean> {
    if (permissionCodes.length === 0) {
      return false
    }

    const normalizedCodes = CmsVerification.normalizeCodes(permissionCodes, false, true)

    if (normalizedCodes.length === 0) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return normalizedCodes.some(code => assignedCodeSet.has(code))
  }

  /**
   * Checks whether the user has a permission with the specified code through any assigned role.
   *
   * Проверяет, есть ли у пользователя право доступа с указанным кодом через любую из назначенных ролей.
   * @param permissionCode Permission code / Код права доступа
   * @returns True if permission is granted / True, если право доступа назначено
   */
  async hasPermission(permissionCode: string): Promise<boolean> {
    const normalizedCode = CmsVerification.normalizeCode(permissionCode, false)
    if (normalizedCode.length === 0) {
      return false
    }

    const assignedCodeSet = await this.getPermissionCodeSet()

    return assignedCodeSet.has(normalizedCode)
  }

  /**
   * Checks whether the user has a role with the specified code.
   *
   * Проверяет, назначена ли пользователю роль с указанным кодом.
   * @param roleCode Role code / Код роли
   * @returns True if role is assigned / True, если роль назначена
   */
  async hasRole(roleCode: string): Promise<boolean> {
    const normalizedCode = CmsVerification.normalizeCode(roleCode, false)
    if (normalizedCode.length === 0) {
      return false
    }

    const roleItems = await this.getRoleItems()

    return roleItems.some(
      roleItem => roleItem.getCode() === normalizedCode
    )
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
   * Loads (or reads from cache) and returns cloned data snapshots of all deduplicated permissions granted to this user across assigned roles.
   *
   * Загружает (или берёт из кэша) и возвращает копии записей всех уникальных прав доступа пользователя по его назначенным ролям.
   * @returns Deduplicated list of permission snapshots ordered by ID / Уникальный список копий прав доступа, отсортированный по ID
   */
  async getPermissionData(): Promise<CmsPermission[]> {
    return (await this.getPermissionItems())
      .map(item => item.getData())
      .filter((data): data is CmsPermission => data !== undefined)
  }

  /**
   * Loads (or returns from cache) a deduplicated list of CmsPermissionItem instances granted to this user across assigned roles, ordered by ID.
   *
   * Загружает (или возвращает из кэша) уникальный список экземпляров CmsPermissionItem, выданных пользователю через назначенные роли, отсортированный по ID.
   * @returns Deduplicated list of CmsPermissionItem instances / Уникальный список экземпляров CmsPermissionItem
   */
  async getPermissionItems(): Promise<CmsPermissionItem[]> {
    const roleItems = await this.getRoleItems()
    if (roleItems.length === 0) {
      return []
    }

    const permissionLists = await Promise.all(
      roleItems.map(roleItem => roleItem.getPermissionItems())
    )
    const permissionsById = new Map<number, CmsPermissionItem>()

    for (const permissionList of permissionLists) {
      for (const permissionItem of permissionList) {
        const permissionId = permissionItem.getId()
        if (permissionId !== undefined && !permissionsById.has(permissionId)) {
          permissionsById.set(permissionId, permissionItem)
        }
      }
    }

    return Array.from(permissionsById.values()).sort(
      (firstPermission, secondPermission) => (firstPermission.getId() ?? 0) - (secondPermission.getId() ?? 0)
    )
  }

  /**
   * Returns the user's international phone number (E.164 digits without +) from the local snapshot.
   *
   * Возвращает международный номер телефона пользователя (цифры E.164 без +) из локального снимка данных.
   * @returns Phone number, null, or undefined / Номер телефона, null или undefined
   */
  getPhone(): number | null | undefined {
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
   * Loads (or reads from cache) and returns cloned data snapshots of the roles assigned to this user.
   *
   * Загружает (или берёт из кэша) и возвращает копии записей ролей, назначенных этому пользователю.
   * @returns List of assigned role record snapshots / Список копий записей назначенных ролей
   */
  async getRoleData(): Promise<CmsRole[]> {
    return (await this.getRoleItems())
      .map(item => item.getData())
      .filter((data): data is CmsRole => data !== undefined)
  }

  /**
   * Loads (or returns from cache) the list of related CmsRoleItem instances assigned to this user.
   *
   * Загружает (или возвращает из кэша) список связанных экземпляров CmsRoleItem, назначенных этому пользователю.
   * @returns Cached or newly loaded list of CmsRoleItem instances / Кэшированный или загруженный список экземпляров CmsRoleItem
   */
  async getRoleItems(): Promise<CmsRoleItem[]> {
    return this.getRelation().getItems({
      key: 'roles',
      relationTable: userRoles,
      sourceColumn: userRoles.userId,
      targetColumn: userRoles.roleId,
      targetTable: roles,
      ItemClass: CmsRoleItem
    })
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
   * Loads a user record by normalized lowercase email from the database into the local snapshot.
   *
   * Загружает запись пользователя по нормализованному email в нижнем регистре из базы данных в локальный снимок.
   * @param email User email address / Адрес электронной почты пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async loadByEmail(email: string): Promise<this> {
    const normalizedEmail = this.normalizeEmail(email, false)
    if (normalizedEmail.length === 0) {
      return this.reset()
    }

    this.data = await CmsDbQuery.findOne<CmsUserPublic>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      eq(users.email, normalizedEmail),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Loads a user record by trimmed username from the database into the local snapshot.
   *
   * Загружает запись пользователя по очищенному логину из базы данных в локальный снимок.
   * @param username Unique username / Уникальный логин пользователя
   * @returns Current user item instance / Текущий экземпляр пользователя
   */
  async loadByUsername(username: string): Promise<this> {
    const normalizedUsername = CmsVerification.normalizeOptionalText(username)
    if (!normalizedUsername) {
      return this.reset()
    }

    this.data = await CmsDbQuery.findOne<CmsUserPublic>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      eq(users.username, normalizedUsername),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Returns a plain public object representation of the user record (without `passwordHash`) including optional `createdOriginData` and assigned `roles` with their permissions.
   *
   * Возвращает публичный объект с данными записи пользователя (без `passwordHash`), включая необязательный `createdOriginData` и назначенные роли `roles` с их правами доступа.
   * @returns Public user record snapshot with optional `createdOriginData` and `roles`, or undefined / Публичная копия записи пользователя с необязательным `createdOriginData` и `roles` или undefined
   */
  override async toJSON(): Promise<CmsUserJson | undefined> {
    const data = await super.toJSON()

    if (!data) {
      return undefined
    }

    const roleItems = await this.getRoleItems()
    const roleJsonList = (await Promise.all(roleItems.map(roleItem => roleItem.toJSON())))
      .filter((roleJson): roleJson is CmsRoleJson => roleJson !== undefined)

    return {
      ...data,
      roles: roleJsonList
    }
  }

  /**
   * Checks whether a value is a valid CMS user account status (`'active'`, `'invited'`, `'blocked'`, or `'suspended'`).
   *
   * Проверяет, является ли значение допустимым статусом учётной записи пользователя CMS (`'active'`, `'invited'`, `'blocked'` или `'suspended'`).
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
      email: value => this.normalizeEmail(value),
      firstName: value => this.normalizeFirstName(value),
      username: value => CmsVerification.normalizeOptionalText(value),
      phone: value => this.normalizePhone(value),
      lastName: value => CmsVerification.normalizeOptionalText(value),
      middleName: value => CmsVerification.normalizeOptionalText(value),
      avatar: value => CmsVerification.normalizeOptionalText(value),
      bio: value => CmsVerification.normalizeOptionalText(value),
      status: value => (this.isStatus(value) ? value : 'active'),
      metadata: value => this.normalizeMetadata(value)
    }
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
   * Builds a Set of normalized permission codes granted to this user across all assigned roles.
   *
   * Формирует набор кодов прав доступа, выданных этому пользователю через все назначенные роли.
   * @returns Set of granted permission codes / Набор кодов назначенных прав доступа
   */
  protected async getPermissionCodeSet(): Promise<Set<string>> {
    const permissionItems = await this.getPermissionItems()
    const codeSet = new Set<string>()

    for (const permissionItem of permissionItems) {
      const code = permissionItem.getCode()
      if (code !== undefined) {
        codeSet.add(code)
      }
    }

    return codeSet
  }

  /**
   * Normalizes and validates an email address.
   *
   * Нормализует и проверяет адрес электронной почты.
   * @param value Raw email input / Исходный адрес электронной почты
   * @param throwError Whether to throw via ErrorCenterThrow on invalid input / Выбрасывать ли ошибку через ErrorCenterThrow при некорректном значении
   * @returns Normalized lowercase email or empty string when `throwError` is false / Нормализованный email в нижнем регистре или пустая строка при `throwError === false`
   */
  protected normalizeEmail(
    value: unknown,
    throwError: boolean = true
  ): string {
    const normalized = isString(value) ? value.trim().toLowerCase() : ''
    const emailParts = normalized.split('@')

    if (
      normalized.length === 0
      || emailParts.length !== 2
      || emailParts[0].length === 0
      || emailParts[1].length === 0
      || /\s/.test(normalized)
    ) {
      if (throwError) {
        ErrorCenterThrow.on({
          group: this.errorGroup,
          code: 'invalidEmail',
          details: { email: value }
        })
      }

      return ''
    }

    return normalized
  }

  /**
   * Normalizes and validates a user's first name.
   *
   * Нормализует и проверяет имя пользователя.
   * @param value Raw first name input / Исходное имя пользователя
   * @returns Trimmed first name / Очищенное имя пользователя
   */
  protected normalizeFirstName(value: unknown): string {
    const normalized = isString(value) ? value.trim() : ''

    if (normalized.length === 0) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidFirstName',
        details: { firstName: value }
      })
    }

    return normalized
  }

  /**
   * Sanitizes user metadata while filtering prototype pollution keys and undefined properties.
   *
   * Очищает метаданные пользователя, исключая ключи загрязнения прототипа и свойства со значением undefined.
   * @param value Incoming metadata object / Входящий объект метаданных
   * @returns Safe metadata object / Безопасный объект метаданных
   */
  protected normalizeMetadata(value: unknown): CmsUserMetadata {
    const result: CmsUserMetadata = {}

    if (isObjectNotArray(value)) {
      for (const [key, itemValue] of Object.entries(value)) {
        if (!isPrototypeKey(key) && itemValue !== undefined) {
          result[key] = itemValue
        }
      }
    }

    return result
  }

  /**
   * Normalizes and validates an international phone number (digits only, E.164 without +).
   *
   * Нормализует и проверяет международный номер телефона (только цифры, E.164 без +).
   * @param value Raw phone number, null, or undefined / Исходный номер телефона, null или undefined
   * @returns Validated phone number, null, or undefined / Проверенный номер телефона, null или undefined
   */
  protected normalizePhone(value: unknown): number | null | undefined {
    if (value === undefined) {
      return undefined
    }

    if (isNull(value)) {
      return null
    }

    if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'invalidPhone',
        details: { phone: value }
      })
    }

    return value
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
    const rawData = this.data as Partial<CmsUser> | undefined

    if (
      !this.hasId()
      && rawData?.passwordHash !== undefined
      && nextValues.passwordHash === undefined
    ) {
      return {
        ...nextValues,
        passwordHash: rawData.passwordHash
      }
    }

    return nextValues
  }
}
