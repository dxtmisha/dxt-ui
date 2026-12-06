import {
  ErrorCenterThrow,
  isFunction,
  isPositiveInteger,
  isString
} from '@dxtmisha/functional-basic'
import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'

/** Default random byte length for opaque session tokens (256 bits) / Длина случайных байтов для непрозрачного токена сессии по умолчанию (256 бит) */
const DEFAULT_TOKEN_BYTE_LENGTH = 32

/** Minimum allowed random byte length for opaque session tokens (128 bits) / Минимальная длина случайных байтов токена (128 бит) */
const MIN_TOKEN_BYTE_LENGTH = 16

/** Maximum allowed random byte length for opaque session tokens / Максимальная длина случайных байтов токена */
const MAX_TOKEN_BYTE_LENGTH = 128

/** Base64URL alphabet per RFC 4648 Section 5 / Алфавит Base64URL по RFC 4648 Section 5 */
const BASE64_URL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

/** Web Crypto hash algorithm identifier / Идентификатор алгоритма хэширования Web Crypto */
const WEB_CRYPTO_DIGEST = 'SHA-256'

/** Reusable UTF-8 text encoder / Переиспользуемый кодировщик UTF-8 */
const TEXT_ENCODER = /* #__PURE__ */ new TextEncoder()

/**
 * Static utility class for generating cryptographically strong opaque session tokens,
 * hashing them with SHA-256 via the standard Web Crypto API, and comparing digests in constant time.
 * Works across any JavaScript server runtime (Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge).
 *
 * Статический класс для генерации криптостойких непрозрачных токенов сессий,
 * их хэширования через SHA-256 с помощью стандартного Web Crypto API и сравнения за константное время.
 * Работает в любом серверном JS-окружении (Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge).
 */
export class CmsAuthToken {
  /**
   * Compares two strings in constant time over their UTF-8 byte representations to prevent timing side-channel leaks.
   * Safely returns `false` when either value is omitted, nullish, or not a string.
   *
   * Сравнивает две строки за константное время по их UTF-8 байтам для защиты от атак по времени.
   * Безопасно возвращает `false`, если любое из значений не передано, равно `null`/`undefined` или не является строкой.
   * @param left First value to compare / Первое сравниваемое значение
   * @param right Second value to compare / Второе сравниваемое значение
   * @returns True if both values are identical strings / True, если оба значения являются полностью совпадающими строками
   */
  static isEqual(
    left?: unknown,
    right?: unknown
  ): boolean {
    if (!isString(left) || !isString(right)) {
      return false
    }

    const leftBytes = TEXT_ENCODER.encode(left)
    const rightBytes = TEXT_ENCODER.encode(right)
    const maxLength = Math.max(leftBytes.length, rightBytes.length)
    let difference = leftBytes.length ^ rightBytes.length

    for (let index = 0; index < maxLength; index++) {
      difference |= (leftBytes[index] ?? 0) ^ (rightBytes[index] ?? 0)
    }

    return difference === 0
  }

  /**
   * Generates a cryptographically strong URL-safe Base64URL opaque token using Web Crypto `getRandomValues()`.
   *
   * Генерирует криптостойкий непрозрачный токен в формате Base64URL с помощью Web Crypto `getRandomValues()`.
   * @param byteLength Number of random bytes (clamped between 16 and 128, defaults to 32) / Количество случайных байтов (от 16 до 128, по умолчанию 32)
   * @returns Base64URL-encoded opaque token / Непрозрачный токен в кодировке Base64URL
   */
  static generate(
    byteLength: number = DEFAULT_TOKEN_BYTE_LENGTH
  ): string {
    const normalizedLength = isPositiveInteger(byteLength)
      ? Math.min(MAX_TOKEN_BYTE_LENGTH, Math.max(MIN_TOKEN_BYTE_LENGTH, byteLength))
      : DEFAULT_TOKEN_BYTE_LENGTH
    const cryptoApi = this.getCrypto()
    const randomBytes = new Uint8Array(normalizedLength)

    cryptoApi.getRandomValues(randomBytes)

    return this.bytesToBase64Url(randomBytes)
  }

  /**
   * Computes a lowercase SHA-256 hexadecimal digest of an opaque token for safe database storage.
   * Throws `cms-auth:unauthorized` if the token is empty or not a string.
   *
   * Вычисляет SHA-256 хэш непрозрачного токена в шестнадцатеричном формате в нижнем регистре для безопасного хранения в БД.
   * Выбрасывает `cms-auth:unauthorized`, если токен пуст или не является строкой.
   * @param token Raw opaque token string / Исходная строка непрозрачного токена
   * @returns 64-character lowercase SHA-256 hexadecimal digest / 64-символьный SHA-256 хэш в нижнем регистре
   */
  static async hash(token: string): Promise<string> {
    if (!isString(token) || token.length === 0) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'unauthorized'
      })
    }

    const cryptoApi = this.getCrypto()
    const digestBuffer = await cryptoApi.subtle.digest(
      WEB_CRYPTO_DIGEST,
      TEXT_ENCODER.encode(token)
    )

    return this.bytesToHex(new Uint8Array(digestBuffer))
  }

  /**
   * Returns the runtime Web Crypto API instance or throws `cms-auth:cryptoUnavailable`.
   *
   * Возвращает экземпляр Web Crypto API или выбрасывает `cms-auth:cryptoUnavailable`.
   * @returns Runtime Crypto API instance / Экземпляр Web Crypto API
   */
  protected static getCrypto(): Crypto {
    const cryptoApi = globalThis.crypto

    if (
      !cryptoApi?.subtle
      || !isFunction(cryptoApi.subtle.digest)
      || !isFunction(cryptoApi.getRandomValues)
    ) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'cryptoUnavailable'
      })
    }

    return cryptoApi
  }

  /**
   * Encodes a byte buffer into an unpadded RFC 4648 Base64URL string without Node-specific dependencies.
   *
   * Кодирует буфер байтов в строку Base64URL по RFC 4648 без символов выравнивания и зависимостей от Node.js.
   * @param bytes Byte buffer to encode / Буфер байтов для кодирования
   * @returns Unpadded Base64URL string / Строка Base64URL без символов `=`
   */
  protected static bytesToBase64Url(bytes: Uint8Array): string {
    let result = ''
    const length = bytes.length

    for (let index = 0; index < length; index += 3) {
      const firstByte = bytes[index]
      const hasSecond = index + 1 < length
      const hasThird = index + 2 < length
      const secondByte = hasSecond ? bytes[index + 1] : 0
      const thirdByte = hasThird ? bytes[index + 2] : 0
      const combined = (firstByte << 16) | (secondByte << 8) | thirdByte

      result += BASE64_URL_ALPHABET[(combined >> 18) & 0x3f]
      result += BASE64_URL_ALPHABET[(combined >> 12) & 0x3f]

      if (hasSecond) {
        result += BASE64_URL_ALPHABET[(combined >> 6) & 0x3f]
      }

      if (hasThird) {
        result += BASE64_URL_ALPHABET[combined & 0x3f]
      }
    }

    return result
  }

  /**
   * Encodes raw bytes as a lowercase hexadecimal string.
   *
   * Кодирует массив байтов в шестнадцатеричную строку в нижнем регистре.
   * @param bytes Byte buffer / Буфер байтов
   * @returns Lowercase hexadecimal string / Шестнадцатеричная строка в нижнем регистре
   */
  protected static bytesToHex(bytes: Uint8Array): string {
    let result = ''
    const length = bytes.length

    for (let index = 0; index < length; index++) {
      result += bytes[index].toString(16).padStart(2, '0')
    }

    return result
  }
}
