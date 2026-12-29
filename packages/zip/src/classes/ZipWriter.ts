import { ErrorCenterThrow } from '@dxtmisha/functional-basic'
import {
  type ZipArchiveTimestamp,
  type ZipEncodedEntry
} from '../types/zipTypes'

/** Local file header signature (PK\x03\x04) / Сигнатура локального заголовка файла */
const LOCAL_FILE_HEADER_SIGNATURE = 0x04034B50
/** Central directory file header signature (PK\x01\x02) / Сигнатура заголовка центральной директории */
const CENTRAL_DIRECTORY_HEADER_SIGNATURE = 0x02014B50
/** End of central directory signature (PK\x05\x06) / Сигнатура завершения центральной директории */
const END_OF_CENTRAL_DIRECTORY_SIGNATURE = 0x06054B50

/** Fixed byte size of a local file header without file name / Фиксированный размер локального заголовка без имени файла */
const LOCAL_FILE_HEADER_SIZE = 30
/** Fixed byte size of a central directory header without file name / Фиксированный размер заголовка центральной директории без имени файла */
const CENTRAL_DIRECTORY_HEADER_SIZE = 46
/** Fixed byte size of the end of central directory record / Фиксированный размер записи завершения центральной директории */
const END_OF_CENTRAL_DIRECTORY_SIZE = 22

/** ZIP format version 2.0 (supports DEFLATE and UTF-8) / Версия формата ZIP 2.0 (поддержка DEFLATE и UTF-8) */
const ZIP_VERSION_20 = 20
/** General purpose bit flag indicating UTF-8 encoded names and comments / Флаг кодировки UTF-8 для имён файлов и комментариев */
const UTF8_GENERAL_FLAG = 0x0800

/** Minimum supported MS-DOS calendar year / Минимально поддерживаемый год MS-DOS */
const DOS_MINIMUM_YEAR = 1980
/** Maximum supported MS-DOS calendar year / Максимально поддерживаемый год MS-DOS */
const DOS_MAXIMUM_YEAR = 2107

/** Maximum unsigned 16-bit value for standard PKZIP fields / Максимальное беззнаковое 16-битное значение для стандартных полей PKZIP */
const MAXIMUM_UINT16 = 0xFFFF
/** Maximum unsigned 32-bit value for standard PKZIP fields / Максимальное беззнаковое 32-битное значение для стандартных полей PKZIP */
const MAXIMUM_UINT32 = 0xFFFFFFFF

/**
 * Serializes prepared ZIP archive entries into a PKZIP binary buffer, writing local file headers,
 * central directory headers, end of central directory record, and MS-DOS timestamps.
 *
 * Сериализует подготовленные записи ZIP-архива в бинарный буфер формата PKZIP, записывая локальные заголовки,
 * заголовки центральной директории, завершающую запись и метки времени MS-DOS.
 */
export class ZipWriter {
  /**
   * Returns the total byte size of a central directory header for an entry with the given name length.
   *
   * Возвращает размер заголовка центральной директории в байтах для указанной длины имени файла.
   * @param nameByteLength UTF-8 encoded file name length in bytes / Длина имени файла в UTF-8 в байтах
   * @returns Central directory header byte size / Размер заголовка центральной директории в байтах
   */
  getCentralDirectoryHeaderSize(nameByteLength: number): number {
    return CENTRAL_DIRECTORY_HEADER_SIZE + nameByteLength
  }

  /**
   * Returns the total byte size of the end of central directory record including comment bytes.
   *
   * Возвращает размер завершающей записи центральной директории с учётом байтов комментария.
   * @param commentByteLength UTF-8 encoded comment length in bytes / Длина комментария в UTF-8 в байтах
   * @returns End of central directory record byte size / Размер завершающей записи в байтах
   */
  getEndOfCentralDirectorySize(commentByteLength: number): number {
    return END_OF_CENTRAL_DIRECTORY_SIZE + commentByteLength
  }

  /**
   * Returns the total byte size of a local file header combined with its file name and payload.
   *
   * Возвращает суммарный размер локального заголовка файла вместе с именем и полезными данными.
   * @param nameByteLength UTF-8 encoded file name length in bytes / Длина имени файла в UTF-8 в байтах
   * @param payloadByteLength Encoded payload length in bytes / Длина закодированных данных в байтах
   * @returns Local file record byte size / Размер локальной записи файла в байтах
   */
  getLocalFileRecordSize(
    nameByteLength: number,
    payloadByteLength: number
  ): number {
    return LOCAL_FILE_HEADER_SIZE + nameByteLength + payloadByteLength
  }

  /**
   * Converts a Date, numeric timestamp, or date string into MS-DOS time and date bitfields.
   *
   * Преобразует объект Date, числовую метку времени или строку даты в битовые поля времени и даты MS-DOS.
   * @param modifiedAt Optional modification timestamp / Опциональная дата и время модификации
   * @returns Encoded MS-DOS timestamp / Закодированная метка времени MS-DOS
   */
  getTimestamp(modifiedAt?: Date | number | string): ZipArchiveTimestamp {
    const parsedDate = modifiedAt === undefined
      ? new Date()
      : (modifiedAt instanceof Date ? modifiedAt : new Date(modifiedAt))
    const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate

    const clampedYear = Math.min(
      DOS_MAXIMUM_YEAR,
      Math.max(DOS_MINIMUM_YEAR, validDate.getFullYear())
    )
    const month = validDate.getMonth() + 1
    const day = validDate.getDate()
    const hours = validDate.getHours()
    const minutes = validDate.getMinutes()
    const seconds = validDate.getSeconds()

    return {
      time: ((hours & 0x1F) << 11) | ((minutes & 0x3F) << 5) | ((seconds >> 1) & 0x1F),
      date: (((clampedYear - DOS_MINIMUM_YEAR) & 0x7F) << 9) | ((month & 0x0F) << 5) | (day & 0x1F)
    }
  }

  /**
   * Assembles a complete PKZIP binary buffer from prepared entries, timestamp, and archive comment.
   *
   * Собирает полный бинарный буфер PKZIP из подготовленных записей, метки времени и комментария архива.
   * @param entries Prepared archive entries / Подготовленные записи архива
   * @param timestamp MS-DOS encoded timestamp / Метка времени в формате MS-DOS
   * @param commentBytes UTF-8 encoded archive comment bytes / Байты комментария архива в UTF-8
   * @returns Complete binary ZIP archive / Готовый бинарный ZIP-архив
   */
  write(
    entries: readonly ZipEncodedEntry[],
    timestamp: ZipArchiveTimestamp,
    commentBytes: Uint8Array = new Uint8Array(0)
  ): Uint8Array {
    let centralDirectoryOffset = 0
    let centralDirectorySize = 0

    for (const entry of entries) {
      centralDirectoryOffset += this.getLocalFileRecordSize(
        entry.nameBytes.length,
        entry.compressedData.length
      )
      centralDirectorySize += this.getCentralDirectoryHeaderSize(entry.nameBytes.length)
    }

    const totalSize = centralDirectoryOffset
      + centralDirectorySize
      + this.getEndOfCentralDirectorySize(commentBytes.length)

    this.validateLimits(
      entries,
      commentBytes,
      centralDirectoryOffset,
      centralDirectorySize,
      totalSize
    )

    const archive = new Uint8Array(totalSize)
    const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength)

    for (const entry of entries) {
      this.writeLocalFileHeader(archive, view, entry, timestamp)
    }

    let centralOffset = centralDirectoryOffset

    for (const entry of entries) {
      centralOffset = this.writeCentralDirectoryHeader(
        archive,
        view,
        entry,
        timestamp,
        centralOffset
      )
    }

    this.writeEndOfCentralDirectory(
      archive,
      view,
      entries.length,
      centralDirectorySize,
      centralDirectoryOffset,
      commentBytes,
      centralOffset
    )

    return archive
  }

  /**
   * Validates that entry counts, lengths, and offsets fit within standard 32-bit PKZIP limits.
   *
   * Проверяет, что количество записей, длины и смещения укладываются в стандартные 32-битные лимиты PKZIP.
   * @param entries Prepared archive entries / Подготовленные записи архива
   * @param commentBytes UTF-8 encoded archive comment bytes / Байты комментария архива в UTF-8
   * @param centralDirectoryOffset Start offset of the central directory / Начальное смещение центральной директории
   * @param centralDirectorySize Total byte size of the central directory / Общий размер центральной директории в байтах
   * @param totalSize Total byte size of the archive / Общий размер архива в байтах
   */
  protected validateLimits(
    entries: readonly ZipEncodedEntry[],
    commentBytes: Uint8Array,
    centralDirectoryOffset: number,
    centralDirectorySize: number,
    totalSize: number
  ): void {
    if (entries.length > MAXIMUM_UINT16) {
      ErrorCenterThrow.on({
        group: 'zip',
        code: 'tooManyEntries',
        message: `ZIP archive cannot exceed ${MAXIMUM_UINT16} entries.`,
        details: { entryCount: entries.length }
      })
    }

    if (commentBytes.length > MAXIMUM_UINT16) {
      ErrorCenterThrow.on({
        group: 'zip',
        code: 'commentTooLong',
        message: `ZIP comment cannot exceed ${MAXIMUM_UINT16} bytes.`,
        details: { commentLength: commentBytes.length }
      })
    }

    for (const entry of entries) {
      if (entry.nameBytes.length > MAXIMUM_UINT16) {
        ErrorCenterThrow.on({
          group: 'zip',
          code: 'nameTooLong',
          message: `ZIP entry name cannot exceed ${MAXIMUM_UINT16} bytes.`,
          details: { nameLength: entry.nameBytes.length }
        })
      }

      if (
        entry.uncompressedSize > MAXIMUM_UINT32
        || entry.compressedData.length > MAXIMUM_UINT32
        || entry.localHeaderOffset > MAXIMUM_UINT32
      ) {
        ErrorCenterThrow.on({
          group: 'zip',
          code: 'archiveTooLarge',
          message: `ZIP entry exceeds the standard ${MAXIMUM_UINT32}-byte limit.`,
          details: {
            uncompressedSize: entry.uncompressedSize,
            compressedSize: entry.compressedData.length,
            localHeaderOffset: entry.localHeaderOffset
          }
        })
      }
    }

    if (
      centralDirectoryOffset > MAXIMUM_UINT32
      || centralDirectorySize > MAXIMUM_UINT32
      || totalSize > MAXIMUM_UINT32
    ) {
      ErrorCenterThrow.on({
        group: 'zip',
        code: 'archiveTooLarge',
        message: `ZIP archive exceeds the standard ${MAXIMUM_UINT32}-byte limit.`,
        details: {
          centralDirectoryOffset,
          centralDirectorySize,
          totalSize
        }
      })
    }
  }

  /**
   * Writes a central directory file header into the target archive buffer and returns the next offset.
   *
   * Записывает заголовок файла центральной директории в буфер архива и возвращает следующее смещение.
   * @param archive Target archive buffer / Итоговый буфер архива
   * @param view DataView bound to the archive buffer / DataView буфера архива
   * @param entry Prepared archive entry / Подготовленная запись архива
   * @param timestamp MS-DOS encoded timestamp / Метка времени в формате MS-DOS
   * @param offset Byte offset where the header starts / Смещение начала заголовка в байтах
   * @returns Byte offset immediately after the written header / Смещение сразу после записанного заголовка
   */
  protected writeCentralDirectoryHeader(
    archive: Uint8Array,
    view: DataView,
    entry: ZipEncodedEntry,
    timestamp: ZipArchiveTimestamp,
    offset: number
  ): number {
    view.setUint32(offset, CENTRAL_DIRECTORY_HEADER_SIGNATURE, true)
    view.setUint16(offset + 4, ZIP_VERSION_20, true)
    view.setUint16(offset + 6, ZIP_VERSION_20, true)
    view.setUint16(offset + 8, UTF8_GENERAL_FLAG, true)
    view.setUint16(offset + 10, entry.compressionMethod, true)
    view.setUint16(offset + 12, timestamp.time, true)
    view.setUint16(offset + 14, timestamp.date, true)
    view.setUint32(offset + 16, entry.checksum, true)
    view.setUint32(offset + 20, entry.compressedData.length, true)
    view.setUint32(offset + 24, entry.uncompressedSize, true)
    view.setUint16(offset + 28, entry.nameBytes.length, true)
    view.setUint16(offset + 30, 0, true)
    view.setUint16(offset + 32, 0, true)
    view.setUint16(offset + 34, 0, true)
    view.setUint16(offset + 36, 0, true)
    view.setUint32(offset + 38, 0, true)
    view.setUint32(offset + 42, entry.localHeaderOffset, true)

    archive.set(entry.nameBytes, offset + CENTRAL_DIRECTORY_HEADER_SIZE)

    return offset + this.getCentralDirectoryHeaderSize(entry.nameBytes.length)
  }

  /**
   * Writes the end of central directory record into the target archive buffer.
   *
   * Записывает завершающую запись центральной директории в буфер архива.
   * @param archive Target archive buffer / Итоговый буфер архива
   * @param view DataView bound to the archive buffer / DataView буфера архива
   * @param entryCount Total number of entries in the archive / Общее количество файлов в архиве
   * @param centralDirectorySize Total byte size of the central directory / Общий размер центральной директории в байтах
   * @param centralDirectoryOffset Start offset of the central directory / Начальное смещение центральной директории
   * @param commentBytes UTF-8 encoded archive comment bytes / Байты комментария архива в UTF-8
   * @param offset Byte offset where the record starts / Смещение начала записи в байтах
   */
  protected writeEndOfCentralDirectory(
    archive: Uint8Array,
    view: DataView,
    entryCount: number,
    centralDirectorySize: number,
    centralDirectoryOffset: number,
    commentBytes: Uint8Array,
    offset: number
  ): void {
    view.setUint32(offset, END_OF_CENTRAL_DIRECTORY_SIGNATURE, true)
    view.setUint16(offset + 4, 0, true)
    view.setUint16(offset + 6, 0, true)
    view.setUint16(offset + 8, entryCount, true)
    view.setUint16(offset + 10, entryCount, true)
    view.setUint32(offset + 12, centralDirectorySize, true)
    view.setUint32(offset + 16, centralDirectoryOffset, true)
    view.setUint16(offset + 20, commentBytes.length, true)

    if (commentBytes.length > 0) {
      archive.set(commentBytes, offset + END_OF_CENTRAL_DIRECTORY_SIZE)
    }
  }

  /**
   * Writes a local file header and its payload bytes into the target archive buffer.
   *
   * Записывает локальный заголовок файла и его данные в итоговый буфер архива.
   * @param archive Target archive buffer / Итоговый буфер архива
   * @param view DataView bound to the archive buffer / DataView буфера архива
   * @param entry Prepared archive entry / Подготовленная запись архива
   * @param timestamp MS-DOS encoded timestamp / Метка времени в формате MS-DOS
   */
  protected writeLocalFileHeader(
    archive: Uint8Array,
    view: DataView,
    entry: ZipEncodedEntry,
    timestamp: ZipArchiveTimestamp
  ): void {
    const offset = entry.localHeaderOffset

    view.setUint32(offset, LOCAL_FILE_HEADER_SIGNATURE, true)
    view.setUint16(offset + 4, ZIP_VERSION_20, true)
    view.setUint16(offset + 6, UTF8_GENERAL_FLAG, true)
    view.setUint16(offset + 8, entry.compressionMethod, true)
    view.setUint16(offset + 10, timestamp.time, true)
    view.setUint16(offset + 12, timestamp.date, true)
    view.setUint32(offset + 14, entry.checksum, true)
    view.setUint32(offset + 18, entry.compressedData.length, true)
    view.setUint32(offset + 22, entry.uncompressedSize, true)
    view.setUint16(offset + 26, entry.nameBytes.length, true)
    view.setUint16(offset + 28, 0, true)

    archive.set(entry.nameBytes, offset + LOCAL_FILE_HEADER_SIZE)
    archive.set(entry.compressedData, offset + LOCAL_FILE_HEADER_SIZE + entry.nameBytes.length)
  }
}
