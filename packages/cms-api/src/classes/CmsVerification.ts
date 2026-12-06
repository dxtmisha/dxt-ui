import {
  ErrorCenterThrow,
  executeFunction,
  GeoPhone,
  isArray,
  isNull,
  isObjectNotArray,
  isPositiveInteger,
  isPrototypeKey,
  isString,
  toOptionalText
} from '@dxtmisha/functional-basic'
import { CMS_VERIFICATION_ERROR_GROUP } from '../media/errors/cmsVerificationErrorCauseList'

/** Regular expression matching any whitespace character / Регулярное выражение для поиска любого пробельного символа */
const REGEXP_WHITESPACE = /\s/

/**
 * Static utility class for verifying CMS conditions and reporting domain errors via ErrorCenterThrow.
 *
 * Статический вспомогательный класс для проверки условий CMS и регистрации доменных ошибок через ErrorCenterThrow.
 */
export class CmsVerification {
  /**
   * Checks whether a value is a positive safe integer (> 0) and optionally reports a cms-verification:invalidId error on failure.
   *
   * Проверяет, является ли значение положительным безопасным целым числом (> 0), и при необходимости регистрирует ошибку cms-verification:invalidId при неудаче.
   * @param value Value to check / Проверяемое значение
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns True if the value is a positive safe integer, otherwise false / True, если значение является положительным безопасным целым числом, иначе false
   */
  static isPositiveInteger(
    value?: unknown,
    isError: boolean = true
  ): value is number {
    return this.verify(
      isError,
      isPositiveInteger(value),
      undefined,
      'invalidId',
      { id: value }
    )
  }

  /**
   * Normalizes and validates a non-empty unique entity code without whitespace.
   *
   * Нормализует и проверяет непустой уникальный код сущности без пробельных символов.
   * @param code Raw entity code / Исходный код сущности
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns Trimmed non-empty entity code or empty string when invalid and isError is false / Очищенный код сущности или пустая строка при ошибке и isError = false
   */
  static normalizeCode(
    code?: unknown,
    isError: boolean = true
  ): string {
    const normalized = isString(code) ? code.trim() : ''
    const isValid = this.verify(
      isError,
      normalized.length > 0 && !REGEXP_WHITESPACE.test(normalized),
      undefined,
      'invalidCode',
      { code }
    )

    return isValid ? normalized : ''
  }

  /**
   * Normalizes and validates a list of non-empty unique entity codes without whitespace.
   *
   * Нормализует и проверяет список непустых уникальных кодов сущностей без пробельных символов.
   * @param codes Raw list of entity codes / Исходный список кодов сущностей
   * @param isError Whether to throw an error when the list or any code is invalid / Нужно ли выбрасывать ошибку при некорректном списке или коде
   * @param filterEmpty Whether to filter out invalid (empty) normalized codes when `isError` is false / Нужно ли отфильтровывать некорректные (пустые) нормализованные коды при `isError = false`
   * @returns Array of normalized entity codes / Массив нормализованных кодов сущностей
   */
  static normalizeCodes(
    codes?: unknown,
    isError: boolean = true,
    filterEmpty: boolean = false
  ): string[] {
    if (!isArray(codes)) {
      this.verify(
        isError,
        false,
        undefined,
        'invalidCode',
        { code: codes }
      )

      return []
    }

    const length = codes.length

    if (length === 0) {
      return []
    }

    const normalized: string[] = []

    for (let index = 0; index < length; index++) {
      const code = this.normalizeCode(codes[index], isError)

      if (!filterEmpty || code.length > 0) {
        normalized.push(code)
      }
    }

    return normalized
  }

  /**
   * Normalizes and validates an email address by trimming surrounding whitespace and converting to lowercase.
   *
   * Нормализует и проверяет адрес электронной почты, удаляя пробелы по краям и приводя к нижнему регистру.
   * @param email Raw email address / Исходный адрес электронной почты
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns Normalized lowercase email or empty string when invalid and isError is false / Нормализованный email в нижнем регистре или пустая строка при ошибке и isError = false
   */
  static normalizeEmail(
    email?: unknown,
    isError: boolean = true
  ): string {
    const normalized = isString(email) ? email.trim().toLowerCase() : ''
    const emailParts = normalized.split('@')
    const isValid = this.verify(
      isError,
      emailParts.length === 2
      && emailParts[0].length > 0
      && emailParts[1].length > 0
      && !REGEXP_WHITESPACE.test(normalized),
      undefined,
      'invalidEmail',
      { email }
    )

    return isValid ? normalized : ''
  }

  /**
   * Normalizes an optional logical group name, trimming whitespace and converting empty or non-string values to undefined.
   *
   * Нормализует необязательное имя логической группы, удаляя пробелы и преобразуя пустые или нестроковые значения в undefined.
   * @param group Raw optional group identifier / Исходный необязательный идентификатор группы
   * @returns Normalized non-empty group name or undefined / Нормализованное непустое имя группы или undefined
   */
  static normalizeGroup(group?: unknown): string | undefined {
    return this.normalizeOptionalText(group) ?? undefined
  }

  /**
   * Normalizes a storage or lookup key by trimming surrounding whitespace and returning undefined for empty or non-string inputs.
   *
   * Нормализует ключ хранилища или поиска, удаляя пробелы по краям и возвращая undefined для пустых или нестроковых значений.
   * @param key Raw key value / Исходное значение ключа
   * @returns Trimmed non-empty key or undefined / Очищенный непустой ключ или undefined
   */
  static normalizeKey(key?: unknown): string | undefined {
    return this.normalizeOptionalText(key) ?? undefined
  }

  /**
   * Sanitizes a metadata record object while filtering out prototype pollution keys and undefined properties.
   *
   * Очищает объект метаданных, исключая ключи загрязнения прототипа и свойства со значением undefined.
   * @param value Raw metadata object / Исходное значение метаданных
   * @returns Safe plain metadata object / Безопасный объект метаданных
   */
  static normalizeMetadata<
    TMetadata extends object = Record<string, unknown>
  >(
    value?: unknown
  ): TMetadata {
    const result: Record<string, unknown> = {}

    if (isObjectNotArray(value)) {
      for (const [key, itemValue] of Object.entries(value)) {
        if (!isPrototypeKey(key) && itemValue !== undefined) {
          result[key] = itemValue
        }
      }
    }

    return result as TMetadata
  }

  /**
   * Normalizes and validates an entity display name.
   *
   * Нормализует и проверяет отображаемое название сущности.
   * @param name Raw entity name / Исходное название сущности
   * @param isRequired Whether a non-empty name is required / Обязательно ли непустое название
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns Trimmed entity name or empty string when empty and allowed or isError is false / Очищенное название сущности или пустая строка, если поле необязательно или isError = false
   */
  static normalizeName(
    name?: unknown,
    isRequired: boolean = true,
    isError: boolean = true
  ): string {
    const normalized = isString(name) ? name.trim() : ''
    const isValid = this.verify(
      isError,
      !isRequired || normalized.length > 0,
      undefined,
      'invalidName',
      { name }
    )

    return isValid ? normalized : ''
  }

  /**
   * Normalizes an optional CMS text field, trimming strings and converting blank or non-string values to null.
   * When `isRequired` is enabled, verifies that the normalized value is a non-empty string.
   *
   * Нормализует необязательное текстовое поле CMS, удаляя пробелы и преобразуя пустые или нестроковые значения в null.
   * При включённом `isRequired` проверяет, что нормализованное значение является непустой строкой.
   * @param value Raw optional value / Исходное значение
   * @param isRequired Whether a non-empty string is required / Обязательна ли непустая строка
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns Trimmed string, null, or undefined / Очищенная строка, null или undefined
   */
  static normalizeOptionalText(
    value?: unknown,
    isRequired: boolean = false,
    isError: boolean = true
  ): string | null | undefined {
    const normalized = toOptionalText(value)

    if (isRequired) {
      const isValid = this.verify(
        isError,
        isString(normalized) && normalized.length > 0,
        undefined,
        'invalid',
        { value }
      )

      if (!isValid) {
        return null
      }
    }

    return normalized
  }

  /**
   * Normalizes a 1-based page number or page step into a positive integer (`>= 1`, defaulting to `1`).
   *
   * Нормализует номер страницы (с 1) или шаг переключения страниц к положительному целому числу (`>= 1`, по умолчанию `1`).
   * @param value Raw page number or step / Исходный номер страницы или шаг
   * @returns Normalized positive integer (`>= 1`) / Нормализованное положительное целое число (`>= 1`)
   */
  static normalizePage(value: unknown = 1): number {
    return typeof value === 'number' && Number.isFinite(value)
      ? Math.max(1, Math.trunc(value))
      : 1
  }

  /**
   * Normalizes and validates an optional international phone number by stripping non-digit characters from strings and keeping only a digits-only string (E.164 digits without +).
   *
   * Нормализует и проверяет необязательный международный номер телефона, очищая строку от нецифровых символов и оставляя только строку из цифр (цифры E.164 без +).
   * @param phone Raw phone number (string or number), null, or undefined / Исходный номер телефона (строка или число), null или undefined
   * @param isError Whether to throw an error when validation fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @returns Validated digits-only phone string, null, or undefined / Проверенная строка из цифр телефона, null или undefined
   */
  static normalizePhone(
    phone?: unknown,
    isError: boolean = true
  ): string | null | undefined {
    if (phone === undefined) {
      return undefined
    }

    if (isNull(phone)) {
      return null
    }

    const normalized = isString(phone)
      ? GeoPhone.cleanPhone(phone)
      : (isPositiveInteger(phone) ? String(phone) : '')
    const isValid = this.verify(
      isError,
      normalized.length > 0,
      undefined,
      'invalidPhone',
      { phone }
    )

    return isValid ? normalized : null
  }

  /**
   * Normalizes an optional TTL duration in milliseconds to a positive integer (`>= 1`) or undefined.
   *
   * Нормализует необязательный TTL в миллисекундах к положительному целому числу (`>= 1`) или undefined.
   * @param ttlMs Raw TTL duration in milliseconds / Исходный TTL в миллисекундах
   * @returns Normalized positive integer TTL in milliseconds or undefined / Нормализованный положительный TTL в миллисекундах или undefined
   */
  static normalizeTtlMs(ttlMs?: unknown): number | undefined {
    if (typeof ttlMs !== 'number' || !Number.isFinite(ttlMs) || ttlMs <= 0) {
      return undefined
    }

    return Math.max(1, Math.trunc(ttlMs))
  }

  /**
   * Evaluates a boolean value or predicate function and reports a CMS verification error if it resolves to false and `isError` is enabled.
   *
   * Проверяет логическое значение или выполняет функцию-предикат и регистрирует ошибку валидации CMS, если результат равен false и включён флаг `isError`.
   * @param isError Whether to throw an error when the check fails / Нужно ли выбрасывать ошибку при неудачной проверке
   * @param callback Boolean value or predicate function to verify / Логическое значение или функция-предикат для проверки
   * @param options Standard Error options / Стандартные опции Error
   * @param code Error code in the CMS verification group reported on failure / Код ошибки в группе валидации CMS при неудачной проверке
   * @param details Optional additional error details / Необязательные дополнительные данные ошибки
   * @returns True if the check resolves to true, otherwise false / True, если проверка дала true, иначе false
   */
  static verify<D = unknown>(
    isError: boolean = true,
    callback: boolean | (() => boolean) = false,
    options?: ErrorOptions,
    code: string = 'invalid',
    details?: D
  ): boolean {
    const result = executeFunction(callback)

    if (
      !result
      && isError
    ) {
      ErrorCenterThrow.on(
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code,
          details
        },
        options
      )
    }

    return result
  }
}
