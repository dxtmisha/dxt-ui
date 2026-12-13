import { describe, expect, it } from 'vitest'
import { AiFiles } from '../AiFiles'

describe('AiFiles', () => {
  it('adds, returns defensive copy, converts to FilePart[], and resets files', () => {
    const files = new AiFiles()

    files
      .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'pdfBase64' })
      .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

    expect(files.get()).toEqual([
      { mime: 'application/pdf', filename: 'spec.pdf', base64: 'pdfBase64' },
      { mime: 'text/plain', url: 'https://example.com/notes.txt' }
    ])

    // Immutability of returned array
    files.get().push({ mime: 'text/csv', base64: 'mutated' })
    expect(files.get()).toHaveLength(2)

    expect(files.toParts()).toEqual([
      { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'pdfBase64' },
      { type: 'file', mediaType: 'text/plain', data: new URL('https://example.com/notes.txt') }
    ])

    files.reset()
    expect(files.get()).toEqual([])
    expect(files.toParts()).toEqual([])
  })
})
