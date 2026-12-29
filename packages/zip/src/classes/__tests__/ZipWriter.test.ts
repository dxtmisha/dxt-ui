// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'
import { ZipWriter } from '../ZipWriter'
import { type ZipEncodedEntry } from '../../types/zipTypes'

describe('ZipWriter', () => {
  afterEach(() => {
    ErrorCenter.setIsConsole(true)
  })

  it('encodes MS-DOS timestamps and clamps out-of-range years to 1980..2107', () => {
    const writer = new ZipWriter()
    const normal = writer.getTimestamp(new Date(2026, 4, 15, 14, 30, 20))
    const tooEarly = writer.getTimestamp(new Date(1970, 0, 1, 0, 0, 0))
    const tooLate = writer.getTimestamp(new Date(2200, 11, 31, 23, 59, 58))

    expect(normal).toEqual({
      time: (14 << 11) | (30 << 5) | 10,
      date: ((2026 - 1980) << 9) | (5 << 5) | 15
    })
    expect((tooEarly.date >>> 9) + 1980).toBe(1980)
    expect((tooLate.date >>> 9) + 1980).toBe(2107)
  })

  it('computes exact PKZIP header and record byte sizes', () => {
    const writer = new ZipWriter()

    expect(writer.getLocalFileRecordSize(10, 100)).toBe(140)
    expect(writer.getCentralDirectoryHeaderSize(10)).toBe(56)
    expect(writer.getEndOfCentralDirectorySize(12)).toBe(34)
  })

  it('writes valid local header, central directory, and end of central directory signatures', () => {
    const writer = new ZipWriter()
    const textEncoder = new TextEncoder()
    const payload = textEncoder.encode('123456789')
    const nameBytes = textEncoder.encode('hello.txt')
    const commentBytes = textEncoder.encode('zip-comment')
    const timestamp = writer.getTimestamp(new Date(2026, 0, 2, 3, 4, 6))

    const entry: ZipEncodedEntry = {
      nameBytes,
      compressionMethod: 0,
      checksum: 0xCBF43926,
      compressedData: payload,
      uncompressedSize: payload.length,
      localHeaderOffset: 0
    }

    const archive = writer.write([entry], timestamp, commentBytes)
    const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength)
    const centralOffset = writer.getLocalFileRecordSize(nameBytes.length, payload.length)
    const endOffset = centralOffset + writer.getCentralDirectoryHeaderSize(nameBytes.length)

    expect(archive.length).toBe(endOffset + writer.getEndOfCentralDirectorySize(commentBytes.length))
    expect(view.getUint32(0, true)).toBe(0x04034B50)
    expect(view.getUint32(centralOffset, true)).toBe(0x02014B50)
    expect(view.getUint32(endOffset, true)).toBe(0x06054B50)
    expect(view.getUint16(endOffset + 8, true)).toBe(1)
    expect(view.getUint32(endOffset + 16, true)).toBe(centralOffset)
    expect(view.getUint16(endOffset + 20, true)).toBe(commentBytes.length)
  })

  it('throws structured ErrorCenterError when standard PKZIP 16-bit or 32-bit limits are exceeded', () => {
    ErrorCenter.setIsConsole(false)

    const writer = new ZipWriter()
    const timestamp = writer.getTimestamp(new Date(2026, 0, 1))
    const emptyPayload = new Uint8Array(0)
    const shortName = new TextEncoder().encode('a.txt')

    const oversizedComment = new Uint8Array(0x10000)
    expect(() => writer.write([], timestamp, oversizedComment)).toThrow(ErrorCenterError)

    const oversizedNameEntry: ZipEncodedEntry = {
      nameBytes: new Uint8Array(0x10000),
      compressionMethod: 0,
      checksum: 0,
      compressedData: emptyPayload,
      uncompressedSize: 0,
      localHeaderOffset: 0
    }
    expect(() => writer.write([oversizedNameEntry], timestamp)).toThrow(ErrorCenterError)

    const oversizedOffsetEntry: ZipEncodedEntry = {
      nameBytes: shortName,
      compressionMethod: 0,
      checksum: 0,
      compressedData: emptyPayload,
      uncompressedSize: 0x100000000,
      localHeaderOffset: 0
    }
    expect(() => writer.write([oversizedOffsetEntry], timestamp)).toThrow(ErrorCenterError)

    const baseEntry: ZipEncodedEntry = {
      nameBytes: shortName,
      compressionMethod: 0,
      checksum: 0,
      compressedData: emptyPayload,
      uncompressedSize: 0,
      localHeaderOffset: 0
    }
    const tooManyEntries = Array.from({ length: 0x10000 }, () => baseEntry)
    expect(() => writer.write(tooManyEntries, timestamp)).toThrow(ErrorCenterError)
  })
})
