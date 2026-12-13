import { afterEach, describe, expect, it, vi } from 'vitest'
import { Ai } from '../Ai'
import { AiProviders } from '../Ai/AiProviders'
import type { AiProviderWrapper } from '../../types/aiTypes'

const { generateTextMock, streamTextMock } = vi.hoisted(() => ({
  generateTextMock: vi.fn(),
  streamTextMock: vi.fn()
}))

vi.mock('ai', () => ({
  generateText: generateTextMock,
  streamText: streamTextMock
}))

describe('Ai', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('accumulates and resets prompt, images, and contents and initializes lazily via AiProviders', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    generateTextMock.mockResolvedValue({ text: 'generated reply' })

    const mockModel = { modelId: 'grok-3' } as never
    const providerFactory = vi.fn().mockReturnValue(mockModel)
    const wrapper = vi.fn<AiProviderWrapper>().mockResolvedValue(providerFactory)
    AiProviders.add('xai', wrapper)

    const ai = new Ai({
      provider: 'xai',
      key: 'api-key-1',
      model: 'grok-3',
      compress: { maxSize: 1024, mime: 'image/webp' },
      options: { temperature: 0.2 }
    })

    expect(ai.getConfig().isCompress()).toBe(true)
    expect(ai.getConfig().getCompress()).toEqual({ maxSize: 1024, mime: 'image/webp' })

    ai.getImages().add({ mime: 'image/png', base64: 'abc' })
    ai.getFiles().add({ mime: 'application/pdf', filename: 'doc.pdf', base64: 'pdf123' })
    ai.getContents().add('Static doc')
    ai.getPrompt().add('System rule')

    expect(ai.getPrompt().get()).toBe('\nSystem rule')
    expect(ai.getImages().get()).toEqual([{ mime: 'image/png', base64: 'abc' }])
    expect(ai.getFiles().get()).toEqual([{ mime: 'application/pdf', filename: 'doc.pdf', base64: 'pdf123' }])
    expect(ai.getContents().get()).toEqual(['Static doc'])

    const result = await ai.generate('Build Button', false)
    expect(result).toBe('generated reply')
    expect(wrapper).toHaveBeenCalledWith({
      provider: 'xai',
      key: 'api-key-1',
      model: 'grok-3',
      compress: { maxSize: 1024, mime: 'image/webp' },
      options: { temperature: 0.2 }
    })
    expect(providerFactory).toHaveBeenCalledWith('grok-3')
    expect(generateTextMock).toHaveBeenCalledWith({
      temperature: 0.2,
      model: mockModel,
      system: 'System rule',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'file', mediaType: 'image/png', data: 'abc' },
            { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'pdf123' },
            { type: 'text', text: 'Static doc' },
            { type: 'text', text: 'Build Button' }
          ]
        }
      ]
    })

    // Switching model reuses providerFactory without re-importing wrapper
    ai.getConfig().setModel('grok-4')
    expect(providerFactory).toHaveBeenCalledWith('grok-4')

    // Updating compress in config syncs AiImages without resetting client
    ai.getConfig().setCompress({ maxSize: 640, mime: 'image/jpeg' })
    expect(ai.getConfig().getCompress()).toEqual({ maxSize: 640, mime: 'image/jpeg' })
    ai.getConfig().setCompress(false)
    expect(ai.getConfig().isCompress()).toBe(false)

    // Switching key resets initialized client
    ai.getConfig().setKey('api-key-2')
    await ai.generate('Second call', false)
    expect(wrapper).toHaveBeenCalledTimes(2)
    expect(wrapper).toHaveBeenLastCalledWith({
      provider: 'xai',
      key: 'api-key-2',
      model: 'grok-4',
      compress: false,
      options: { temperature: 0.2 }
    })

    ai.reset()
    expect(ai.getPrompt().get()).toBe('')
    expect(ai.getImages().get()).toEqual([])
    expect(ai.getFiles().get()).toEqual([])
    expect(ai.getContents().get()).toEqual([])
  })

  it('supports retries with backoff, exitOnError, and generateStream()', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never)

    generateTextMock
      .mockRejectedValueOnce(new Error('temporary error'))
      .mockResolvedValueOnce({ text: 'recovered' })

    AiProviders.add('mock', () => ({ modelId: 'model-1' } as never))

    const ai = new Ai({
      key: 'key',
      model: 'model-1',
      provider: 'mock',
      maxRetries: 1
    })

    const recovered = await ai.generate('Ping', false)
    expect(recovered).toBe('recovered')
    expect(generateTextMock).toHaveBeenCalledTimes(2)

    ai.getConfig().setMaxRetries(0)
    generateTextMock.mockRejectedValueOnce(new Error('fatal'))
    expect(await ai.generate('Fail', true)).toBe('')
    expect(exitSpy).toHaveBeenCalledWith(1)

    streamTextMock.mockReturnValue({
      textStream: (async function* () {
        yield 'Hello '
        yield 'stream'
      })()
    })

    const chunks: string[] = []
    for await (const chunk of ai.generateStream('Stream me')) {
      chunks.push(chunk)
    }
    expect(chunks).toEqual(['Hello ', 'stream'])
  })
})
