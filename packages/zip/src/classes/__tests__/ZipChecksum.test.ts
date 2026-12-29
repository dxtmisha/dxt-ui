// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { ZipChecksum } from '../ZipChecksum'

describe('ZipChecksum', () => {
  it('returns 0 for an empty buffer', () => {
    const checksum = new ZipChecksum()

    expect(checksum.compute(new Uint8Array(0))).toBe(0)
  })

  it('matches the standard IEEE 802.3 CRC-32 test vector for "123456789"', () => {
    const checksum = new ZipChecksum()
    const payload = new TextEncoder().encode('123456789')

    expect(checksum.compute(payload)).toBe(0xCBF43926)
  })

  it('computes identical checksums for subarrays with non-zero byteOffset', () => {
    const checksum = new ZipChecksum()
    const backing = new TextEncoder().encode('___123456789___')
    const slice = backing.subarray(3, 12)

    expect(slice.byteOffset).toBe(3)
    expect(checksum.compute(slice)).toBe(0xCBF43926)
  })
})
