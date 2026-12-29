/** IEEE 802.3 CRC-32 reflected polynomial / Отражённый полином CRC-32 (IEEE 802.3) */
const CRC32_POLYNOMIAL = 0xEDB88320

/**
 * Computes IEEE 802.3 CRC-32 checksums for binary payloads using a lazily initialized 256-entry lookup table.
 *
 * Вычисляет контрольные суммы CRC-32 (IEEE 802.3) для бинарных данных с использованием ленивой таблицы на 256 элементов.
 */
export class ZipChecksum {
  /** Cached CRC-32 lookup table / Кэшированная таблица расчёта CRC-32 */
  private static table?: Uint32Array

  /**
   * Computes the unsigned 32-bit IEEE 802.3 CRC-32 checksum for the given byte sequence.
   *
   * Вычисляет беззнаковую 32-битную контрольную сумму CRC-32 (IEEE 802.3) для последовательности байтов.
   * @param data Input byte sequence / Входная последовательность байтов
   * @returns Unsigned 32-bit CRC-32 checksum / Беззнаковая 32-битная контрольная сумма CRC-32
   */
  compute(data: Uint8Array): number {
    const length = data.length

    if (length === 0) {
      return 0
    }

    const table = ZipChecksum.getTable()
    let checksum = 0xFFFFFFFF

    for (let index = 0; index < length; index++) {
      checksum = (table[(checksum ^ data[index]!) & 0xFF]!) ^ (checksum >>> 8)
    }

    return (checksum ^ 0xFFFFFFFF) >>> 0
  }

  /**
   * Returns or lazily builds the 256-entry IEEE 802.3 CRC-32 lookup table.
   *
   * Возвращает или лениво создаёт таблицу из 256 элементов для расчёта CRC-32 (IEEE 802.3).
   * @returns CRC-32 lookup table / Таблица расчёта CRC-32
   */
  private static getTable(): Uint32Array {
    if (!ZipChecksum.table) {
      const table = new Uint32Array(256)

      for (let index = 0; index < 256; index++) {
        let value = index

        for (let bit = 0; bit < 8; bit++) {
          value = (value & 1) !== 0
            ? (CRC32_POLYNOMIAL ^ (value >>> 1))
            : (value >>> 1)
        }

        table[index] = value >>> 0
      }

      ZipChecksum.table = table
    }

    return ZipChecksum.table
  }
}
