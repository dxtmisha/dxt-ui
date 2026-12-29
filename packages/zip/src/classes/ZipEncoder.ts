import { ZipChecksum } from './ZipChecksum'
import { ZipDeflate } from './ZipDeflate'
import { ZipWriter } from './ZipWriter'
import {
  type ZipCompressionLevel,
  type ZipEncodedEntry,
  type ZipFilesMap,
  type ZipOptions
} from '../types/zipTypes'

/** ZIP compression method for uncompressed storage / Метод сжатия ZIP без сжатия (STORE) */
const COMPRESSION_METHOD_STORE = 0
/** ZIP compression method for raw DEFLATE stream / Метод сжатия ZIP для потока DEFLATE */
const COMPRESSION_METHOD_DEFLATE = 8

/**
 * Synchronous ZIP archive encoder that orchestrates CRC-32 checksums, RFC 1951 raw DEFLATE compression,
 * and PKZIP binary serialization with automatic STORE fallback when compression does not reduce size.
 *
 * Синхронный кодировщик ZIP-архивов, объединяющий расчёт CRC-32, сжатие RFC 1951 raw DEFLATE
 * и бинарную сборку PKZIP с автоматическим откатом в STORE, если сжатие не уменьшает размер файла.
 */
export class ZipEncoder {
  /** Default encoder options / Настройки кодировщика по умолчанию */
  protected options: ZipOptions
  /** CRC-32 checksum calculator / Вычислитель контрольной суммы CRC-32 */
  protected readonly checksum: ZipChecksum
  /** Raw DEFLATE compressor / Компрессор raw DEFLATE */
  protected readonly deflate: ZipDeflate
  /** Binary PKZIP archive writer / Сериализатор бинарного формата PKZIP */
  protected readonly writer: ZipWriter

  /**
   * Constructor
   * @param options Default ZIP encoding options / Настройки кодирования ZIP по умолчанию
   * @param checksum Optional CRC-32 calculator instance / Опциональный экземпляр вычислителя CRC-32
   * @param deflate Optional DEFLATE compressor instance / Опциональный экземпляр компрессора DEFLATE
   * @param writer Optional binary ZIP writer instance / Опциональный экземпляр бинарного писателя ZIP
   */
  constructor(
    options: ZipOptions = { level: 6 },
    checksum: ZipChecksum = new ZipChecksum(),
    deflate: ZipDeflate = new ZipDeflate(),
    writer: ZipWriter = new ZipWriter()
  ) {
    this.options = options ? { ...options } : {}
    this.checksum = checksum
    this.deflate = deflate
    this.writer = writer
  }

  /**
   * Returns current encoder options.
   *
   * Возвращает текущие настройки кодировщика.
   * @returns Current ZIP options / Текущие настройки ZIP
   */
  getOptions(): ZipOptions {
    return this.options
  }

  /**
   * Updates default encoder options.
   *
   * Обновляет настройки кодировщика по умолчанию.
   * @param options ZIP encoding options / Настройки кодирования ZIP
   * @returns Current instance / Текущий экземпляр
   */
  setOptions(options: ZipOptions): this {
    this.options = options ? { ...options } : {}
    return this
  }

  /**
   * Encodes a map of file paths and binary payloads into a standard ZIP archive buffer.
   *
   * Кодирует карту путей файлов и их бинарного содержимого в стандартный буфер ZIP-архива.
   * @param files Map of archive file paths to raw bytes / Карта путей файлов и их бинарного содержимого
   * @param options Optional per-call override options / Опциональные настройки для текущего вызова
   * @returns Compiled binary ZIP archive / Сформированный бинарный ZIP-архив
   */
  encode(
    files: ZipFilesMap,
    options?: ZipOptions
  ): Uint8Array {
    const activeOptions = options ?? this.options
    const compressionLevel = this.getNormalizedLevel(activeOptions.level)
    const timestamp = this.writer.getTimestamp(activeOptions.modifiedAt)
    const textEncoder = new TextEncoder()
    const commentBytes = activeOptions.comment
      ? textEncoder.encode(activeOptions.comment)
      : new Uint8Array(0)

    const entries: ZipEncodedEntry[] = []
    let currentOffset = 0

    for (const pathName of Object.keys(files)) {
      const fileBytes = files[pathName]

      if (!fileBytes) {
        continue
      }

      const entry = this.prepareEntry(
        pathName,
        fileBytes,
        compressionLevel,
        currentOffset,
        textEncoder
      )

      entries.push(entry)
      currentOffset += this.writer.getLocalFileRecordSize(
        entry.nameBytes.length,
        entry.compressedData.length
      )
    }

    return this.writer.write(entries, timestamp, commentBytes)
  }

  /**
   * Normalizes and clamps the requested compression level to the 0..9 range.
   *
   * Нормализует и ограничивает запрошенный уровень сжатия диапазоном 0..9.
   * @param level Requested compression level / Запрошенный уровень сжатия
   * @returns Normalized compression level / Нормализованный уровень сжатия
   */
  protected getNormalizedLevel(level?: ZipCompressionLevel): ZipCompressionLevel {
    if (level === undefined || !Number.isFinite(level)) {
      return 6
    }

    const rounded = Math.round(level)

    if (rounded <= 0) {
      return 0
    }

    if (rounded >= 9) {
      return 9
    }

    return rounded as ZipCompressionLevel
  }

  /**
   * Prepares an archive entry by computing CRC-32 and selecting STORE or DEFLATE payload.
   *
   * Подготавливает запись архива, вычисляя CRC-32 и выбирая содержимое STORE или DEFLATE.
   * @param pathName Entry path within the archive / Путь файла внутри архива
   * @param fileBytes Uncompressed file bytes / Несжатые байты файла
   * @param compressionLevel Normalized compression level / Нормализованный уровень сжатия
   * @param localHeaderOffset Byte offset of the local header / Смещение локального заголовка в байтах
   * @param textEncoder Shared UTF-8 encoder instance / Общий экземпляр UTF-8 кодировщика
   * @returns Prepared archive entry / Подготовленная запись архива
   */
  protected prepareEntry(
    pathName: string,
    fileBytes: Uint8Array,
    compressionLevel: ZipCompressionLevel,
    localHeaderOffset: number,
    textEncoder: TextEncoder
  ): ZipEncodedEntry {
    const nameBytes = textEncoder.encode(pathName)
    const checksum = this.checksum.compute(fileBytes)
    const compressed = compressionLevel > 0
      ? this.deflate.compress(fileBytes, compressionLevel)
      : undefined

    if (compressed) {
      return {
        nameBytes,
        compressionMethod: COMPRESSION_METHOD_DEFLATE,
        checksum,
        compressedData: compressed,
        uncompressedSize: fileBytes.length,
        localHeaderOffset
      }
    }

    return {
      nameBytes,
      compressionMethod: COMPRESSION_METHOD_STORE,
      checksum,
      compressedData: fileBytes,
      uncompressedSize: fileBytes.length,
      localHeaderOffset
    }
  }
}
