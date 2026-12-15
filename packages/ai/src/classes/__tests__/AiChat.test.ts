import { jsonSchema, tool, type ModelMessage } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiChat } from '../AiChat'
import { AiChatLifecycle } from '../AiChat/AiChatLifecycle'
import { AiConfig } from '../Ai/AiConfig'
import { AiContents } from '../Ai/AiContents'
import { AiFiles } from '../Ai/AiFiles'
import { AiImages } from '../Ai/AiImages'
import { AiLogger } from '../Ai/AiLogger'
import { AiMessages } from '../Ai/AiMessages'
import { AiModel } from '../Ai/AiModel'
import { AiPrompt } from '../Ai/AiPrompt'
import { AiProviders } from '../Ai/AiProviders'
import { AiRunner } from '../Ai/AiRunner'
import { AiTools } from '../Ai/AiTools'
import type {
  AiChatCallbacks,
  AiChatConcurrency,
  AiChatSnapshot,
  AiChatStatus,
  AiGenerateResult,
  AiProviderWrapper,
  AiStreamEvent
} from '../../types/aiTypes'

const { generateTextMock, streamTextMock } = vi.hoisted(() => ({
  generateTextMock: vi.fn(),
  streamTextMock: vi.fn()
}))

vi.mock('ai', async importOriginal => ({
  ...(await importOriginal<typeof import('ai')>()),
  generateText: generateTextMock,
  streamText: streamTextMock
}))

describe('AiChat', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Multi-turn history, per-turn attachment reset, and manager getters)', () => {
    it('maintains multi-turn conversation history across send() calls and clears per-turn attachments while keeping system prompt', async () => {
      const mockModel = { modelId: 'claude-sonnet' } as never
      const wrapper = vi.fn<AiProviderWrapper>().mockResolvedValue(mockModel)
      AiProviders.add('claude', wrapper)

      generateTextMock
        .mockResolvedValueOnce({ text: 'First answer' })
        .mockResolvedValueOnce({ text: 'Second answer' })

      const chat = new AiChat({
        provider: 'claude',
        model: 'claude-sonnet',
        logger: false,
        maxMessages: 10
      })

      chat.getPrompt().add('You are a concise assistant.')
      chat.getFiles().add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0=' })
      chat.getContents().add('Context snippet')

      const firstReply = await chat.send('Explain spec')
      expect(firstReply).toBe('First answer')
      expect(chat.isGenerating()).toBe(false)

      // Attachments are cleared after successful turn, system prompt stays intact
      expect(chat.getFiles().get()).toEqual([])
      expect(chat.getContents().get()).toEqual([])
      expect(chat.getPrompt().toSystem()).toBe('You are a concise assistant.')

      // Second turn sends full accumulated history + new user message
      const secondReply = await chat.send('Give an example')
      expect(secondReply).toBe('Second answer')

      // Wrapper config does not leak chat-only options (messages/maxMessages)
      expect(wrapper).toHaveBeenCalledWith({
        provider: 'claude',
        model: 'claude-sonnet',
        logger: false,
        options: {}
      })

      expect(generateTextMock).toHaveBeenNthCalledWith(2, expect.objectContaining({
        model: mockModel,
        system: 'You are a concise assistant.',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'JVBERi0=' },
              { type: 'text', text: 'Context snippet' },
              { type: 'text', text: 'Explain spec' }
            ]
          },
          { role: 'assistant', content: 'First answer' },
          {
            role: 'user',
            content: [{ type: 'text', text: 'Give an example' }]
          }
        ]
      }))

      expect(chat.getMessages().getLength()).toBe(4)

      // resetMessages() clears only history while keeping system prompt
      expect(chat.resetMessages()).toBe(chat)
      expect(chat.getMessages().isEmpty()).toBe(true)
      expect(chat.getPrompt().toSystem()).toBe('You are a concise assistant.')

      // reset() clears system prompt, attachments, and history
      chat.getMessages().addUser('temp')
      expect(chat.reset()).toBe(chat)
      expect(chat.getMessages().isEmpty()).toBe(true)
      expect(chat.getPrompt().get()).toBe('')
    })

    it('exposes exact return types for all inherited and chat-specific methods', () => {
      const chat = new AiChat()

      expectTypeOf(chat.isCommitPartialOnAbort()).toEqualTypeOf<boolean>()
      expectTypeOf(chat.isGenerating()).toEqualTypeOf<boolean>()
      expectTypeOf(chat.getCallbacks()).toEqualTypeOf<AiChatCallbacks>()
      expectTypeOf(chat.getConcurrency()).toEqualTypeOf<AiChatConcurrency>()
      expectTypeOf(chat.getConfig()).toEqualTypeOf<AiConfig>()
      expectTypeOf(chat.getContents()).toEqualTypeOf<AiContents>()
      expectTypeOf(chat.getFiles()).toEqualTypeOf<AiFiles>()
      expectTypeOf(chat.getImages()).toEqualTypeOf<AiImages>()
      expectTypeOf(chat.getLifecycle()).toEqualTypeOf<AiChatLifecycle>()
      expectTypeOf(chat.getLogger()).toEqualTypeOf<AiLogger>()
      expectTypeOf(chat.getMessages()).toEqualTypeOf<AiMessages>()
      expectTypeOf(chat.getModel()).toEqualTypeOf<AiModel>()
      expectTypeOf(chat.getPrompt()).toEqualTypeOf<AiPrompt>()
      expectTypeOf(chat.getRunner()).toEqualTypeOf<AiRunner>()
      expectTypeOf(chat.getStatus()).toEqualTypeOf<AiChatStatus>()
      expectTypeOf(chat.getTools()).toEqualTypeOf<AiTools>()
      expectTypeOf(chat.editMessage(0, 'hi')).toEqualTypeOf<Promise<string>>()
      expectTypeOf(chat.editMessageResult(0, 'hi')).toEqualTypeOf<Promise<AiGenerateResult>>()
      expectTypeOf(chat.editMessageStream(0, 'hi')).toEqualTypeOf<AsyncGenerator<string>>()
      expectTypeOf(chat.regenerate()).toEqualTypeOf<Promise<string>>()
      expectTypeOf(chat.regenerateFullStream()).toEqualTypeOf<AsyncGenerator<AiStreamEvent>>()
      expectTypeOf(chat.regenerateResult()).toEqualTypeOf<Promise<AiGenerateResult>>()
      expectTypeOf(chat.regenerateStream()).toEqualTypeOf<AsyncGenerator<string>>()
      expectTypeOf(chat.send('hi')).toEqualTypeOf<Promise<string>>()
      expectTypeOf(chat.sendFullStream('hi')).toEqualTypeOf<AsyncGenerator<AiStreamEvent>>()
      expectTypeOf(chat.sendObject<{ ok: boolean }>({ type: 'object' }, 'hi')).toEqualTypeOf<Promise<{ ok: boolean } | undefined>>()
      expectTypeOf(chat.sendObjectResult<{ ok: boolean }>({ type: 'object' }, 'hi')).toEqualTypeOf<Promise<AiGenerateResult<{ ok: boolean }>>>()
      expectTypeOf(chat.sendResult('hi')).toEqualTypeOf<Promise<AiGenerateResult>>()
      expectTypeOf(chat.sendStream('hi')).toEqualTypeOf<AsyncGenerator<string>>()
      expectTypeOf(chat.toJSON()).toEqualTypeOf<AiChatSnapshot>()
      expectTypeOf(chat.fromJSON(chat.toJSON())).toEqualTypeOf<AiChat>()
    })

    it('exposes getLifecycle(), defensive callback copies, fluent setters, and strict instance isolation', () => {
      const onError = vi.fn()
      const externalCallbacks: AiChatCallbacks = { onError }
      const chatA = new AiChat({
        concurrency: 'queue',
        commitPartialOnAbort: true,
        callbacks: externalCallbacks
      })
      const chatB = new AiChat()

      // getLifecycle() returns the live AiChatLifecycle manager synchronized with AiChat state
      const lifecycle = chatA.getLifecycle()
      expect(lifecycle).toBeInstanceOf(AiChatLifecycle)
      expect(chatA.getLifecycle()).toBe(lifecycle)
      expect(lifecycle.getConcurrency()).toBe('queue')
      expect(lifecycle.getStatus()).toBe('idle')
      expect(lifecycle.isGenerating()).toBe(false)

      // Fluent setters update state and keep lifecycle synchronized
      expect(chatA.setConcurrency('abort-previous')).toBe(chatA)
      expect(chatA.getConcurrency()).toBe('abort-previous')
      expect(lifecycle.getConcurrency()).toBe('abort-previous')

      expect(chatA.isCommitPartialOnAbort()).toBe(true)
      expect(chatA.setCommitPartialOnAbort(false)).toBe(chatA)
      expect(chatA.isCommitPartialOnAbort()).toBe(false)

      // Defensive copying prevents external mutation of callbacks
      externalCallbacks.onError = vi.fn()
      const copiedCallbacks = chatA.getCallbacks()
      expect(copiedCallbacks.onError).toBe(onError)
      copiedCallbacks.onError = vi.fn()
      expect(chatA.getCallbacks().onError).toBe(onError)

      expect(chatA.setCallbacks()).toBe(chatA)
      expect(chatA.getCallbacks()).toEqual({})

      // Two instances remain strictly isolated (SSR safety)
      chatA.getMessages().addUser('Isolated A')
      expect(chatB.getLifecycle()).not.toBe(lifecycle)
      expect(chatB.getConcurrency()).toBe('reject')
      expect(chatB.isCommitPartialOnAbort()).toBe(false)
      expect(chatB.getMessages().isEmpty()).toBe(true)
    })
  })

  describe('sendResult(), tool-calling history persistence, and regenerate() / regenerateStream()', () => {
    it('returns full metadata from sendResult() and preserves multi-step tool call/result messages in history', async () => {
      const mockModel = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => mockModel)

      const checkStock = tool({
        description: 'Check product stock',
        inputSchema: jsonSchema<{ sku: string }>({
          type: 'object',
          properties: { sku: { type: 'string' } },
          required: ['sku']
        }),
        execute: async ({ sku }) => ({ sku, inStock: true })
      })

      const stepMessages: ModelMessage[] = [
        {
          role: 'assistant',
          content: [{ type: 'tool-call', toolCallId: 'tc-1', toolName: 'checkStock', input: { sku: 'A1' } }]
        },
        {
          role: 'tool',
          content: [
            {
              type: 'tool-result',
              toolCallId: 'tc-1',
              toolName: 'checkStock',
              output: { type: 'json', value: { sku: 'A1', inStock: true } }
            }
          ]
        },
        {
          role: 'assistant',
          content: [{ type: 'text', text: 'SKU A1 is in stock!' }]
        }
      ]

      generateTextMock.mockResolvedValueOnce({
        text: 'SKU A1 is in stock!',
        finishReason: 'stop',
        usage: {
          inputTokens: 20,
          outputTokens: 10,
          totalTokens: 30,
          inputTokenDetails: { noCacheTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0 },
          outputTokenDetails: { textTokens: 10, reasoningTokens: 0 }
        },
        responseMessages: stepMessages
      })

      const chat = new AiChat({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false,
        tools: { checkStock }
      })

      const result = await chat.sendResult('Is SKU A1 available?')
      expect(result.status).toBe('success')
      expect(result.text).toBe('SKU A1 is in stock!')
      expect(result.usage?.totalTokens).toBe(30)
      expect(result.finishReason).toBe('stop')

      // History retains user message + full tool-call/tool-result/assistant sequence
      expect(chat.getMessages().getLength()).toBe(4)
      expect(chat.getMessages().get().map(message => message.role)).toEqual(['user', 'assistant', 'tool', 'assistant'])
    })

    it('regenerates the last turn via regenerate() and regenerateStream() and preserves history on failure', async () => {
      const mockModel = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => mockModel)

      const emptyChat = new AiChat({ provider: 'openai', model: 'gpt-4o', logger: false })
      const emptyRegeneration = await emptyChat.regenerateResult()
      expect(emptyRegeneration.status).toBe('error')
      expect(emptyRegeneration.completed).toBe(false)
      expect(emptyRegeneration.error).toBeInstanceOf(Error)
      expect(generateTextMock).not.toHaveBeenCalled()

      const chat = new AiChat({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false,
        messages: [
          { role: 'user', content: 'Question 1' },
          { role: 'assistant', content: 'Answer 1' },
          { role: 'user', content: 'Question 2' },
          { role: 'assistant', content: 'Old Answer 2' }
        ]
      })

      // Failed regeneration leaves Old Answer 2 intact
      generateTextMock.mockRejectedValueOnce(new Error('503 Service Unavailable'))
      const failedRegeneration = await chat.regenerateResult()
      expect(failedRegeneration.status).toBe('error')
      expect(chat.getMessages().getLast()).toEqual({ role: 'assistant', content: 'Old Answer 2' })

      // Successful regenerate() replaces Old Answer 2 atomically
      generateTextMock.mockResolvedValueOnce({
        text: 'Better Answer 2',
        finishReason: 'stop'
      })
      const newReply = await chat.regenerate()
      expect(newReply).toBe('Better Answer 2')
      expect(generateTextMock).toHaveBeenLastCalledWith(expect.objectContaining({
        messages: [
          { role: 'user', content: 'Question 1' },
          { role: 'assistant', content: 'Answer 1' },
          { role: 'user', content: 'Question 2' }
        ]
      }))
      expect(chat.getMessages().get()).toEqual([
        { role: 'user', content: 'Question 1' },
        { role: 'assistant', content: 'Answer 1' },
        { role: 'user', content: 'Question 2' },
        { role: 'assistant', content: 'Better Answer 2' }
      ])

      // Streaming regenerateStream() replaces Better Answer 2 once stream completes
      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'Streamed '
          yield 'Answer 2'
        })()
      })

      const regeneratedChunks: string[] = []
      for await (const chunk of chat.regenerateStream()) {
        regeneratedChunks.push(chunk)
      }
      expect(regeneratedChunks).toEqual(['Streamed ', 'Answer 2'])
      expect(chat.getMessages().getLast()).toEqual({ role: 'assistant', content: 'Streamed Answer 2' })
    })
  })

  describe('Streaming, initial messages, failure rollback, and abort()', () => {
    it('streams chunks via sendStream(), commits completed turn to history, and seeds initial messages from constructor', async () => {
      const mockModel = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => mockModel)

      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'Привет, '
          yield 'Nguyễn 🚀'
        })()
      })

      const chat = new AiChat({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false,
        messages: [
          { role: 'user', content: 'Previous question' },
          { role: 'assistant', content: 'Previous answer' }
        ]
      })

      chat.getImages().add({ mime: 'image/png', base64: 'abc' })

      const chunks: string[] = []
      for await (const chunk of chat.sendStream('Stream reply')) {
        expect(chat.isGenerating()).toBe(true)
        chunks.push(chunk)
      }

      expect(chat.isGenerating()).toBe(false)
      expect(chunks).toEqual(['Привет, ', 'Nguyễn 🚀'])
      expect(chat.getImages().get()).toEqual([])
      expect(chat.getMessages().get()).toEqual([
        { role: 'user', content: 'Previous question' },
        { role: 'assistant', content: 'Previous answer' },
        {
          role: 'user',
          content: [
            { type: 'file', mediaType: 'image/png', data: 'abc' },
            { type: 'text', text: 'Stream reply' }
          ]
        },
        { role: 'assistant', content: 'Привет, Nguyễn 🚀' }
      ])
    })

    it('does not commit turn or wipe attachments when send() fails or sendStream() is cancelled/aborted', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const chat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false
      })
      chat.getContents().add('Keep me on error')

      generateTextMock.mockRejectedValueOnce(new Error('network error'))
      expect(await chat.send('Try once')).toBe('')
      expect(chat.getMessages().isEmpty()).toBe(true)
      expect(chat.getContents().get()).toEqual(['Keep me on error'])

      // Early consumer break in sendStream() does not commit partial turn
      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'Part 1'
          yield 'Part 2'
        })()
      })

      for await (const chunk of chat.sendStream('Stop early')) {
        expect(chunk).toBe('Part 1')
        break
      }
      expect(chat.isGenerating()).toBe(false)
      expect(chat.getMessages().isEmpty()).toBe(true)
      expect(chat.getContents().get()).toEqual(['Keep me on error'])
    })

    it('aborts an in-flight send() call via chat.abort() and forwards the signal to generateText()', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      let capturedSignal: AbortSignal | undefined
      generateTextMock.mockImplementationOnce((params: { abortSignal?: AbortSignal }) => {
        capturedSignal = params.abortSignal
        return new Promise((_resolve, reject) => {
          params.abortSignal?.addEventListener('abort', () => {
            reject(params.abortSignal?.reason ?? new Error('aborted'))
          })
        })
      })

      const chat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false
      })

      const pending = chat.send('Long query')
      await vi.waitFor(() => {
        expect(chat.isGenerating()).toBe(true)
        expect(capturedSignal).toBeDefined()
      })

      chat.abort(new Error('User clicked stop'))

      expect(await pending).toBe('')
      expect(capturedSignal?.aborted).toBe(true)
      expect(chat.isGenerating()).toBe(false)
      expect(chat.getMessages().isEmpty()).toBe(true)
    })
  })

  describe('Concurrency, callbacks, commitPartialOnAbort, sendObject, sendFullStream, editMessage, and serialization', () => {
    it('enforces reject, abort-previous, and queue concurrency policies and fires lifecycle callbacks', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const statuses: string[] = []
      const onMessagesChange = vi.fn()
      const onFinish = vi.fn()
      const onError = vi.fn()

      let resolveFirst: ((value: { text: string }) => void) | undefined
      generateTextMock.mockImplementationOnce(() => new Promise((resolve) => {
        resolveFirst = resolve
      }))

      const rejectChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'reject',
        callbacks: {
          onStatusChange: status => statuses.push(status),
          onMessagesChange,
          onFinish,
          onError
        }
      })

      const firstPromise = rejectChat.sendResult('First')
      await vi.waitFor(() => {
        expect(rejectChat.isGenerating()).toBe(true)
        expect(rejectChat.getStatus()).toBe('loading')
      })

      const rejectedSecond = await rejectChat.sendResult('Second while busy')
      expect(rejectedSecond.status).toBe('error')
      expect(onError).toHaveBeenCalledTimes(1)

      resolveFirst?.({ text: 'First reply' })
      expect((await firstPromise).text).toBe('First reply')
      expect(rejectChat.getStatus()).toBe('idle')
      expect(statuses).toEqual(['loading', 'idle'])
      expect(onMessagesChange).toHaveBeenCalledTimes(1)
      expect(onFinish).toHaveBeenCalledTimes(1)

      // Queue mode executes overlapping requests sequentially in FIFO order
      const order: string[] = []
      let releaseQueued1: ((value: { text: string }) => void) | undefined
      generateTextMock
        .mockImplementationOnce(() => {
          order.push('start-1')
          return new Promise((resolve) => {
            releaseQueued1 = resolve
          })
        })
        .mockImplementationOnce(async () => {
          order.push('start-2')
          return { text: 'Reply 2' }
        })

      const queueChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'queue'
      })

      const q1 = queueChat.send('Q1')
      const q2 = queueChat.send('Q2')
      await vi.waitFor(() => expect(order).toEqual(['start-1']))
      releaseQueued1?.({ text: 'Reply 1' })

      expect(await Promise.all([q1, q2])).toEqual(['Reply 1', 'Reply 2'])
      expect(order).toEqual(['start-1', 'start-2'])
      expect(queueChat.getMessages().getLength()).toBe(4)

      // abort-previous cancels in-flight request when a newer request starts
      let abortedFirst = false
      generateTextMock
        .mockImplementationOnce((params: { abortSignal?: AbortSignal }) => new Promise((_resolve, reject) => {
          params.abortSignal?.addEventListener('abort', () => {
            abortedFirst = true
            reject(params.abortSignal?.reason ?? new Error('aborted'))
          })
        }))
        .mockResolvedValueOnce({ text: 'Fresh answer' })

      const abortPrevChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'abort-previous'
      })

      const stale = abortPrevChat.sendResult('Stale')
      await vi.waitFor(() => expect(abortPrevChat.isGenerating()).toBe(true))
      const fresh = await abortPrevChat.sendResult('Fresh')
      const staleResult = await stale

      expect(abortedFirst).toBe(true)
      expect(staleResult.status).toBe('aborted')
      expect(fresh.text).toBe('Fresh answer')
    })

    it('commits partial streamed response on abort when commitPartialOnAbort is enabled', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'Partial '
          yield 'answer'
        })()
      })

      const chat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        commitPartialOnAbort: true
      })

      const chunks: string[] = []
      for await (const chunk of chat.sendStream('Explain')) {
        chunks.push(chunk)
        chat.abort('user-stop')
        break
      }

      expect(chunks).toEqual(['Partial '])
      expect(chat.getMessages().getLast()).toEqual({ role: 'assistant', content: 'Partial ' })
    })

    it('supports sendObject(), sendFullStream(), editMessage(), and toJSON()/fromJSON() session persistence', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      const schema = {
        type: 'object',
        properties: {
          reply: { type: 'string' },
          escalate: { type: 'boolean' }
        },
        required: ['reply', 'escalate']
      } as const

      const usage = {
        inputTokens: 15,
        outputTokens: 10,
        totalTokens: 25,
        inputTokenDetails: { noCacheTokens: 15, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 10, reasoningTokens: 0 }
      }

      generateTextMock.mockResolvedValueOnce({
        text: '{"reply":"Hi!","escalate":false}',
        output: { reply: 'Hi!', escalate: false },
        usage
      })

      const chat = new AiChat({
        provider: 'mock',
        model: 'gpt-4o',
        logger: false
      })
      chat.getPrompt().add('Support agent')

      const structured = await chat.sendObject<{ reply: string, escalate: boolean }>(schema, 'Hello')
      expect(structured).toEqual({ reply: 'Hi!', escalate: false })
      expect(chat.getTotalUsage().totalTokens).toBe(25)

      // sendFullStream emits typed events and commits turn
      const onToolCall = vi.fn()
      const onToolResult = vi.fn()
      chat.setCallbacks({ onToolCall, onToolResult })

      streamTextMock.mockReturnValueOnce({
        fullStream: (async function* () {
          yield { type: 'reasoning-delta', text: 'Checking' }
          yield { type: 'tool-call', toolCallId: 't1', toolName: 'getOrder', input: { id: '7' } }
          yield { type: 'tool-result', toolCallId: 't1', toolName: 'getOrder', input: { id: '7' }, output: { ok: true } }
          yield { type: 'text-delta', text: 'Order #7 is ready.' }
        })()
      })

      const streamEvents = []
      for await (const event of chat.sendFullStream('Order #7?')) {
        streamEvents.push(event)
      }
      expect(streamEvents.map(event => event.type)).toEqual(['reasoning', 'tool-call', 'tool-result', 'text', 'finish'])
      expect(onToolCall).toHaveBeenCalledTimes(1)
      expect(onToolResult).toHaveBeenCalledTimes(1)
      expect(chat.getMessages().getLength()).toBe(4)

      // editMessage rewrites user message at index 0 and drops subsequent turns
      generateTextMock.mockResolvedValueOnce({ text: 'Edited response' })
      expect(await chat.editMessage(0, 'Hello updated')).toBe('Edited response')
      expect(chat.getMessages().get()).toEqual([
        { role: 'user', content: [{ type: 'text', text: 'Hello updated' }] },
        { role: 'assistant', content: 'Edited response' }
      ])

      // toJSON / fromJSON round-trip
      const snapshot = chat.toJSON()
      const restored = new AiChat({ provider: 'mock', model: 'gpt-4o', logger: false }).fromJSON(snapshot)
      expect(restored.getPrompt().toSystem()).toBe('Support agent')
      expect(restored.getMessages().getEntries()).toEqual(chat.getMessages().getEntries())
      expect(restored.getTotalUsage()).toEqual(chat.getTotalUsage())

      // Loading a clean snapshot without system/totalUsage into a dirty AiChat clears stale prompt & usage
      const cleanSnapshot = new AiChat().toJSON()
      restored.fromJSON(cleanSnapshot)
      expect(restored.getPrompt().toSystem()).toBeUndefined()
      expect(restored.getMessages().isEmpty()).toBe(true)
      expect(restored.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
    })

    it('preserves client-side tool-call responseMessages without execute and fires onError consistently in stream methods', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      const unexecutedStepMessages: ModelMessage[] = [
        {
          role: 'assistant',
          content: [
            {
              type: 'tool-call',
              toolCallId: 'client-1',
              toolName: 'confirmDelete',
              input: { id: 99 }
            }
          ]
        }
      ]

      generateTextMock.mockResolvedValueOnce({
        text: '',
        finishReason: 'tool-calls',
        responseMessages: unexecutedStepMessages
      })

      const onError = vi.fn()
      const chat = new AiChat({
        provider: 'mock',
        model: 'gpt-4o',
        logger: false,
        callbacks: { onError }
      })

      // Empty regenerateStream() fires callbacks.onError consistently
      const emptyStreamChunks: string[] = []
      for await (const chunk of chat.regenerateStream()) {
        emptyStreamChunks.push(chunk)
      }
      expect(emptyStreamChunks).toEqual([])
      expect(onError).toHaveBeenCalledTimes(1)

      // Client-side tool-call message without a role: 'tool' step is preserved verbatim in AiMessages
      const toolTurn = await chat.sendResult('Delete record #99')
      expect(toolTurn.finishReason).toBe('tool-calls')
      expect(chat.getMessages().get()).toEqual([
        { role: 'user', content: [{ type: 'text', text: 'Delete record #99' }] },
        unexecutedStepMessages[0]
      ])

      // Invalid editMessage index (assistant message at index 1) fires callbacks.onError without mutating history
      const badEdit = await chat.editMessageResult(1, 'Should fail')
      expect(badEdit.status).toBe('error')
      expect(onError).toHaveBeenCalledTimes(2)
      expect(chat.getMessages().getLength()).toBe(2)

      // Stream rejection under concurrency: 'reject' invokes callbacks.onError
      let releaseActive: ((value: { text: string }) => void) | undefined
      generateTextMock.mockImplementationOnce(() => new Promise((resolve) => {
        releaseActive = resolve
      }))

      const inFlight = chat.send('Busy')
      await vi.waitFor(() => expect(chat.isGenerating()).toBe(true))

      const rejectedChunks: string[] = []
      for await (const chunk of chat.sendStream('Concurrent stream')) {
        rejectedChunks.push(chunk)
      }
      expect(rejectedChunks).toEqual([])
      expect(onError).toHaveBeenCalledTimes(3)

      releaseActive?.({ text: 'Done' })
      await inFlight
    })

    it('handles same-tick Promise.all concurrency races under reject, abort-previous, and allow policies', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      // Same-tick reject: first call reserves slot synchronously, second call is immediately rejected
      const onRejectError = vi.fn()
      let releaseFirst: ((value: { text: string }) => void) | undefined
      generateTextMock.mockImplementationOnce(() => new Promise((resolve) => {
        releaseFirst = resolve
      }))

      const rejectChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'reject',
        callbacks: { onError: onRejectError }
      })

      const rejectPair = Promise.all([
        rejectChat.sendResult('A'),
        rejectChat.sendResult('B')
      ])

      await vi.waitFor(() => expect(releaseFirst).toBeDefined())
      releaseFirst?.({ text: 'Reply A' })

      const [rejectFirst, rejectSecond] = await rejectPair
      expect(rejectFirst.status).toBe('success')
      expect(rejectFirst.text).toBe('Reply A')
      expect(rejectSecond.status).toBe('error')
      expect(rejectSecond.completed).toBe(false)
      expect(onRejectError).toHaveBeenCalledTimes(1)
      expect(generateTextMock).toHaveBeenCalledTimes(1)
      expect(rejectChat.getStatus()).toBe('idle')
      expect(rejectChat.getMessages().get()).toEqual([
        { role: 'user', content: [{ type: 'text', text: 'A' }] },
        { role: 'assistant', content: 'Reply A' }
      ])

      // Same-tick abort-previous: slot.signal aborts A before runner invokes generateText, only B runs
      generateTextMock.mockClear()
      generateTextMock.mockResolvedValueOnce({ text: 'Reply B' })

      const abortPrevChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'abort-previous'
      })

      const [supersededA, winnerB] = await Promise.all([
        abortPrevChat.sendResult('A'),
        abortPrevChat.sendResult('B')
      ])

      expect(supersededA.status).toBe('aborted')
      expect(supersededA.completed).toBe(false)
      expect(winnerB.status).toBe('success')
      expect(winnerB.text).toBe('Reply B')
      expect(generateTextMock).toHaveBeenCalledTimes(1)
      expect(abortPrevChat.isGenerating()).toBe(false)
      expect(abortPrevChat.getStatus()).toBe('idle')
      expect(abortPrevChat.getMessages().get()).toEqual([
        { role: 'user', content: [{ type: 'text', text: 'B' }] },
        { role: 'assistant', content: 'Reply B' }
      ])

      // Same-tick allow: both overlapping requests run concurrently without rejection or abortion
      generateTextMock.mockClear()
      let releaseAllowA: ((value: { text: string }) => void) | undefined
      let releaseAllowB: ((value: { text: string }) => void) | undefined
      generateTextMock
        .mockImplementationOnce(() => new Promise((resolve) => {
          releaseAllowA = resolve
        }))
        .mockImplementationOnce(() => new Promise((resolve) => {
          releaseAllowB = resolve
        }))

      const allowChat = new AiChat({
        provider: 'mock',
        model: 'm1',
        logger: false,
        concurrency: 'allow'
      })

      const allowPair = Promise.all([
        allowChat.sendResult('A'),
        allowChat.sendResult('B')
      ])

      await vi.waitFor(() => {
        expect(releaseAllowA).toBeDefined()
        expect(releaseAllowB).toBeDefined()
      })
      expect(allowChat.isGenerating()).toBe(true)

      releaseAllowA?.({ text: 'Allow A' })
      releaseAllowB?.({ text: 'Allow B' })

      const [allowA, allowB] = await allowPair
      expect(allowA.status).toBe('success')
      expect(allowA.text).toBe('Allow A')
      expect(allowB.status).toBe('success')
      expect(allowB.text).toBe('Allow B')
      expect(allowChat.isGenerating()).toBe(false)
      expect(allowChat.getStatus()).toBe('idle')
    })

    it('covers regenerateFullStream(), editMessageStream(), sendObjectResult() fallback serialization, and boundary guards', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      const onError = vi.fn()
      const chat = new AiChat({
        provider: 'mock',
        model: 'gpt-4o',
        logger: false,
        callbacks: { onError }
      })

      // regenerateFullStream() on empty history yields error + finish events and fires onError
      const emptyEvents: AiStreamEvent[] = []
      for await (const event of chat.regenerateFullStream()) {
        emptyEvents.push(event)
      }
      expect(emptyEvents.map(event => event.type)).toEqual(['error', 'finish'])
      expect(streamTextMock).not.toHaveBeenCalled()
      expect(onError).toHaveBeenCalledTimes(1)

      // sendObjectResult() serializes output (including falsy 0) when provider text is empty
      generateTextMock.mockResolvedValueOnce({
        text: '',
        output: 0
      })

      const zeroResult = await chat.sendObjectResult<number>({ type: 'number' }, 'Return zero')
      expect(zeroResult.status).toBe('success')
      expect(zeroResult.output).toBe(0)
      expect(chat.getMessages().getLast()).toEqual({ role: 'assistant', content: '0' })

      // regenerateFullStream() streams typed events and atomically replaces the last assistant message
      streamTextMock.mockReturnValueOnce({
        fullStream: (async function* () {
          yield { type: 'reasoning-delta', text: 'Re-evaluating' }
          yield { type: 'text-delta', text: 'Regenerated full reply' }
        })()
      })

      const regenEvents: AiStreamEvent[] = []
      for await (const event of chat.regenerateFullStream()) {
        regenEvents.push(event)
      }
      expect(regenEvents.map(event => event.type)).toEqual(['reasoning', 'text', 'finish'])
      expect(chat.getMessages().getLast()).toEqual({ role: 'assistant', content: 'Regenerated full reply' })

      // editMessageStream() rejects invalid indices (-1, out-of-bounds, assistant index) without mutating history
      for (const badIndex of [-1, 1, 99]) {
        const chunks: string[] = []
        for await (const chunk of chat.editMessageStream(badIndex, 'Invalid edit')) {
          chunks.push(chunk)
        }
        expect(chunks).toEqual([])
      }
      expect(onError).toHaveBeenCalledTimes(4)
      expect(chat.getMessages().getLength()).toBe(2)

      // editMessageStream() streams updated branch and commits edited user message + assistant reply
      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'Edited '
          yield 'stream reply'
        })()
      })

      const editedChunks: string[] = []
      for await (const chunk of chat.editMessageStream(0, 'Edited prompt')) {
        editedChunks.push(chunk)
      }
      expect(editedChunks).toEqual(['Edited ', 'stream reply'])
      expect(chat.getMessages().get()).toEqual([
        { role: 'user', content: [{ type: 'text', text: 'Edited prompt' }] },
        { role: 'assistant', content: 'Edited stream reply' }
      ])

      // Pre-aborted external AbortSignal aborts immediately without invoking generateText
      const preAborted = new AbortController()
      preAborted.abort(new Error('Pre-cancelled'))
      generateTextMock.mockClear()

      const preAbortedResult = await chat.sendResult('Never sent', false, preAborted.signal)
      expect(preAbortedResult.status).toBe('aborted')
      expect(preAbortedResult.error).toEqual(new Error('Pre-cancelled'))
      expect(generateTextMock).not.toHaveBeenCalled()
      expect(chat.getStatus()).toBe('idle')
      expect(chat.getMessages().getLength()).toBe(2)

      // commitPartialOnAbort: true does NOT commit when aborted before any chunk arrives
      chat.setCommitPartialOnAbort(true)
      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          chat.abort('early-stop')
          yield* []
        })()
      })

      const emptyPartialChunks: string[] = []
      for await (const chunk of chat.sendStream('Aborted before first chunk')) {
        emptyPartialChunks.push(chunk)
      }
      expect(emptyPartialChunks).toEqual([])
      expect(chat.getMessages().getLength()).toBe(2)

      // resetMessages() / reset() transition 'error' -> 'idle' when idle, without clobbering active generation
      generateTextMock.mockRejectedValueOnce(new Error('Upstream 500'))
      await chat.sendResult('Trigger error status')
      expect(chat.getStatus()).toBe('error')

      chat.resetMessages()
      expect(chat.getStatus()).toBe('idle')
      expect(chat.getMessages().isEmpty()).toBe(true)

      // While generating, reset() preserves active 'loading' status
      let releaseResetRace: ((value: { text: string }) => void) | undefined
      generateTextMock.mockImplementationOnce(() => new Promise((resolve) => {
        releaseResetRace = resolve
      }))

      const runningTurn = chat.sendResult('Active turn')
      await vi.waitFor(() => expect(chat.getStatus()).toBe('loading'))

      chat.reset()
      expect(chat.getStatus()).toBe('loading')

      releaseResetRace?.({ text: 'Finished after reset' })
      await runningTurn
      expect(chat.getStatus()).toBe('idle')
    })

    it('isolates finish results for overlapping sendFullStream() under allow and aborts queued turns under queue', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      // 1. Overlapping sendFullStream() under concurrency: 'allow' uses each stream's own finish event.result
      const finishResults: AiGenerateResult<unknown>[] = []
      const allowChat = new AiChat({
        provider: 'mock',
        model: 'gpt-4o',
        logger: false,
        concurrency: 'allow',
        callbacks: {
          onFinish: result => finishResults.push(result)
        }
      })

      let releaseStreamOne: (() => void) | undefined
      const usageOne = {
        inputTokens: 11,
        outputTokens: 22,
        totalTokens: 33,
        inputTokenDetails: { noCacheTokens: 11, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 22, reasoningTokens: 0 }
      }
      const usageTwo = {
        inputTokens: 44,
        outputTokens: 55,
        totalTokens: 99,
        inputTokenDetails: { noCacheTokens: 44, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 55, reasoningTokens: 0 }
      }

      streamTextMock
        .mockReturnValueOnce({
          fullStream: (async function* () {
            yield { type: 'text-delta', text: 'First stream' }
            await new Promise<void>((resolve) => {
              releaseStreamOne = resolve
            })
          })(),
          usage: Promise.resolve(usageOne),
          finishReason: Promise.resolve('stop')
        })
        .mockReturnValueOnce({
          fullStream: (async function* () {
            yield { type: 'text-delta', text: 'Second stream' }
          })(),
          usage: Promise.resolve(usageTwo),
          finishReason: Promise.resolve('stop')
        })

      const streamOnePromise = (async () => {
        const events: AiStreamEvent[] = []
        for await (const event of allowChat.sendFullStream('Turn 1')) {
          events.push(event)
        }
        return events
      })()

      await vi.waitFor(() => expect(releaseStreamOne).toBeDefined())

      const streamTwoEvents: AiStreamEvent[] = []
      for await (const event of allowChat.sendFullStream('Turn 2')) {
        streamTwoEvents.push(event)
      }

      releaseStreamOne?.()
      await streamOnePromise

      expect(streamTwoEvents.some(event => event.type === 'finish')).toBe(true)
      expect(finishResults).toHaveLength(2)
      expect(finishResults[0]?.usage).toEqual(usageTwo)
      expect(finishResults[1]?.usage).toEqual(usageOne)

      const assistantEntries = allowChat.getMessages().getEntries().filter(entry => entry.message.role === 'assistant')
      expect(assistantEntries.map(entry => entry.usage)).toEqual([usageTwo, usageOne])

      // 2. chat.abort() under concurrency: 'queue' cancels both the active turn and queued turns
      const queueChat = new AiChat({
        provider: 'mock',
        model: 'gpt-4o',
        logger: false,
        concurrency: 'queue'
      })

      generateTextMock.mockImplementationOnce(({ abortSignal }: { abortSignal?: AbortSignal }) => new Promise((_resolve, reject) => {
        abortSignal?.addEventListener('abort', () => reject(abortSignal.reason), { once: true })
      }))

      const firstQueued = queueChat.sendResult('First in queue')
      const secondQueued = queueChat.sendResult('Second in queue')

      await vi.waitFor(() => expect(queueChat.isGenerating()).toBe(true))
      const cancelError = new Error('Stop entire queue')
      queueChat.abort(cancelError)

      const [firstOutcome, secondOutcome] = await Promise.all([firstQueued, secondQueued])
      expect(firstOutcome.status).toBe('aborted')
      expect(firstOutcome.error).toBe(cancelError)
      expect(secondOutcome.status).toBe('aborted')
      expect(secondOutcome.error).toBe(cancelError)
      expect(generateTextMock).toHaveBeenCalledTimes(1)
      expect(queueChat.getMessages().isEmpty()).toBe(true)
    })
  })
})
