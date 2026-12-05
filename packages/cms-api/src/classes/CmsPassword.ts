import {
  ErrorCenterThrow,
  isString
} from '@dxtmisha/functional-basic'
import { CMS_PASSWORD_ERROR_GROUP } from '../media/errors/cmsPasswordErrorCauseList'

/** Callback signature for custom password hashing / Сигнатура пользовательской функции хэширования пароля */
export type CmsPasswordHashListener = (password: string) => Promise<string> | string

/** Callback signature for custom password verification / Сигнатура пользовательской функции проверки пароля */
export type CmsPasswordVerifyListener = (password: string, hash: string) => Promise<boolean> | boolean

/** Hash algorithm prefix used by the built-in PBKDF2 formatter / Префикс алгоритма хэширования по умолчанию */
const HASH_ALGORITHM = 'pbkdf2'

/** Digest algorithm identifier encoded in built-in hashes / Идентификатор хэш-функции в строковом формате */
const HASH_DIGEST_LABEL = 'sha256'

/** Web Crypto PBKDF2 digest name / Имя хэш-функции для Web Crypto PBKDF2 */
const WEB_CRYPTO_DIGEST = 'SHA-256'

/** Default PBKDF2 iteration count / Количество итераций PBKDF2 по умолчанию */
const DEFAULT_ITERATIONS = 100_000

/** Minimum accepted PBKDF2 iterations during verification / Минимальное допустимое количество итераций PBKDF2 */
const MIN_ITERATIONS = 1

/** Maximum accepted PBKDF2 iterations to guard against DoS payloads / Максимальное допустимое количество итераций PBKDF2 */
const MAX_ITERATIONS = 10_000_000

/** Random salt byte length for built-in password hashing / Длина случайной соли в байтах для встроенного хэширования */
const SALT_BYTE_LENGTH = 16

/** Derived PBKDF2 key length in bytes / Длина производного ключа PBKDF2 в байтах */
const KEY_BYTE_LENGTH = 32

/** Regular expression validating hexadecimal byte strings / Регулярное выражение для проверки шестнадцатеричной строки байтов */
const HEX_REGEXP = /^[0-9a-f]+$/i

/** Reusable UTF-8 text encoder instance / Переиспользуемый экземпляр UTF-8 кодировщика */
const TEXT_ENCODER = /* #__PURE__ */ new TextEncoder()

/**
 * Static utility class for hashing and verifying passwords with pluggable external providers (such as Argon2 or bcrypt).
 * Defaults to built-in Web Crypto API PBKDF2-HMAC-SHA256 (`pbkdf2$sha256$<iterations>$<salt>$<hash>`) when no custom listeners are initialized.
 *
 * Статический класс для хэширования и проверки паролей с возможностью подключения внешних инструментов (например, Argon2 или bcrypt).
 * По умолчанию использует встроенный в Web Crypto API алгоритм PBKDF2-HMAC-SHA256 (`pbkdf2$sha256$<iterations>$<salt>$<hash>`).
 */
export class CmsPassword {
  /** Custom listener for hashing passwords / Пользовательский обработчик хэширования паролей */
  protected static hashListener?: CmsPasswordHashListener

  /** Custom listener for verifying passwords against stored hashes / Пользовательский обработчик проверки пароля по хэшу */
  protected static verifyListener?: CmsPasswordVerifyListener

  /**
   * Resets custom password hashing and verification listeners back to the built-in default implementation.
   *
   * Сбрасывает пользовательские обработчики хэширования и проверки пароля к реализации по умолчанию.
   */
  static reset(): void {
    this.hashListener = undefined
    this.verifyListener = undefined
  }

  /**
   * Hashes a plain-text password using the configured external listener or built-in Web Crypto PBKDF2-HMAC-SHA256.
   * Throws a `cms-password:invalidPassword` error through ErrorCenterThrow if `password` is not a non-empty string.
   *
   * Хэширует пароль с помощью подключённого внешнего обработчика или встроенного Web Crypto PBKDF2-HMAC-SHA256.
   * Выбрасывает ошибку `cms-password:invalidPassword` через ErrorCenterThrow, если пароль пуст или не является строкой.
   * @param password Plain-text password to hash / Исходный пароль для хэширования
   * @returns Encoded password hash string / Закодированная строка хэша пароля
   */
  static async hash(password: string): Promise<string> {
    if (!isString(password) || password.length === 0) {
      return ErrorCenterThrow.on({
        group: CMS_PASSWORD_ERROR_GROUP,
        code: 'invalidPassword'
      })
    }

    if (this.hashListener) {
      return await this.hashListener(password)
    }

    return await this.hashDefault(password)
  }

  /**
   * Registers optional external password hashing and verification listeners.
   * Passing `undefined` for either listener leaves that operation on the built-in Web Crypto PBKDF2 implementation.
   *
   * Регистрирует необязательные внешние обработчики хэширования и проверки пароля.
   * Если один из обработчиков не передан (`undefined`), для соответствующей операции используется встроенный Web Crypto PBKDF2.
   * @param hashListener Custom password hash function / Пользовательская функция хэширования пароля
   * @param verifyListener Custom password verification function / Пользовательская функция проверки пароля
   * @returns CmsPassword class reference / Ссылка на класс CmsPassword
   */
  static init(
    hashListener?: CmsPasswordHashListener,
    verifyListener?: CmsPasswordVerifyListener
  ): typeof CmsPassword {
    this.hashListener = hashListener
    this.verifyListener = verifyListener

    return this
  }

  /**
   * Verifies a plain-text password candidate against a stored password hash using the configured listener or built-in constant-time PBKDF2 check.
   * Returns `false` safely when `password` or `hash` is omitted, nullish, non-string, or empty.
   *
   * Проверяет соответствие пароля сохранённому хэшу с помощью подключённого обработчика или встроенной проверки PBKDF2 за константное время.
   * Безопасно возвращает `false`, если `password` или `hash` не переданы, равны `null`/`undefined`, пусты или не являются строкой.
   * @param password Plain-text password candidate / Проверяемый пароль
   * @param hash Stored password hash string / Сохранённый хэш пароля
   * @returns True if the password matches the stored hash, otherwise false / True, если пароль соответствует хэшу, иначе false
   */
  static async verify(
    password?: unknown,
    hash?: unknown
  ): Promise<boolean> {
    if (
      !isString(password)
      || password.length === 0
      || !isString(hash)
      || hash.length === 0
    ) {
      return false
    }

    if (this.verifyListener) {
      return Boolean(await this.verifyListener(password, hash))
    }

    return await this.verifyDefault(password, hash)
  }

  /**
   * Compares two byte arrays in constant time to prevent timing side-channel leaks.
   *
   * Сравнивает два массива байтов за константное время для защиты от атак по времени.
   * @param left First byte array / Первый массив байтов
   * @param right Second byte array / Второй массив байтов
   * @returns True if lengths and all bytes are identical / True, если длины и все байты совпадают
   */
  protected static isEqualBytes(
    left: Uint8Array,
    right: Uint8Array
  ): boolean {
    if (left.length !== right.length) {
      return false
    }

    let diff = 0
    const length = left.length

    for (let index = 0; index < length; index++) {
      diff |= left[index] ^ right[index]
    }

    return diff === 0
  }

  /**
   * Returns the Web Crypto API implementation or throws via ErrorCenterThrow when unavailable.
   *
   * Возвращает объект Web Crypto API или выбрасывает ошибку через ErrorCenterThrow при его отсутствии.
   * @returns Runtime Crypto API instance / Экземпляр Web Crypto API
   */
  protected static getCrypto(): Crypto {
    const cryptoApi = globalThis.crypto

    if (!cryptoApi?.subtle || typeof cryptoApi.getRandomValues !== 'function') {
      return ErrorCenterThrow.on({
        group: CMS_PASSWORD_ERROR_GROUP,
        code: 'unavailable'
      })
    }

    return cryptoApi
  }

  /**
   * Encodes raw bytes as a lowercase hexadecimal string.
   *
   * Кодирует массив байтов в шестнадцатеричную строку в нижнем регистре.
   * @param bytes Byte buffer / Буфер байтов
   * @returns Hexadecimal string representation / Шестнадцатеричное строковое представление
   */
  protected static bytesToHex(bytes: Uint8Array): string {
    let result = ''
    const length = bytes.length

    for (let index = 0; index < length; index++) {
      result += bytes[index].toString(16).padStart(2, '0')
    }

    return result
  }

  /**
   * Derives a fixed-length key buffer using Web Crypto PBKDF2-HMAC-SHA256.
   *
   * Вычисляет производный ключ заданной длины через Web Crypto PBKDF2-HMAC-SHA256.
   * @param cryptoApi Runtime Crypto API instance / Экземпляр Web Crypto API
   * @param password Plain-text password / Исходный пароль
   * @param salt Random salt bytes / Байты случайной соли
   * @param iterations PBKDF2 iteration count / Количество итераций PBKDF2
   * @param byteLength Output key length in bytes / Длина выходного ключа в байтах
   * @returns Derived byte array / Массив вычисленных байтов ключа
   */
  protected static async derivePbkdf2(
    cryptoApi: Crypto,
    password: string,
    salt: Uint8Array<ArrayBuffer>,
    iterations: number,
    byteLength: number
  ): Promise<Uint8Array<ArrayBuffer>> {
    const keyMaterial = await cryptoApi.subtle.importKey(
      'raw',
      TEXT_ENCODER.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    )

    const derivedBuffer = await cryptoApi.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt,
        iterations,
        hash: WEB_CRYPTO_DIGEST
      },
      keyMaterial,
      byteLength * 8
    )

    return new Uint8Array(derivedBuffer)
  }

  /**
   * Hashes a password using the built-in Web Crypto PBKDF2-HMAC-SHA256 implementation.
   *
   * Хэширует пароль с помощью встроенной реализации Web Crypto PBKDF2-HMAC-SHA256.
   * @param password Plain-text password to hash / Исходный пароль для хэширования
   * @returns Encoded PBKDF2 password hash string / Закодированная строка хэша PBKDF2
   */
  protected static async hashDefault(password: string): Promise<string> {
    const cryptoApi = this.getCrypto()
    const salt = new Uint8Array(SALT_BYTE_LENGTH)
    cryptoApi.getRandomValues(salt)

    const derivedBytes = await this.derivePbkdf2(
      cryptoApi,
      password,
      salt,
      DEFAULT_ITERATIONS,
      KEY_BYTE_LENGTH
    )

    return `${HASH_ALGORITHM}$${HASH_DIGEST_LABEL}$${DEFAULT_ITERATIONS}$${this.bytesToHex(salt)}$${this.bytesToHex(derivedBytes)}`
  }

  /**
   * Decodes a validated hexadecimal string into a byte array, returning undefined for malformed inputs.
   *
   * Декодирует шестнадцатеричную строку в массив байтов или возвращает undefined при некорректном формате.
   * @param hex Hexadecimal byte string / Шестнадцатеричная строка байтов
   * @returns Decoded byte array or undefined / Декодированный массив байтов или undefined
   */
  protected static hexToBytes(hex: string): Uint8Array<ArrayBuffer> | undefined {
    if (
      hex.length === 0
      || hex.length % 2 !== 0
      || !HEX_REGEXP.test(hex)
    ) {
      return undefined
    }

    const byteLength = hex.length / 2
    const bytes = new Uint8Array(byteLength)

    for (let index = 0; index < byteLength; index++) {
      const offset = index * 2
      bytes[index] = Number.parseInt(hex.slice(offset, offset + 2), 16)
    }

    return bytes
  }

  /**
   * Parses and validates a serialized `pbkdf2$sha256$<iterations>$<salt>$<hash>` password string.
   *
   * Разбирает и проверяет сериализованную строку хэша формата `pbkdf2$sha256$<iterations>$<salt>$<hash>`.
   * @param hash Stored password hash string / Строка сохранённого хэша пароля
   * @returns Parsed iterations, salt, and expected digest bytes, or undefined / Разобранные параметры хэша или undefined
   */
  protected static parseHash(hash: string): {
    iterations: number
    salt: Uint8Array<ArrayBuffer>
    expected: Uint8Array<ArrayBuffer>
  } | undefined {
    const parts = hash.split('$')
    if (parts.length !== 5) {
      return undefined
    }

    const [algorithm, digest, iterationsRaw, saltHex, expectedHex] = parts
    if (algorithm !== HASH_ALGORITHM || digest !== HASH_DIGEST_LABEL) {
      return undefined
    }

    const iterations = Number(iterationsRaw)
    if (
      !Number.isSafeInteger(iterations)
      || iterations < MIN_ITERATIONS
      || iterations > MAX_ITERATIONS
      || String(iterations) !== iterationsRaw
    ) {
      return undefined
    }

    const salt = this.hexToBytes(saltHex)
    const expected = this.hexToBytes(expectedHex)
    if (!salt || !expected) {
      return undefined
    }

    return {
      iterations,
      salt,
      expected
    }
  }

  /**
   * Verifies a password against a stored PBKDF2-HMAC-SHA256 hash in constant time.
   *
   * Проверяет пароль по сохранённому хэшу PBKDF2-HMAC-SHA256 за константное время.
   * @param password Plain-text password candidate / Проверяемый пароль
   * @param hash Stored password hash string / Сохранённый хэш пароля
   * @returns True if the password matches the stored hash, otherwise false / True, если пароль соответствует хэшу, иначе false
   */
  protected static async verifyDefault(
    password: string,
    hash: string
  ): Promise<boolean> {
    const parsed = this.parseHash(hash)
    if (!parsed) {
      return false
    }

    const cryptoApi = this.getCrypto()
    const derivedBytes = await this.derivePbkdf2(
      cryptoApi,
      password,
      parsed.salt,
      parsed.iterations,
      parsed.expected.length
    )

    return this.isEqualBytes(derivedBytes, parsed.expected)
  }
}
