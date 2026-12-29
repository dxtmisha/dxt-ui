import {
  type ZipCompressionLevel,
  type ZipDeflateTables
} from '../types/zipTypes'

/** LZ77 sliding window size (32 KiB) / Размер скользящего окна LZ77 (32 КиБ) */
const DEFLATE_WINDOW_SIZE = 32768
/** Bitmask for wrapping positions inside the 32 KiB sliding window / Битовая маска для адресации в окне 32 КиБ */
const DEFLATE_WINDOW_MASK = DEFLATE_WINDOW_SIZE - 1
/** Hash table bucket count for 3-byte LZ77 matching / Размер хэш-таблицы для поиска 3-байтовых совпадений LZ77 */
const DEFLATE_HASH_SIZE = 32768
/** Bitmask for hash table indices / Битовая маска индексов хэш-таблицы */
const DEFLATE_HASH_MASK = DEFLATE_HASH_SIZE - 1
/** Minimum LZ77 match length / Минимальная длина совпадения LZ77 */
const DEFLATE_MINIMUM_MATCH = 3
/** Maximum LZ77 match length / Максимальная длина совпадения LZ77 */
const DEFLATE_MAXIMUM_MATCH = 258
/** RFC 1951 end-of-block symbol / Символ завершения блока RFC 1951 */
const DEFLATE_END_OF_BLOCK_SYMBOL = 256
/** RFC 1951 final fixed-Huffman block header (BFINAL=1, BTYPE=01) / Заголовок финального блока с фиксированным Хаффманом */
const DEFLATE_FIXED_FINAL_HEADER = 0b011

/** Maximum hash chain inspection depth per compression level (0..9) / Максимальная глубина поиска по хэш-цепочке для уровней сжатия (0..9) */
const DEFLATE_CHAIN_LIMITS: readonly number[] = [
  0,
  4,
  8,
  16,
  32,
  48,
  64,
  128,
  256,
  512
]

/** RFC 1951 base match lengths for codes 257..285 / Базовые длины совпадений RFC 1951 для кодов 257..285 */
const DEFLATE_LENGTH_BASE: readonly number[] = [
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  13,
  15,
  17,
  19,
  23,
  27,
  31,
  35,
  43,
  51,
  59,
  67,
  83,
  99,
  115,
  131,
  163,
  195,
  227,
  258
]

/** RFC 1951 extra bit counts for length codes 257..285 / Число дополнительных битов для кодов длины 257..285 */
const DEFLATE_LENGTH_EXTRA_BITS: readonly number[] = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0
]

/** RFC 1951 base distances for distance codes 0..29 / Базовые расстояния RFC 1951 для кодов расстояний 0..29 */
const DEFLATE_DISTANCE_BASE: readonly number[] = [
  1,
  2,
  3,
  4,
  5,
  7,
  9,
  13,
  17,
  25,
  33,
  49,
  65,
  97,
  129,
  193,
  257,
  385,
  513,
  769,
  1025,
  1537,
  2049,
  3073,
  4097,
  6145,
  8193,
  12289,
  16385,
  24577
]

/** RFC 1951 extra bit counts for distance codes 0..29 / Число дополнительных битов для кодов расстояний 0..29 */
const DEFLATE_DISTANCE_EXTRA_BITS: readonly number[] = [
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13
]

/**
 * Synchronous RFC 1951 raw DEFLATE compressor using LZ77 hash chains, optional lazy matching,
 * and fixed Huffman coding. Returns undefined when compressed output does not reduce input size.
 *
 * Синхронный компрессор RFC 1951 raw DEFLATE на основе хэш-цепочек LZ77, ленивого поиска совпадений
 * и фиксированного кодирования Хаффмана. Возвращает undefined, если сжатие не уменьшает размер данных.
 */
export class ZipDeflate {
  /** Cached fixed Huffman tables for DEFLATE / Кэшированные фиксированные таблицы Хаффмана для DEFLATE */
  private static tables?: ZipDeflateTables

  /**
   * Compresses raw bytes into an RFC 1951 raw DEFLATE stream.
   * Returns undefined if compression is disabled (level 0) or does not shrink the payload.
   *
   * Сжимает исходные байты в поток RFC 1951 raw DEFLATE.
   * Возвращает undefined, если сжатие отключено (уровень 0) или не уменьшает размер данных.
   * @param input Raw uncompressed bytes / Исходные несжатые байты
   * @param level Compression level (0..9) / Уровень сжатия (0..9)
   * @returns Compressed raw DEFLATE bytes or undefined / Сжатые байты raw DEFLATE или undefined
   */
  compress(
    input: Uint8Array,
    level: ZipCompressionLevel = 6
  ): Uint8Array | undefined {
    const inputLength = input.length
    const normalizedLevel = Number.isFinite(level)
      ? Math.min(9, Math.max(0, Math.round(level)))
      : 6

    if (normalizedLevel <= 0 || inputLength < DEFLATE_MINIMUM_MATCH) {
      return undefined
    }

    const tables = ZipDeflate.getTables()
    const maximumChainLength = DEFLATE_CHAIN_LIMITS[normalizedLevel] ?? 64
    const enableLazyMatching = normalizedLevel >= 4

    const head = new Int32Array(DEFLATE_HASH_SIZE)
    head.fill(-1)
    const previous = new Int32Array(DEFLATE_WINDOW_SIZE)
    previous.fill(-1)

    const output = new Uint8Array(inputLength + 16)
    let outputLength = 0
    let bitBuffer = 0
    let bitCount = 0

    const pushBits = (bits: number, count: number): boolean => {
      bitBuffer |= bits << bitCount
      bitCount += count

      while (bitCount >= 8) {
        if (outputLength >= inputLength) {
          return false
        }

        output[outputLength++] = bitBuffer & 0xFF
        bitBuffer >>>= 8
        bitCount -= 8
      }

      return true
    }

    const writeLiteral = (literal: number): boolean => {
      return pushBits(tables.literalCodes[literal]!, tables.literalBitLengths[literal]!)
    }

    const writeMatch = (matchLength: number, matchDistance: number): boolean => {
      const lengthIndex = this.getLengthCodeIndex(matchLength)
      const lengthSymbol = 257 + lengthIndex

      if (!pushBits(tables.literalCodes[lengthSymbol]!, tables.literalBitLengths[lengthSymbol]!)) {
        return false
      }

      const lengthExtraBits = DEFLATE_LENGTH_EXTRA_BITS[lengthIndex]!

      if (lengthExtraBits > 0) {
        if (!pushBits(matchLength - DEFLATE_LENGTH_BASE[lengthIndex]!, lengthExtraBits)) {
          return false
        }
      }

      const distanceIndex = this.getDistanceCodeIndex(matchDistance)

      if (!pushBits(tables.distanceCodes[distanceIndex]!, 5)) {
        return false
      }

      const distanceExtraBits = DEFLATE_DISTANCE_EXTRA_BITS[distanceIndex]!

      if (distanceExtraBits > 0) {
        if (!pushBits(matchDistance - DEFLATE_DISTANCE_BASE[distanceIndex]!, distanceExtraBits)) {
          return false
        }
      }

      return true
    }

    const insertHash = (position: number): number => {
      const hash = this.getTripletHash(input, position)
      const previousPosition = head[hash]!
      previous[position & DEFLATE_WINDOW_MASK] = previousPosition
      head[hash] = position
      return previousPosition
    }

    const insertHashRange = (startPosition: number, endPosition: number): void => {
      const limit = Math.min(endPosition, inputLength - DEFLATE_MINIMUM_MATCH + 1)

      for (let insertPosition = startPosition; insertPosition < limit; insertPosition++) {
        insertHash(insertPosition)
      }
    }

    const findBestMatch = (
      position: number,
      firstCandidate: number
    ): { length: number, distance: number } => {
      const maximumLength = Math.min(DEFLATE_MAXIMUM_MATCH, inputLength - position)
      let bestLength = 0
      let bestDistance = 0
      let candidate = firstCandidate
      let steps = 0

      while (
        candidate >= 0
        && candidate < position
        && position - candidate <= DEFLATE_WINDOW_SIZE
        && steps < maximumChainLength
      ) {
        if (
          input[candidate + bestLength] === input[position + bestLength]
          && input[candidate] === input[position]
          && input[candidate + 1] === input[position + 1]
          && input[candidate + 2] === input[position + 2]
        ) {
          let matchLength = DEFLATE_MINIMUM_MATCH

          while (
            matchLength < maximumLength
            && input[candidate + matchLength] === input[position + matchLength]
          ) {
            matchLength++
          }

          if (matchLength > bestLength) {
            bestLength = matchLength
            bestDistance = position - candidate

            if (bestLength >= maximumLength) {
              break
            }
          }
        }

        const nextCandidate = previous[candidate & DEFLATE_WINDOW_MASK]!

        if (nextCandidate >= candidate) {
          break
        }

        candidate = nextCandidate
        steps++
      }

      return { length: bestLength, distance: bestDistance }
    }

    if (!pushBits(DEFLATE_FIXED_FINAL_HEADER, 3)) {
      return undefined
    }

    let position = 0

    while (position < inputLength) {
      if (position + DEFLATE_MINIMUM_MATCH > inputLength) {
        if (!writeLiteral(input[position]!)) {
          return undefined
        }

        position++
        continue
      }

      const firstCandidate = insertHash(position)
      const currentMatch = findBestMatch(position, firstCandidate)

      if (currentMatch.length >= DEFLATE_MINIMUM_MATCH) {
        if (
          enableLazyMatching
          && currentMatch.length < DEFLATE_MAXIMUM_MATCH
          && position + 1 + DEFLATE_MINIMUM_MATCH <= inputLength
        ) {
          const nextCandidate = insertHash(position + 1)
          const nextMatch = findBestMatch(position + 1, nextCandidate)

          if (nextMatch.length > currentMatch.length) {
            if (!writeLiteral(input[position]!)) {
              return undefined
            }

            if (!writeMatch(nextMatch.length, nextMatch.distance)) {
              return undefined
            }

            const endPosition = position + 1 + nextMatch.length
            insertHashRange(position + 2, endPosition)
            position = endPosition
            continue
          }

          if (!writeMatch(currentMatch.length, currentMatch.distance)) {
            return undefined
          }

          const endPosition = position + currentMatch.length
          insertHashRange(position + 2, endPosition)
          position = endPosition
          continue
        }

        if (!writeMatch(currentMatch.length, currentMatch.distance)) {
          return undefined
        }

        const endPosition = position + currentMatch.length
        insertHashRange(position + 1, endPosition)
        position = endPosition
      } else {
        if (!writeLiteral(input[position]!)) {
          return undefined
        }

        position++
      }
    }

    if (!pushBits(
      tables.literalCodes[DEFLATE_END_OF_BLOCK_SYMBOL]!,
      tables.literalBitLengths[DEFLATE_END_OF_BLOCK_SYMBOL]!
    )) {
      return undefined
    }

    if (bitCount > 0) {
      if (outputLength >= inputLength) {
        return undefined
      }

      output[outputLength++] = bitBuffer & 0xFF
    }

    if (outputLength >= inputLength) {
      return undefined
    }

    return output.slice(0, outputLength)
  }

  /**
   * Returns the distance code index (0..29) for a given LZ77 backward distance (1..32768).
   *
   * Возвращает индекс кода расстояния (0..29) для указанного смещения LZ77 (1..32768).
   * @param matchDistance Backward match distance in bytes / Расстояние совпадения в байтах
   * @returns Distance table index / Индекс в таблице расстояний
   */
  private getDistanceCodeIndex(matchDistance: number): number {
    let low = 0
    let high = DEFLATE_DISTANCE_BASE.length - 1

    while (low < high) {
      const middle = (low + high + 1) >> 1

      if (DEFLATE_DISTANCE_BASE[middle]! <= matchDistance) {
        low = middle
      } else {
        high = middle - 1
      }
    }

    return low
  }

  /**
   * Returns the length code index (0..28) for a given LZ77 match length (3..258).
   *
   * Возвращает индекс кода длины (0..28) для указанной длины совпадения LZ77 (3..258).
   * @param matchLength Match length in bytes / Длина совпадения в байтах
   * @returns Length table index / Индекс в таблице длин
   */
  private getLengthCodeIndex(matchLength: number): number {
    if (matchLength === DEFLATE_MAXIMUM_MATCH) {
      return DEFLATE_LENGTH_BASE.length - 1
    }

    let low = 0
    let high = DEFLATE_LENGTH_BASE.length - 2

    while (low < high) {
      const middle = (low + high + 1) >> 1

      if (DEFLATE_LENGTH_BASE[middle]! <= matchLength) {
        low = middle
      } else {
        high = middle - 1
      }
    }

    return low
  }

  /**
   * Computes a 15-bit hash for three consecutive bytes starting at the given position.
   *
   * Вычисляет 15-битный хэш для трёх последовательных байтов начиная с указанной позиции.
   * @param input Source byte array / Исходный массив байтов
   * @param position Starting byte index / Начальный индекс байта
   * @returns Hash bucket index / Индекс корзины хэш-таблицы
   */
  private getTripletHash(input: Uint8Array, position: number): number {
    return (
      ((input[position]! << 10) ^ (input[position + 1]! << 5) ^ input[position + 2]!)
      & DEFLATE_HASH_MASK
    )
  }

  /**
   * Returns or lazily builds bit-reversed fixed Huffman tables for RFC 1951 DEFLATE.
   *
   * Возвращает или лениво создаёт таблицы инвертированных фиксированных кодов Хаффмана для RFC 1951 DEFLATE.
   * @returns Fixed Huffman lookup tables / Таблицы фиксированных кодов Хаффмана
   */
  private static getTables(): ZipDeflateTables {
    if (!ZipDeflate.tables) {
      const literalCodes = new Uint16Array(288)
      const literalBitLengths = new Uint8Array(288)
      const distanceCodes = new Uint8Array(30)

      for (let symbol = 0; symbol <= 143; symbol++) {
        literalCodes[symbol] = ZipDeflate.reverseBits(48 + symbol, 8)
        literalBitLengths[symbol] = 8
      }

      for (let symbol = 144; symbol <= 255; symbol++) {
        literalCodes[symbol] = ZipDeflate.reverseBits(400 + (symbol - 144), 9)
        literalBitLengths[symbol] = 9
      }

      for (let symbol = 256; symbol <= 279; symbol++) {
        literalCodes[symbol] = ZipDeflate.reverseBits(symbol - 256, 7)
        literalBitLengths[symbol] = 7
      }

      for (let symbol = 280; symbol <= 287; symbol++) {
        literalCodes[symbol] = ZipDeflate.reverseBits(192 + (symbol - 280), 8)
        literalBitLengths[symbol] = 8
      }

      for (let symbol = 0; symbol < 30; symbol++) {
        distanceCodes[symbol] = ZipDeflate.reverseBits(symbol, 5)
      }

      ZipDeflate.tables = {
        literalCodes,
        literalBitLengths,
        distanceCodes
      }
    }

    return ZipDeflate.tables
  }

  /**
   * Reverses the lowest bits of an integer for LSB-first Huffman bit emission.
   *
   * Инвертирует порядок младших битов числа для записи кодов Хаффмана младшим битом вперёд.
   * @param value Source integer / Исходное число
   * @param bitLength Number of bits to reverse / Количество инвертируемых битов
   * @returns Bit-reversed integer / Инвертированное число
   */
  private static reverseBits(value: number, bitLength: number): number {
    let result = 0

    for (let bit = 0; bit < bitLength; bit++) {
      result = (result << 1) | ((value >>> bit) & 1)
    }

    return result
  }
}
