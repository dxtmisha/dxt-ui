/**
 * Supported ZIP compression levels (0 = store without compression, 1..9 = DEFLATE).
 *
 * Поддерживаемые уровни сжатия ZIP (0 = без сжатия, 1..9 = DEFLATE).
 */
export type ZipCompressionLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

/**
 * Configuration options for ZIP archive creation.
 *
 * Параметры конфигурации для создания ZIP-архива.
 */
export interface ZipOptions {
  /** Compression level from 0 (store) to 9 (maximum compression) / Уровень сжатия от 0 (без сжатия) до 9 (максимальное сжатие) */
  level?: ZipCompressionLevel
  /** Modification timestamp applied to archive entries / Дата и время модификации записей архива */
  modifiedAt?: Date | number | string
  /** Optional ZIP archive comment / Опциональный комментарий ZIP-архива */
  comment?: string
}

/**
 * Supported input data formats for files added to a ZIP archive.
 *
 * Поддерживаемые форматы входных данных для файлов, добавляемых в ZIP-архив.
 */
export type ZipFileData = string | Uint8Array | ArrayBuffer | ArrayBufferView

/**
 * Map of file paths to raw binary payloads for encoding into a ZIP archive.
 *
 * Карта путей файлов и их бинарного содержимого для упаковки в ZIP-архив.
 */
export type ZipFilesMap = Record<string, Uint8Array>

/**
 * MS-DOS encoded date and time fields stored inside ZIP headers.
 *
 * Поля даты и времени в формате MS-DOS, сохраняемые в заголовках ZIP.
 */
export interface ZipArchiveTimestamp {
  /** 16-bit MS-DOS encoded time / 16-битное время в формате MS-DOS */
  time: number
  /** 16-bit MS-DOS encoded date / 16-битная дата в формате MS-DOS */
  date: number
}

/**
 * Prepared archive entry metadata and payload ready for binary serialization.
 *
 * Подготовленные метаданные и содержимое записи архива для бинарной сериализации.
 */
export interface ZipEncodedEntry {
  /** UTF-8 encoded file path bytes / Байты пути файла в кодировке UTF-8 */
  nameBytes: Uint8Array
  /** ZIP compression method (0 = STORE, 8 = DEFLATE) / Метод сжатия ZIP (0 = STORE, 8 = DEFLATE) */
  compressionMethod: number
  /** IEEE 802.3 CRC-32 checksum of uncompressed data / Контрольная сумма CRC-32 (IEEE 802.3) исходных данных */
  checksum: number
  /** Payload bytes written into the archive / Байты содержимого, записываемые в архив */
  compressedData: Uint8Array
  /** Uncompressed payload length in bytes / Размер исходных данных в байтах */
  uncompressedSize: number
  /** Byte offset of the local file header / Смещение локального заголовка файла в байтах */
  localHeaderOffset: number
}

/**
 * Precomputed fixed Huffman lookup tables for RFC 1951 raw DEFLATE encoding.
 *
 * Предвычисленные фиксированные таблицы Хаффмана для кодирования RFC 1951 raw DEFLATE.
 */
export interface ZipDeflateTables {
  /** Bit-reversed fixed Huffman codes for literals and lengths (0..287) / Инвертированные фиксированные коды Хаффмана для литералов и длин (0..287) */
  literalCodes: Uint16Array
  /** Bit lengths for fixed Huffman literal and length codes (0..287) / Длины в битах для фиксированных кодов литералов и длин (0..287) */
  literalBitLengths: Uint8Array
  /** Bit-reversed 5-bit fixed Huffman codes for distances (0..29) / Инвертированные 5-битные фиксированные коды Хаффмана для расстояний (0..29) */
  distanceCodes: Uint8Array
}
