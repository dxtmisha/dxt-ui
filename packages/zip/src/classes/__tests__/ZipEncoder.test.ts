// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { ZipEncoder } from '../ZipEncoder'
import { type ZipCompressionLevel } from '../../types/zipTypes'

interface ParsedZipEntry {
  name: string
  compressionMethod: number
  checksum: number
  compressedSize: number
  uncompressedSize: number
  dosTime: number
  dosDate: number
  data: Uint8Array
}

interface ParsedZipArchive {
  entries: ParsedZipEntry[]
  comment: string
}

/**
 * Decompresses raw DEFLATE bytes using the standard Web Streams DecompressionStream API.
 */
async function inflateRawBytes(payload: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([payload.slice()])
    .stream()
    .pipeThrough(new DecompressionStream('deflate-raw'))
  const buffer = await new Response(stream).arrayBuffer()
  return new Uint8Array(buffer)
}

/**
 * Independent ZIP parser used by tests to validate archive structure and decompress DEFLATE entries.
 */
async function parseZipArchive(archive: Uint8Array): Promise<ParsedZipArchive> {
  const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength)
  const decoder = new TextDecoder()

  let endOfCentralDirectoryOffset = -1

  for (let offset = archive.length - 22; offset >= 0; offset--) {
    if (view.getUint32(offset, true) === 0x06054B50) {
      endOfCentralDirectoryOffset = offset
      break
    }
  }

  expect(endOfCentralDirectoryOffset).toBeGreaterThanOrEqual(0)

  const entryCount = view.getUint16(endOfCentralDirectoryOffset + 8, true)
  const totalEntryCount = view.getUint16(endOfCentralDirectoryOffset + 10, true)
  const centralDirectorySize = view.getUint32(endOfCentralDirectoryOffset + 12, true)
  const centralDirectoryOffset = view.getUint32(endOfCentralDirectoryOffset + 16, true)
  const commentLength = view.getUint16(endOfCentralDirectoryOffset + 20, true)

  expect(entryCount).toBe(totalEntryCount)
  expect(centralDirectoryOffset + centralDirectorySize).toBe(endOfCentralDirectoryOffset)

  const comment = decoder.decode(
    archive.subarray(
      endOfCentralDirectoryOffset + 22,
      endOfCentralDirectoryOffset + 22 + commentLength
    )
  )

  const entries: ParsedZipEntry[] = []
  let centralOffset = centralDirectoryOffset

  for (let index = 0; index < entryCount; index++) {
    expect(view.getUint32(centralOffset, true)).toBe(0x02014B50)

    const generalFlag = view.getUint16(centralOffset + 8, true)
    const compressionMethod = view.getUint16(centralOffset + 10, true)
    const dosTime = view.getUint16(centralOffset + 12, true)
    const dosDate = view.getUint16(centralOffset + 14, true)
    const checksum = view.getUint32(centralOffset + 16, true)
    const compressedSize = view.getUint32(centralOffset + 20, true)
    const uncompressedSize = view.getUint32(centralOffset + 24, true)
    const nameLength = view.getUint16(centralOffset + 28, true)
    const extraLength = view.getUint16(centralOffset + 30, true)
    const entryCommentLength = view.getUint16(centralOffset + 32, true)
    const localHeaderOffset = view.getUint32(centralOffset + 42, true)

    expect(generalFlag & 0x0800).toBe(0x0800)

    const centralName = decoder.decode(
      archive.subarray(centralOffset + 46, centralOffset + 46 + nameLength)
    )

    expect(view.getUint32(localHeaderOffset, true)).toBe(0x04034B50)
    expect(view.getUint16(localHeaderOffset + 8, true)).toBe(compressionMethod)
    expect(view.getUint32(localHeaderOffset + 14, true)).toBe(checksum)
    expect(view.getUint32(localHeaderOffset + 18, true)).toBe(compressedSize)
    expect(view.getUint32(localHeaderOffset + 22, true)).toBe(uncompressedSize)

    const localNameLength = view.getUint16(localHeaderOffset + 26, true)
    const localExtraLength = view.getUint16(localHeaderOffset + 28, true)
    const localName = decoder.decode(
      archive.subarray(localHeaderOffset + 30, localHeaderOffset + 30 + localNameLength)
    )

    expect(localName).toBe(centralName)

    const payloadStart = localHeaderOffset + 30 + localNameLength + localExtraLength
    const rawPayload = archive.subarray(payloadStart, payloadStart + compressedSize)
    const data = compressionMethod === 8
      ? await inflateRawBytes(rawPayload)
      : rawPayload

    expect(data.length).toBe(uncompressedSize)

    entries.push({
      name: centralName,
      compressionMethod,
      checksum,
      compressedSize,
      uncompressedSize,
      dosTime,
      dosDate,
      data
    })

    centralOffset += 46 + nameLength + extraLength + entryCommentLength
  }

  expect(centralOffset).toBe(centralDirectoryOffset + centralDirectorySize)

  return { entries, comment }
}

describe('ZipEncoder', () => {
  it('computes the standard IEEE 802.3 CRC-32 vector for "123456789"', async () => {
    const encoder = new ZipEncoder({ level: 0 })
    const payload = new TextEncoder().encode('123456789')
    const archive = encoder.encode({ 'vector.txt': payload })
    const parsed = await parseZipArchive(archive)

    expect(parsed.entries).toHaveLength(1)
    expect(parsed.entries[0]!.checksum).toBe(0xCBF43926)
    expect(parsed.entries[0]!.compressionMethod).toBe(0)
    expect(new TextDecoder().decode(parsed.entries[0]!.data)).toBe('123456789')
  })

  it.each<ZipCompressionLevel>([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])(
    'produces valid archives at compression level %i',
    async (level) => {
      const encoder = new ZipEncoder({ level })
      const jsonContent = JSON.stringify(
        Array.from({ length: 80 }, (_, index) => ({
          id: `node-${index}`,
          name: `Button Variant ${index % 5}`,
          styles: {
            display: 'flex',
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: '#ffffff'
          }
        }))
      )
      const payload = new TextEncoder().encode(jsonContent)
      const archive = encoder.encode({ 'styles/data.json': payload })
      const parsed = await parseZipArchive(archive)

      expect(parsed.entries).toHaveLength(1)
      expect(new TextDecoder().decode(parsed.entries[0]!.data)).toBe(jsonContent)

      if (level === 0) {
        expect(parsed.entries[0]!.compressionMethod).toBe(0)
        expect(parsed.entries[0]!.compressedSize).toBe(payload.length)
      } else {
        expect(parsed.entries[0]!.compressionMethod).toBe(8)
        expect(parsed.entries[0]!.compressedSize).toBeLessThan(payload.length * 0.4)
      }
    }
  )

  it('handles large payloads exceeding the 32 KiB sliding window and 258-byte max match', async () => {
    const encoder = new ZipEncoder({ level: 6 })
    const repeatedBlock = 'A'.repeat(1000)
    const variedBlocks = Array.from(
      { length: 120 },
      (_, index) => `section-${index}: ${'Lorem ipsum dolor sit amet, '.repeat(15)}\n`
    ).join('')
    const text = `${repeatedBlock}\n${variedBlocks}\n${repeatedBlock}`
    const payload = new TextEncoder().encode(text)

    expect(payload.length).toBeGreaterThan(50000)

    const archive = encoder.encode({ 'large/report.txt': payload })
    const parsed = await parseZipArchive(archive)

    expect(parsed.entries).toHaveLength(1)
    expect(parsed.entries[0]!.compressionMethod).toBe(8)
    expect(parsed.entries[0]!.compressedSize).toBeLessThan(payload.length * 0.2)
    expect(new TextDecoder().decode(parsed.entries[0]!.data)).toBe(text)
  })

  it('falls back to STORE when input is empty, tiny, or incompressible', async () => {
    const encoder = new ZipEncoder({ level: 6 })
    const randomBytes = new Uint8Array(2048)
    let seed = 0x12345678

    for (let index = 0; index < randomBytes.length; index++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      randomBytes[index] = (seed >>> 24) & 0xFF
    }

    const archive = encoder.encode({
      'empty.txt': new Uint8Array(0),
      'tiny.bin': new Uint8Array([42, 99]),
      'random.bin': randomBytes
    })
    const parsed = await parseZipArchive(archive)

    expect(parsed.entries).toHaveLength(3)
    expect(parsed.entries[0]!.compressionMethod).toBe(0)
    expect(parsed.entries[0]!.checksum).toBe(0)
    expect(parsed.entries[0]!.data.length).toBe(0)

    expect(parsed.entries[1]!.compressionMethod).toBe(0)
    expect(Array.from(parsed.entries[1]!.data)).toEqual([42, 99])

    expect(parsed.entries[2]!.compressionMethod).toBe(0)
    expect(parsed.entries[2]!.compressedSize).toBe(randomBytes.length)
    expect(parsed.entries[2]!.data).toEqual(randomBytes)
  })

  it('encodes UTF-8 filenames, archive comments, and custom modification timestamps', async () => {
    const modifiedAt = new Date(2026, 4, 15, 14, 30, 20)
    const encoder = new ZipEncoder({
      level: 6,
      modifiedAt,
      comment: 'Экспорт проекта 🎨'
    })

    const archive = encoder.encode({
      'папка/файл-🎨.txt': new TextEncoder().encode('Привет мир! '.repeat(20)),
      'assets/icon.svg': new TextEncoder().encode('<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z"/></svg>')
    })
    const parsed = await parseZipArchive(archive)

    expect(parsed.comment).toBe('Экспорт проекта 🎨')
    expect(parsed.entries.map(entry => entry.name)).toEqual([
      'папка/файл-🎨.txt',
      'assets/icon.svg'
    ])
    expect(new TextDecoder().decode(parsed.entries[0]!.data)).toBe('Привет мир! '.repeat(20))

    const expectedDosTime = (14 << 11) | (30 << 5) | (20 >> 1)
    const expectedDosDate = ((2026 - 1980) << 9) | (5 << 5) | 15

    expect(parsed.entries[0]!.dosTime).toBe(expectedDosTime)
    expect(parsed.entries[0]!.dosDate).toBe(expectedDosDate)
  })

  it('supports updating and overriding options via getOptions and setOptions', async () => {
    const encoder = new ZipEncoder({ level: 0 })

    expect(encoder.getOptions()).toEqual({ level: 0 })

    encoder.setOptions({ level: 6 })
    expect(encoder.getOptions()).toEqual({ level: 6 })

    const payload = new TextEncoder().encode('hello world '.repeat(30))
    const storedArchive = encoder.encode({ 'note.txt': payload }, { level: 0 })
    const compressedArchive = encoder.encode({ 'note.txt': payload })

    expect((await parseZipArchive(storedArchive)).entries[0]!.compressionMethod).toBe(0)
    expect((await parseZipArchive(compressedArchive)).entries[0]!.compressionMethod).toBe(8)
  })

  it('defaults non-finite runtime compression levels to 6 and isolates option mutations', async () => {
    const options = { level: 6 as ZipCompressionLevel }
    const encoder = new ZipEncoder(options)
    options.level = 0

    expect(encoder.getOptions().level).toBe(6)

    const payload = new TextEncoder().encode('non-finite-level '.repeat(40))
    const archive = encoder.encode({ 'test.txt': payload }, { level: Number.NaN as ZipCompressionLevel })
    const parsed = await parseZipArchive(archive)

    expect(parsed.entries[0]!.compressionMethod).toBe(8)
    expect(new TextDecoder().decode(parsed.entries[0]!.data)).toBe('non-finite-level '.repeat(40))
  })
})
