// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Zip } from '../Zip'

async function extractSingleFile(archive: Uint8Array): Promise<string> {
  const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength)
  const compressionMethod = view.getUint16(8, true)
  const compressedSize = view.getUint32(18, true)
  const nameLength = view.getUint16(26, true)
  const extraLength = view.getUint16(28, true)
  const payloadStart = 30 + nameLength + extraLength
  const payload = archive.subarray(payloadStart, payloadStart + compressedSize)

  if (compressionMethod === 8) {
    const decompression = new DecompressionStream('deflate-raw')
    const writer = decompression.writable.getWriter()
    void writer.write(payload.slice())
    void writer.close()
    const reader = decompression.readable.getReader()
    const chunks: Uint8Array[] = []
    let totalLength = 0

    while (true) {
      const { done, value } = await reader.read()

      if (done) {
        break
      }

      chunks.push(value)
      totalLength += value.length
    }

    const result = new Uint8Array(totalLength)
    let offset = 0

    for (const chunk of chunks) {
      result.set(chunk, offset)
      offset += chunk.length
    }

    return new TextDecoder().decode(result)
  }

  return new TextDecoder().decode(payload)
}

describe('Zip', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('reports empty state and returns undefined buffer when no files exist', () => {
    const zip = new Zip('empty.zip')

    expect(zip.is()).toBe(false)
    expect(zip.get()).toBeUndefined()
  })

  it('adds strings, Uint8Array, ArrayBuffer, ArrayBufferView, and empty strings', () => {
    const zip = new Zip('bundle.zip')
    const rawBuffer = new Uint8Array([1, 2, 3, 4]).buffer
    const subView = new DataView(rawBuffer, 1, 2)

    zip
      .addFile('hello.txt', 'hello world '.repeat(10))
      .addFile('empty.txt', '')
      .addFile('raw.bin', new Uint8Array([9, 8, 7]))
      .addFile('array-buffer.bin', rawBuffer)
      .addFile('view.bin', subView)
      .addFile('ignored.txt', undefined)

    expect(zip.is()).toBe(true)

    const archive = zip.get()
    expect(archive).toBeInstanceOf(Uint8Array)
    expect(zip.get()).toBe(archive)
  })

  it('invalidates cached buffer when adding, removing, or changing options', async () => {
    const zip = new Zip('cache.zip', { level: 0 })

    zip.addFile('data.txt', 'repeat '.repeat(50))
    const storedBuffer = zip.get()

    expect(storedBuffer).toBeDefined()
    expect(await extractSingleFile(storedBuffer!)).toBe('repeat '.repeat(50))

    zip.setOptions({ level: 6 })
    const compressedBuffer = zip.get()

    expect(compressedBuffer).toBeDefined()
    expect(compressedBuffer).not.toBe(storedBuffer)
    expect(compressedBuffer!.length).toBeLessThan(storedBuffer!.length)
    expect(await extractSingleFile(compressedBuffer!)).toBe('repeat '.repeat(50))

    zip.addFile('data.txt', 'updated content')
    const updatedBuffer = zip.get()

    expect(updatedBuffer).not.toBe(compressedBuffer)
    expect(await extractSingleFile(updatedBuffer!)).toBe('updated content')

    zip.removeFile('data.txt')
    expect(zip.is()).toBe(false)
    expect(zip.get()).toBeUndefined()
  })

  it('triggers browser download on save() and defers object URL revocation to next tick', () => {
    vi.useFakeTimers()

    const createObjectUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-zip')
    const revokeObjectUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)

    const zip = new Zip('initial.zip')
    zip
      .setName('export.zip')
      .addFile('config.json', JSON.stringify({ version: '1.0' }))
      .save()

    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1)
    expect(clickSpy).toHaveBeenCalledTimes(1)
    expect(revokeObjectUrlSpy).not.toHaveBeenCalled()

    vi.runAllTimers()
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith('blob:mock-zip')
  })

  it('prevents prototype pollution on __proto__ and ignores inherited keys in removeFile', () => {
    const zip = new Zip('safe.zip')
    zip.addFile('valid.txt', 'hello')
    const initialBuffer = zip.get()

    zip.removeFile('toString')
    zip.removeFile('constructor')
    expect(zip.get()).toBe(initialBuffer)

    zip.addFile('__proto__', 'payload')
    expect(zip.get()).not.toBe(initialBuffer)
    expect(({} as Record<string, unknown>).polluted).toBeUndefined()
  })

  it('revokes object URL even if anchor click throws during save()', () => {
    const createObjectUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-error')
    const revokeObjectUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
      throw new Error('click blocked')
    })

    const zip = new Zip('error.zip').addFile('file.txt', 'content')

    expect(() => zip.save()).toThrow('click blocked')
    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1)
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith('blob:mock-error')
  })
})
