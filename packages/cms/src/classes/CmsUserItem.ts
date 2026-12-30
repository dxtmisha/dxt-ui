import { CmsCreatedOriginItem } from './CmsCreatedOriginItem'
import { CmsPermissionList } from './CmsPermissionList'
import { CmsRoleList } from './CmsRoleList'
import {
  type CmsUser,
  CmsUserStatus
} from '../types/user/cmsUserTypes'

/**
 * Immutable frontend item wrapper for working with a single CMS user record.
 * Lazily composes `CmsCreatedOriginItem`, `CmsRoleList`, and `CmsPermissionList` without backend dependencies.
 *
 * Неизменяемый клиентский класс-обёртка для работы с одной записью пользователя CMS.
 * Лениво объединяет `CmsCreatedOriginItem`, `CmsRoleList` и `CmsPermissionList` без зависимостей от бэкенда.
 */
export class CmsUserItem {
  /** Immutable user data / Неизменяемые данные пользователя */
  protected readonly data?: Readonly<CmsUser>

  /** Lazily initialized wrapped created origin item / Лениво инициализируемый объект источника создания */
  protected createdOriginItem?: CmsCreatedOriginItem

  /** Lazily initialized wrapped permission list / Лениво инициализируемый список прав доступа */
  protected permissionList?: CmsPermissionList

  /** Lazily initialized wrapped role list / Лениво инициализируемый список ролей */
  protected roleList?: CmsRoleList

  /**
   * Initializes an immutable user item wrapper with optional record data.
   *
   * Инициализирует неизменяемую обёртку пользователя с необязательными данными записи.
   * @param data Optional user record data / Необязательные данные записи пользователя
   */
  constructor(data?: Readonly<CmsUser> | null) {
    this.data = data ?? undefined
  }

  /**
   * Checks whether the user account status and system status are both active.
   *
   * Проверяет, активны ли статус учётной записи пользователя и системный статус записи.
   * @returns True if `status === CmsUserStatus.active` and `systemStatus === 'active'` / True, если `status === CmsUserStatus.active` и `systemStatus === 'active'`
   */
  isActive(): boolean {
    return this.data?.status === CmsUserStatus.active
      && this.data?.systemStatus === 'active'
  }

  /**
   * Checks whether the user email has been verified.
   *
   * Проверяет, подтверждена ли электронная почта пользователя.
   * @returns True if `emailVerifiedAt` is set / True, если указан `emailVerifiedAt`
   */
  isEmailVerified(): boolean {
    return Boolean(this.data?.emailVerifiedAt)
  }

  /**
   * Checks whether the user phone number has been verified.
   *
   * Проверяет, подтверждён ли номер телефона пользователя.
   * @returns True if `phoneVerifiedAt` is set / True, если указан `phoneVerifiedAt`
   */
  isPhoneVerified(): boolean {
    return Boolean(this.data?.phoneVerifiedAt)
  }

  /**
   * Checks whether the user record was created by the built-in system origin.
   *
   * Проверяет, создана ли запись пользователя системным источником.
   * @returns True if `createdOrigin === 'system'` / True, если `createdOrigin === 'system'`
   */
  isSystem(): boolean {
    return this.data?.createdOrigin === 'system'
  }

  /**
   * Checks whether two-factor authentication is enabled for the user.
   *
   * Проверяет, включена ли у пользователя двухфакторная аутентификация.
   * @returns True if `twoFactorEnabled` is true / True, если включена двухфакторная аутентификация
   */
  isTwoFactorEnabled(): boolean {
    return Boolean(this.data?.twoFactorEnabled)
  }

  /**
   * Checks whether the user data is present.
   *
   * Проверяет, заданы ли данные пользователя.
   * @returns True if record data is present / True, если данные записи присутствуют
   */
  hasData(): boolean {
    return this.data !== undefined
  }

  /**
   * Checks whether the user has the specified permission code via assigned roles.
   *
   * Проверяет, есть ли у пользователя указанное право доступа через назначенные роли.
   * @param code Permission code to check / Код права доступа для проверки
   * @returns True if any assigned role grants the permission / True, если хотя бы одна роль предоставляет право
   */
  hasPermission(code: string): boolean {
    return this.getRoles().hasPermission(code)
  }

  /**
   * Checks whether the user has the specified role code.
   *
   * Проверяет, назначена ли пользователю указанная роль.
   * @param code Role code to check / Код роли для проверки
   * @returns True if the role code is assigned / True, если код роли назначен пользователю
   */
  hasRole(code: string): boolean {
    return Boolean(this.data?.roles.includes(code))
  }

  /**
   * Returns the user avatar URL or file identifier.
   *
   * Возвращает ссылку или идентификатор файла аватара пользователя.
   * @returns Avatar string, null, or undefined / Аватар, null или undefined
   */
  getAvatar(): string | null | undefined {
    return this.data?.avatar
  }

  /**
   * Returns the user biography or position description.
   *
   * Возвращает описание автора или должность пользователя.
   * @returns Bio string, null, or undefined / Описание, null или undefined
   */
  getBio(): string | null | undefined {
    return this.data?.bio
  }

  /**
   * Returns the creation timestamp.
   *
   * Возвращает дату создания записи.
   * @returns Creation timestamp or undefined / Дата создания или undefined
   */
  getCreatedAt(): string | undefined {
    return this.data?.createdAt
  }

  /**
   * Returns the created origin code.
   *
   * Возвращает код источника создания.
   * @returns Created origin code, null, or undefined / Код источника создания, null или undefined
   */
  getCreatedOrigin(): string | null | undefined {
    return this.data?.createdOrigin
  }

  /**
   * Returns the lazily wrapped created origin item when `createdOriginData` is present.
   *
   * Возвращает лениво созданную обёртку источника создания при наличии `createdOriginData`.
   * @returns Created origin item wrapper or undefined / Обёртка источника создания или undefined
   */
  getCreatedOriginData(): CmsCreatedOriginItem | undefined {
    if (!this.createdOriginItem && this.data?.createdOriginData) {
      this.createdOriginItem = new CmsCreatedOriginItem(this.data.createdOriginData)
    }

    return this.createdOriginItem
  }

  /**
   * Returns the readonly user data.
   *
   * Возвращает неизменяемые данные пользователя.
   * @returns Readonly user data or undefined / Неизменяемые данные пользователя или undefined
   */
  getData(): Readonly<CmsUser> | undefined {
    return this.data
  }

  /**
   * Returns the user email address.
   *
   * Возвращает электронную почту пользователя.
   * @returns Email string or undefined / Электронная почта или undefined
   */
  getEmail(): string | undefined {
    return this.data?.email
  }

  /**
   * Returns the email verification timestamp.
   *
   * Возвращает дату подтверждения электронной почты.
   * @returns Verification timestamp, null, or undefined / Дата подтверждения, null или undefined
   */
  getEmailVerifiedAt(): string | null | undefined {
    return this.data?.emailVerifiedAt
  }

  /**
   * Returns the user first name.
   *
   * Возвращает имя пользователя.
   * @returns First name or undefined / Имя или undefined
   */
  getFirstName(): string | undefined {
    return this.data?.firstName
  }

  /**
   * Returns the user's non-empty name parts joined by a single space.
   *
   * Возвращает непустые части имени пользователя, объединённые пробелом.
   * @returns Full name string or undefined / Полное имя или undefined
   */
  getFullName(): string | undefined {
    if (!this.data) {
      return undefined
    }

    const parts = [
      this.data.firstName,
      this.data.middleName,
      this.data.lastName
    ].filter((part): part is string => typeof part === 'string' && part.trim().length > 0)

    return parts.length > 0 ? parts.join(' ').trim() : undefined
  }

  /**
   * Returns the unique user identifier.
   *
   * Возвращает уникальный идентификатор пользователя.
   * @returns User identifier or undefined / Идентификатор пользователя или undefined
   */
  getId(): number | undefined {
    return this.data?.id
  }

  /**
   * Returns the last login timestamp.
   *
   * Возвращает дату последнего входа.
   * @returns Last login timestamp, null, or undefined / Дата последнего входа, null или undefined
   */
  getLastLoginAt(): string | null | undefined {
    return this.data?.lastLoginAt
  }

  /**
   * Returns the user last name.
   *
   * Возвращает фамилию пользователя.
   * @returns Last name, null, or undefined / Фамилия, null или undefined
   */
  getLastName(): string | null | undefined {
    return this.data?.lastName
  }

  /**
   * Returns custom user metadata when present.
   *
   * Возвращает пользовательские метаданные при их наличии.
   * @returns Readonly metadata object, null, or undefined / Неизменяемый объект метаданных, null или undefined
   */
  getMetadata(): Readonly<Record<string, unknown>> | null | undefined {
    return this.data?.metadata
  }

  /**
   * Returns the user middle name or patronymic.
   *
   * Возвращает отчество или второе имя пользователя.
   * @returns Middle name, null, or undefined / Отчество, null или undefined
   */
  getMiddleName(): string | null | undefined {
    return this.data?.middleName
  }

  /**
   * Returns the lazily aggregated permission list across all assigned roles.
   *
   * Возвращает лениво объединённый список прав доступа по всем назначенным ролям.
   * @returns Aggregated permission list wrapper / Объединённый список прав доступа
   */
  getPermissions(): CmsPermissionList {
    if (!this.permissionList) {
      this.permissionList = this.getRoles().getPermissions()
    }

    return this.permissionList
  }

  /**
   * Returns the user international phone number.
   *
   * Возвращает международный номер телефона пользователя.
   * @returns Phone string, null, or undefined / Номер телефона, null или undefined
   */
  getPhone(): string | null | undefined {
    return this.data?.phone
  }

  /**
   * Returns the phone verification timestamp.
   *
   * Возвращает дату подтверждения телефона.
   * @returns Verification timestamp, null, or undefined / Дата подтверждения, null или undefined
   */
  getPhoneVerifiedAt(): string | null | undefined {
    return this.data?.phoneVerifiedAt
  }

  /**
   * Returns readonly assigned role codes.
   *
   * Возвращает неизменяемый массив кодов назначенных ролей.
   * @returns Readonly array of role codes / Неизменяемый массив кодов ролей
   */
  getRoleCodes(): readonly string[] {
    return this.data?.roles ?? []
  }

  /**
   * Returns the lazily wrapped role list for this user.
   *
   * Возвращает лениво созданную обёртку списка ролей пользователя.
   * @returns Role list wrapper / Обёртка списка ролей
   */
  getRoles(): CmsRoleList {
    if (!this.roleList) {
      this.roleList = new CmsRoleList(this.data?.rolesData)
    }

    return this.roleList
  }

  /**
   * Returns the user account status.
   *
   * Возвращает статус учётной записи пользователя.
   * @returns Account status or undefined / Статус учётной записи или undefined
   */
  getStatus(): CmsUserStatus | undefined {
    return this.data?.status
  }

  /**
   * Returns the system status string of the user record.
   *
   * Возвращает системный статус записи пользователя.
   * @returns System status or undefined / Системный статус или undefined
   */
  getSystemStatus(): string | undefined {
    return this.data?.systemStatus
  }

  /**
   * Returns the last update timestamp.
   *
   * Возвращает дату последнего обновления записи.
   * @returns Last update timestamp or undefined / Дата последнего обновления или undefined
   */
  getUpdatedAt(): string | undefined {
    return this.data?.updatedAt
  }

  /**
   * Returns the unique username or author slug.
   *
   * Возвращает уникальный логин или slug автора.
   * @returns Username, null, or undefined / Логин, null или undefined
   */
  getUsername(): string | null | undefined {
    return this.data?.username
  }
}
