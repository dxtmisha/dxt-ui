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
  AiBaseConfigOptions,
  AiGenerateResult,
  AiToolCallParams,
  AiTotalUsage
} from '../../../types/aiTypes'

class TestAiClient extends AiBase {
  buildToolParams(): AiToolCallParams | undefined {
    return this.getToolParams()
  }

  buildUserMessage(contents?: string): ModelMessage {
    return this.createUserMessage(contents)
  }

  clearPerTurnInput(): this {
    return this.resetInput()
  }

  getInitializedManagers(): Record<string, boolean> {
    return {
      logger: this.logger !== undefined,
      model: this.model !== undefined,
      runner: this.runner !== undefined,
      tools: this.tools !== undefined,
      images: this.images !== undefined,
      files: this.files !== undefined,
      prompt: this.prompt !== undefined,
      contents: this.contents !== undefined
    }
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
        maxRetries: 2,
        timeoutMs: 15000,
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
        maxRetries: 2,
        timeoutMs: 15000,
        logger: false,
        options: {}
      })
      expect(client.getConfig().getMaxRetries()).toBe(2)
      expect(client.getConfig().getTimeoutMs()).toBe(15000)
      expect(client.getTools().has('pingTool')).toBe(true)
      expect(client.getTools().getStopWhen()).toBe(3)
      expect(client.getTools().getToolChoice()).toBe('auto')
      expect(client.buildToolParams()).toEqual(expect.objectContaining({
        tools: { pingTool },
        toolChoice: 'auto',
        stopWhen: expect.any(Function)
      }))
    })

    it('does not eagerly allocate optional managers during inspection, reset, config mutation, or empty helpers', async () => {
      const client = new TestAiClient({ compress: true, logger: false })

      expect(client.getLastResult()).toBeUndefined()
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
      expect(client.resetTotalUsage()).toBe(client)
      expect(client.reset()).toBe(client)
      expect(client.clearPerTurnInput()).toBe(client)
      expect(client.buildToolParams()).toBeUndefined()
      expect(client.buildUserMessage('Hello')).toEqual({
        role: 'user',
        content: [{ type: 'text', text: 'Hello' }]
      })
      await client.runCompressImages()

      client.getConfig().setKey('updated-key').setModel('gpt-4.1')

      expect(client.getInitializedManagers()).toEqual({
        logger: false,
        model: false,
        runner: false,
        tools: false,
        images: false,
        files: false,
        prompt: false,
        contents: false
      })
    })

    it('returns defensive getTotalUsage() and delegates getLastResult() cleanly', () => {
      const client = new TestAiClient()

      const emptyUsage = client.getTotalUsage()
      emptyUsage.totalTokens = 999
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })

      const runner = client.getRunner()
      runner.setTotalUsage({
        inputTokens: 15,
        outputTokens: 25,
        totalTokens: 40,
        requests: 2
      })

      const activeUsage = client.getTotalUsage()
      expect(activeUsage).toEqual({
        inputTokens: 15,
        outputTokens: 25,
        totalTokens: 40,
        requests: 2
      })
      activeUsage.requests = 100
      expect(client.getTotalUsage().requests).toBe(2)

      const mockResult: AiGenerateResult<unknown> = {
        status: 'success',
        completed: true,
        text: 'Done',
        finishReason: 'stop'
      }
      vi.spyOn(runner, 'getLastResult').mockReturnValue(mockResult)
      expect(client.getLastResult()).toEqual(mockResult)

      client.resetTotalUsage()
      expect(client.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
    })
  })

  describe('Boundary values, falsy traps, and caller immutability', () => {
    it('handles falsy numeric 0, empty tool sets, toolChoice without tools, and standalone stopWhen', () => {
      const zeroConfigClient = new TestAiClient({
        maxRetries: 0,
        stopWhen: 0
      })

      expect(zeroConfigClient.getConfig().getMaxRetries()).toBe(0)
      expect(zeroConfigClient.getInitializedManagers().tools).toBe(true)
      expect(zeroConfigClient.buildToolParams()).toBeUndefined()

      const emptyToolsClient = new TestAiClient({
        tools: {},
        toolChoice: 'auto'
      })
      expect(emptyToolsClient.buildToolParams()).toBeUndefined()

      const standaloneStopWhenClient = new TestAiClient({
        stopWhen: 2
      })
      expect(standaloneStopWhenClient.buildToolParams()).toEqual({
        stopWhen: expect.any(Function)
      })
    })

    it('isolates internal state from post-construction mutations to caller config objects', () => {
      const headers = { Authorization: 'Bearer initial' }
      const tools = { pingTool }
      const options = { temperature: 0.2, stopSequences: ['END'] }
      const config: AiBaseConfigOptions = {
        provider: 'openai',
        headers,
        options,
        tools
      }

      const client = new TestAiClient(config)

      headers.Authorization = 'Bearer mutated'
      options.temperature = 0.9
      options.stopSequences.push('EXTRA')
      delete (tools as Record<string, unknown>).pingTool

      expect(client.getConfig().getHeaders()).toEqual({ Authorization: 'Bearer initial' })
      expect(client.getConfig().getOptions()).toEqual({
        temperature: 0.2,
        stopSequences: ['END']
      })
      expect(client.getTools().has('pingTool')).toBe(true)
    })
  })

  describe('Protected message assembly, compression, invalidation, and reset lifecycle', () => {
    it('assembles multimodal user messages cleanly across empty, attachment-only, whitespace, and multilingual inputs', () => {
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

      // Whitespace-only input is preserved when explicitly provided alongside attachments
      expect(client.buildUserMessage('   ')).toEqual({
        role: 'user',
        content: [
          { type: 'file', mediaType: 'image/png', data: 'aW1n' },
          { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'cGRm' },
          { type: 'text', text: 'Контекст / Tài liệu 🚀' },
          { type: 'text', text: '   ' }
        ]
      })

      // Dynamic text appends after attachments and static contents without mutating buffers
      expect(client.buildUserMessage('Вопрос Nguyễn')).toEqual({
        role: 'user',
        content: [
          { type: 'file', mediaType: 'image/png', data: 'aW1n' },
          { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'cGRm' },
          { type: 'text', text: 'Контекст / Tài liệu 🚀' },
          { type: 'text', text: 'Вопрос Nguyễn' }
        ]
      })
      expect(client.getImages().get()).toHaveLength(1)
      expect(client.getFiles().get()).toHaveLength(1)
      expect(client.getContents().get()).toHaveLength(1)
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

      // Compression runs when enabled with boolean or options object
      client.getConfig().setCompress(true)
      await client.runCompressImages()
      expect(compressSpy).toHaveBeenCalledTimes(1)

      client.getConfig().setCompress({ maxSize: 640, mime: 'image/webp' })
      await client.runCompressImages()
      expect(compressSpy).toHaveBeenCalledTimes(2)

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

      client.getConfig().setTimeoutMs(5000)
      expect(invalidateSpy).toHaveBeenLastCalledWith(false)

      client.getConfig().setKey('new-key')
      expect(invalidateSpy).toHaveBeenLastCalledWith(true)

      client.getConfig().setBaseURL('https://api.example.com')
      expect(invalidateSpy).toHaveBeenLastCalledWith(true)
    })
  })

  describe('Instance isolation and SSR isomorphism', () => {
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

    it('operates safely without browser globals (SSR environment)', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      try {
        const client = new TestAiClient({
          provider: 'openai',
          model: 'gpt-4o',
          compress: true,
          logger: false
        })

        client.getPrompt().add('SSR prompt')
        client.getContents().add('SSR context')
        await client.runCompressImages()

        expect(client.buildUserMessage('SSR input')).toEqual({
          role: 'user',
          content: [
            { type: 'text', text: 'SSR context' },
            { type: 'text', text: 'SSR input' }
          ]
        })
        expect(client.reset()).toBe(client)
      } finally {
        vi.unstubAllGlobals()
      }
    })
  })
})
