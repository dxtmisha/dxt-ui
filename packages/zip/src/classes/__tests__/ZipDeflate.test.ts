// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { ZipDeflate } from '../ZipDeflate'
import { type ZipCompressionLevel } from '../../types/zipTypes'

async function inflateRawBytes(payload: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([payload.slice()])
    .stream()
    .pipeThrough(new DecompressionStream('deflate-raw'))
  const buffer = await new Response(stream).arrayBuffer()
  return new Uint8Array(buffer)
}

describe('ZipDeflate', () => {
  it('returns undefined for level 0 or inputs shorter than 3 bytes', () => {
    const deflate = new ZipDeflate()

    expect(deflate.compress(new TextEncoder().encode('repeat '.repeat(20)), 0)).toBeUndefined()
    expect(deflate.compress(new Uint8Array(0), 6)).toBeUndefined()
    expect(deflate.compress(new Uint8Array([1, 2]), 6)).toBeUndefined()
  })

  it.each<ZipCompressionLevel>([1, 3, 6, 9])(
    'compresses repetitive text cleanly at level %i and round-trips via DecompressionStream',
    async (level) => {
      const deflate = new ZipDeflate()
      const text = 'The quick brown fox jumps over the lazy dog. '.repeat(80)
      const input = new TextEncoder().encode(text)
      const compressed = deflate.compress(input, level)

      expect(compressed).toBeDefined()
      expect(compressed!.length).toBeLessThan(input.length * 0.25)

      const restored = await inflateRawBytes(compressed!)
      expect(new TextDecoder().decode(restored)).toBe(text)
    }
  )

  it('handles exact 32 KiB sliding window boundary distances and max 258-byte matches', async () => {
    const deflate = new ZipDeflate()
    const payload = new Uint8Array(70000)
    let seed = 0x9E3779B9

    for (let index = 0; index < payload.length; index++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      payload[index] = (seed >>> 24) & 0xFF
    }

    const repeated = new Uint8Array(300).fill(0x41)
    payload.set(repeated, 0)
    payload.set(repeated, 32767)
    payload.set(repeated, 32768)
    payload.set(repeated, 32769)

    const compressible = new Uint8Array(payload.length + 20000)
    compressible.set(payload, 0)
    compressible.fill(0x42, payload.length)

    const compressed = deflate.compress(compressible, 6)

    expect(compressed).toBeDefined()
    expect(compressed!.length).toBeLessThan(compressible.length)

    const restored = await inflateRawBytes(compressed!)
    expect(restored).toEqual(compressible)
  })

  it('returns undefined when payload is incompressible', () => {
    const deflate = new ZipDeflate()
    const randomBytes = new Uint8Array(1024)
    let seed = 0x12345678

    for (let index = 0; index < randomBytes.length; index++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      randomBytes[index] = (seed >>> 24) & 0xFF
    }

    expect(deflate.compress(randomBytes, 6)).toBeUndefined()
  })

  it('returns a right-sized ArrayBuffer without retaining the temporary scratch buffer', () => {
    const deflate = new ZipDeflate()
    const input = new TextEncoder().encode('A'.repeat(20000))
    const compressed = deflate.compress(input, 6)

    expect(compressed).toBeDefined()
    expect(compressed!.buffer.byteLength).toBe(compressed!.byteLength)
    expect(compressed!.buffer.byteLength).toBeLessThan(1000)
  })
})
