import { jsonSchema, tool, type ModelMessage } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiBase } from '../AiBase'
import { AiConfig } from '../AiConfig'
import { AiContents } from '../AiContents'
import { AiFiles } from '../AiFiles'
import { AiImages } from '../AiImages'
import { AiLogger } from '../AiLogger'
import { AiModel } from '../AiModel'
import { AiPrompt } from '../AiPrompt'
import { AiProviders } from '../AiProviders'
import { AiRunner } from '../AiRunner'
import { AiTools } from '../AiTools'
import type {
  AiGenerateResult,
  AiToolCallParams,
  AiTotalUsage
} from '../../../types/aiTypes'

class TestAiClient extends AiBase {
  buildMainContents(contents?: string): string {
    return this.getMainContents(contents)
  }

  buildToolParams(): AiToolCallParams | undefined {
    return this.getToolParams()
  }

  buildUserMessage(contents?: string): ModelMessage {
    return this.createUserMessage(contents)
  }

  clearPerTurnInput(): this {
    return this.resetInput()
  }

  async runCompressImages(): Promise<void> {
    await this.compressImages()
  }
}

describe('AiBase', () => {
  const pingTool = tool({
    description: 'Ping service',
    inputSchema: jsonSchema<{ host: string }>({
      type: 'object',
      properties: { host: { type: 'string' } },
      required: ['host']
    }),
    execute: async ({ host }) => ({ host, alive: true })
  })

  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy managers, config wiring, and return types)', () => {
    it('lazily initializes managers as stable per-instance singletons and isolates tool options from AiConfig', () => {
      const client = new TestAiClient({
        provider: 'openai',
        key: 'sk-test',
        model: 'gpt-4o',
        logger: false,
        tools: { pingTool },
        stopWhen: 3,
        toolChoice: 'auto'
      })

      expectTypeOf(client.getConfig()).toEqualTypeOf<AiConfig>()
      expectTypeOf(client.getContents()).toEqualTypeOf<AiContents>()
      expectTypeOf(client.getFiles()).toEqualTypeOf<AiFiles>()
      expectTypeOf(client.getImages()).toEqualTypeOf<AiImages>()
      expectTypeOf(client.getLastResult()).toEqualTypeOf<AiGenerateResult<unknown> | undefined>()
      expectTypeOf(client.getLogger()).toEqualTypeOf<AiLogger>()
      expectTypeOf(client.getModel()).toEqualTypeOf<AiModel>()
      expectTypeOf(client.getPrompt()).toEqualTypeOf<AiPrompt>()
      expectTypeOf(client.getRunner()).toEqualTypeOf<AiRunner>()
      expectTypeOf(client.getTools()).toEqualTypeOf<AiTools>()
      expectTypeOf(client.getTotalUsage()).toEqualTypeOf<AiTotalUsage>()

      expect(client.getConfig()).toBe(client.getConfig())
      expect(client.getContents()).toBe(client.getContents())
      expect(client.getFiles()).toBe(client.getFiles())
      expect(client.getImages()).toBe(client.getImages())
      expect(client.getLogger()).toBe(client.getLogger())
      expect(client.getModel()).toBe(client.getModel())
      expect(client.getPrompt()).toBe(client.getPrompt())
      expect(client.getRunner()).toBe(client.getRunner())
      expect(client.getTools()).toBe(client.getTools())

      // Tool configuration is routed to AiTools and stripped from AiConfig.get()
      expect(client.getConfig().get()).toEqual({
        provider: 'openai',
        key: 'sk-test',
        model: 'gpt-4o',
        logger: false,
        options: {}
      })
      expect(client.getTools().has('pingTool')).toBe(true)
      expect(client.getTools().getStopWhen()).toBe(3)
      expect(client.getTools().getToolChoice()).toBe('auto')
      expect(client.buildToolParams()).toEqual(expect.objectContaining({
        tools: { pingTool },
        toolChoice: 'auto',
        stopWhen: expect.any(Function)
      }))
    })

    it('returns zeroed getTotalUsage() and undefined getLastResult() without eagerly allocating AiRunner', () => {
      const client = new TestAiClient()

      expect(client.getLastResult()).toBeUndefined()
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
      expect(client.resetTotalUsage()).toBe(client)

      client.getRunner().setTotalUsage({
        inputTokens: 15,
        outputTokens: 25,
        totalTokens: 40,
        requests: 2
      })
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 15,
        outputTokens: 25,
        totalTokens: 40,
        requests: 2
      })

      client.resetTotalUsage()
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
    })
  })

  describe('Protected message assembly, compression, invalidation, and reset lifecycle', () => {
    it('assembles multimodal user messages cleanly across empty, attachment-only, and multilingual inputs', () => {
      const client = new TestAiClient()

      // Completely empty call produces a valid single empty text part
      expect(client.buildUserMessage()).toEqual({
        role: 'user',
        content: [{ type: 'text', text: '' }]
      })

      // Attachment-only call omits redundant empty trailing text part
      client.getImages().add({ mime: 'image/png', base64: 'aW1n' })
      client.getFiles().add({ mime: 'application/pdf', filename: 'doc.pdf', base64: 'cGRm' })
      client.getContents().add('Контекст / Tài liệu 🚀')

      expect(client.buildUserMessage('')).toEqual({
        role: 'user',
        content: [
          { type: 'file', mediaType: 'image/png', data: 'aW1n' },
          { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'cGRm' },
          { type: 'text', text: 'Контекст / Tài liệu 🚀' }
        ]
      })

      // Dynamic text appends after attachments and static contents
      expect(client.buildUserMessage('Вопрос Nguyễn')).toEqual({
        role: 'user',
        content: [
          { type: 'file', mediaType: 'image/png', data: 'aW1n' },
          { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'cGRm' },
          { type: 'text', text: 'Контекст / Tài liệu 🚀' },
          { type: 'text', text: 'Вопрос Nguyễn' }
        ]
      })

      // getMainContents combines prompt prefix with optional contents
      expect(client.buildMainContents()).toBe('\n')
      client.getPrompt().add('System instruction')
      expect(client.buildMainContents('Task')).toBe('\nSystem instruction\nTask')
    })

    it('separates resetInput() from reset(), triggers compressImages() conditionally, and forwards config invalidation', async () => {
      const client = new TestAiClient({ compress: false, logger: false })

      expect(client.buildToolParams()).toBeUndefined()
      client.getTools().add('pingTool', pingTool)
      client.getPrompt().add('Keep on resetInput')
      client.getContents().add('Turn context')
      client.getFiles().add({ mime: 'text/plain', base64: 'dGV4dA==' })
      client.getImages().add({ mime: 'image/png', base64: 'aW1n' })

      const compressSpy = vi.spyOn(client.getImages(), 'compress').mockResolvedValue(client.getImages())

      // Compression skipped when disabled
      await client.runCompressImages()
      expect(compressSpy).not.toHaveBeenCalled()

      // Compression runs when enabled
      client.getConfig().setCompress(true)
      await client.runCompressImages()
      expect(compressSpy).toHaveBeenCalledTimes(1)

      // resetInput() clears per-turn attachments while keeping system prompt and tools
      expect(client.clearPerTurnInput()).toBe(client)
      expect(client.getContents().get()).toEqual([])
      expect(client.getFiles().get()).toEqual([])
      expect(client.getImages().get()).toEqual([])
      expect(client.getPrompt().toSystem()).toBe('Keep on resetInput')
      expect(client.getTools().has('pingTool')).toBe(true)

      // reset() also clears system prompt while keeping registered tools
      expect(client.reset()).toBe(client)
      expect(client.getPrompt().get()).toBe('')
      expect(client.getTools().has('pingTool')).toBe(true)

      // Config mutations forward resetClient flag to initialized AiModel
      const invalidateSpy = vi.spyOn(client.getModel(), 'invalidate')
      client.getConfig().setModel('gpt-4.1')
      expect(invalidateSpy).toHaveBeenLastCalledWith(false)

      client.getConfig().setKey('new-key')
      expect(invalidateSpy).toHaveBeenLastCalledWith(true)
    })

    it('guarantees complete state isolation between two AiBase instances', () => {
      const first = new TestAiClient({ model: 'm1' })
      const second = new TestAiClient({ model: 'm2' })

      first.getPrompt().add('First prompt')
      first.getContents().add('First content')
      first.getTools().add('pingTool', pingTool)

      expect(second.getConfig().getModel()).toBe('m2')
      expect(second.getPrompt().get()).toBe('')
      expect(second.getContents().get()).toEqual([])
      expect(second.buildToolParams()).toBeUndefined()
    })
  })
})
