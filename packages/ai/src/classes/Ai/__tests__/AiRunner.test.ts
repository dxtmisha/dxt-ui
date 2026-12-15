import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiGenerateResult } from '../../../types/aiTypes'
import { AiConfig } from '../AiConfig'
import { AiLogger } from '../AiLogger'
import { AiModel } from '../AiModel'
import { AiProviders } from '../AiProviders'
import { AiRunner } from '../AiRunner'

const { generateTextMock, streamTextMock } = vi.hoisted(() => ({
  generateTextMock: vi.fn(),
  streamTextMock: vi.fn()
}))

vi.mock('ai', async importOriginal => ({
  ...(await importOriginal<typeof import('ai')>()),
  generateText: generateTextMock,
  streamText: streamTextMock
}))

describe('AiRunner', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createRunner(options: ConstructorParameters<typeof AiConfig>[0] = {}): AiRunner {
    const config = new AiConfig({ logger: false, ...options })
    const logger = new AiLogger(config)
    const model = new AiModel(config, logger)
    return new AiRunner(config, model, logger)
  }

  describe('Standard functional requirements (generate, generateStream, usage/finishReason metadata, onBeforeRequest)', () => {
    it('executes onBeforeRequest once before building messages and returns full result with usage and finishReason', async () => {
      const mockModel = { modelId: 'm1' } as never
      AiProviders.add('mock', () => mockModel)
      const usage = {
        inputTokens: 12,
        outputTokens: 8,
        totalTokens: 20,
        inputTokenDetails: { noCacheTokens: 12, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 8, reasoningTokens: 0 }
      }
      generateTextMock.mockResolvedValueOnce({
        text: 'ok',
        finishReason: 'stop',
        usage
      })

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      expect(runner.getLastResult()).toBeUndefined()

      const order: string[] = []
      const result = await runner.generate(
        () => {
          order.push('createMessages')
          return [{ role: 'user', content: 'hello' }]
        },
        {
          system: 'sys',
          onBeforeRequest: async () => {
            order.push('beforeRequest')
          }
        }
      )

      expectTypeOf(result).toEqualTypeOf<AiGenerateResult>()
      expect(result).toEqual({
        status: 'success',
        completed: true,
        text: 'ok',
        finishReason: 'stop',
        usage
      })
      expect(runner.getLastResult()).toEqual(result)
      expect(order).toEqual(['beforeRequest', 'createMessages'])
    })

    it('reports no-model and error statuses transparently without swallowing error objects', async () => {
      const noProviderRunner = createRunner()
      const noModelResult = await noProviderRunner.generate(() => [{ role: 'user', content: 'hi' }])
      expect(noModelResult).toEqual({
        status: 'no-model',
        completed: false,
        text: ''
      })

      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))
      const apiFailure = new Error('429 Too Many Requests')
      generateTextMock.mockRejectedValueOnce(apiFailure)

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      const errorResult = await runner.generate(() => [{ role: 'user', content: 'hi' }])
      expect(errorResult).toEqual({
        status: 'error',
        completed: false,
        text: '',
        error: apiFailure
      })
      expect(runner.getLastResult()).toEqual(errorResult)
    })

    it('invokes onStart and onError hooks during generateStream() and records lastResult metadata', async () => {
      const mockModel = { modelId: 'm1' } as never
      AiProviders.add('mock', () => mockModel)

      const onStart = vi.fn()
      const onError = vi.fn()
      const streamFailure = new Error('stream fail')
      streamTextMock.mockImplementationOnce((params: { onError?: (event: { error: unknown }) => void }) => {
        params.onError?.({ error: streamFailure })
        return {
          textStream: (async function* () {
            yield 'chunk-1'
          })()
        }
      })

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      const chunks: string[] = []
      for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'hi' }], { onStart, onError })) {
        chunks.push(chunk)
      }

      expect(onStart).toHaveBeenCalledTimes(1)
      expect(onError).toHaveBeenCalledWith(streamFailure)
      expect(chunks).toEqual(['chunk-1'])
      expect(runner.getLastResult()).toEqual({
        status: 'error',
        completed: false,
        text: 'chunk-1',
        error: streamFailure
      })

      // Successful stream with usage & finishReason promises
      const streamUsage = {
        inputTokens: 5,
        outputTokens: 3,
        totalTokens: 8,
        inputTokenDetails: { noCacheTokens: 5, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 3, reasoningTokens: 0 }
      }
      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'done'
        })(),
        finishReason: Promise.resolve('stop'),
        usage: Promise.resolve(streamUsage)
      })

      const okChunks: string[] = []
      for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'ok' }])) {
        okChunks.push(chunk)
      }
      expect(okChunks).toEqual(['done'])
      expect(runner.getLastResult()).toEqual({
        status: 'success',
        completed: true,
        text: 'done',
        finishReason: 'stop',
        usage: streamUsage
      })
    })
  })

  describe('AbortSignal handling and retry short-circuiting', () => {
    it('stops immediately without calling generateText or retrying when abortSignal is aborted', async () => {
      const mockModel = { modelId: 'm1' } as never
      AiProviders.add('mock', () => mockModel)

      const runner = createRunner({ provider: 'mock', model: 'm1', maxRetries: 3 })
      const abortReason = new Error('already aborted')
      const preAborted = new AbortController()
      preAborted.abort(abortReason)

      const result = await runner.generate(
        () => [{ role: 'user', content: 'skip' }],
        { abortSignal: preAborted.signal }
      )
      expect(result).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: abortReason
      })
      expect(generateTextMock).not.toHaveBeenCalled()

      // Aborted mid-request does not retry
      const midReason = new Error('mid-flight abort')
      const midAbort = new AbortController()
      generateTextMock.mockImplementationOnce(() => {
        midAbort.abort(midReason)
        return Promise.reject(midReason)
      })

      const midResult = await runner.generate(
        () => [{ role: 'user', content: 'cancel' }],
        { abortSignal: midAbort.signal }
      )
      expect(midResult).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: midReason
      })
      expect(generateTextMock).toHaveBeenCalledTimes(1)
    })

    it('exits stream immediately without calling streamText when abortSignal is already aborted', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      const preAborted = new AbortController()
      preAborted.abort('stop')

      const chunks: string[] = []
      for await (const chunk of runner.generateStream(
        () => [{ role: 'user', content: 'skip' }],
        { abortSignal: preAborted.signal }
      )) {
        chunks.push(chunk)
      }

      expect(chunks).toEqual([])
      expect(streamTextMock).not.toHaveBeenCalled()
      expect(runner.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: 'stop'
      })
    })
  })

  describe('maxRetries forwarding, request timeout, cumulative totalUsage, and generateFullStream()', () => {
    it('forwards configured maxRetries to generateText() and returns error result on failure', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const unauthorized = Object.assign(new Error('Invalid API key'), { statusCode: 401 })
      generateTextMock.mockRejectedValueOnce(unauthorized)

      const runner = createRunner({ provider: 'mock', model: 'm1', maxRetries: 3 })
      const result = await runner.generate(() => [{ role: 'user', content: 'hi' }])
      expect(result.status).toBe('error')
      expect(result.error).toBe(unauthorized)
      expect(generateTextMock).toHaveBeenCalledTimes(1)
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        maxRetries: 3
      }))
    })

    it('forwards timeoutMs as native timeout option to generateText() and records error on timeout', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const timeoutError = new Error('Request timed out after 250ms')
      generateTextMock.mockRejectedValueOnce(timeoutError)

      const runner = createRunner({ provider: 'mock', model: 'm1', timeoutMs: 250 })
      const result = await runner.generate(() => [{ role: 'user', content: 'slow' }])

      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        timeout: 250
      }))
      expect(result.status).toBe('error')
      expect(result.error).toBe(timeoutError)
    })

    it('accumulates getTotalUsage() across completed requests and emits typed events from generateFullStream()', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const usage1 = {
        inputTokens: 10,
        outputTokens: 5,
        totalTokens: 15,
        inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 5, reasoningTokens: 0 }
      }
      const usage2 = {
        inputTokens: 20,
        outputTokens: 12,
        totalTokens: 32,
        inputTokenDetails: { noCacheTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 12, reasoningTokens: 0 }
      }

      generateTextMock.mockResolvedValueOnce({ text: 'one', usage: usage1 })
      streamTextMock.mockReturnValueOnce({
        fullStream: (async function* () {
          yield { type: 'reasoning-delta', text: 'Plan' }
          yield { type: 'tool-call', toolCallId: 'c1', toolName: 'lookup', input: { id: '1' } }
          yield { type: 'tool-result', toolCallId: 'c1', toolName: 'lookup', input: { id: '1' }, output: { ok: true } }
          yield { type: 'text-delta', text: 'Done!' }
        })(),
        usage: Promise.resolve(usage2),
        finishReason: Promise.resolve('stop')
      })

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      await runner.generate(() => [{ role: 'user', content: 'first' }])

      const events = []
      for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'second' }])) {
        events.push(event)
      }

      expect(events.map(event => event.type)).toEqual([
        'reasoning',
        'tool-call',
        'tool-result',
        'text',
        'finish'
      ])
      expect(runner.getTotalUsage()).toEqual({
        inputTokens: 30,
        outputTokens: 17,
        totalTokens: 47,
        requests: 2
      })

      runner.resetTotalUsage()
      expect(runner.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      })
    })

    it('combines config.options.abortSignal with timeoutMs and classifies stream timeout as error', async () => {
      vi.useFakeTimers()
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      // 1. config.options.abortSignal is preserved alongside timeoutMs and records status: 'aborted'
      const configAbort = new AbortController()
      const runnerWithConfigAbort = createRunner({
        provider: 'mock',
        model: 'm1',
        timeoutMs: 5000,
        options: { abortSignal: configAbort.signal }
      })

      generateTextMock.mockImplementationOnce((params: { abortSignal?: AbortSignal }) => new Promise((_resolve, reject) => {
        params.abortSignal?.addEventListener('abort', () => {
          reject(params.abortSignal?.reason ?? new Error('aborted'))
        })
      }))

      const abortPending = runnerWithConfigAbort.generate(() => [{ role: 'user', content: 'wait' }])
      await vi.advanceTimersByTimeAsync(10)
      configAbort.abort('config-cancelled')

      const abortedResult = await abortPending
      expect(abortedResult).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: 'config-cancelled'
      })

      // 2. Stream timeoutMs forwards native timeout and classifies timeout error as 'error' (not 'aborted')
      const onStreamError = vi.fn()
      const streamTimeoutError = new Error('stream timed out')
      const streamTimeoutRunner = createRunner({
        provider: 'mock',
        model: 'm1',
        timeoutMs: 200
      })
      streamTextMock.mockImplementationOnce(() => ({
        fullStream: (async function* () {
          yield { type: 'text-delta', text: 'Partial' }
          throw streamTimeoutError
        })()
      }))

      const collectedEvents = []
      for await (const event of streamTimeoutRunner.generateFullStream(
        () => [{ role: 'user', content: 'slow stream' }],
        { onError: onStreamError }
      )) {
        collectedEvents.push(event)
      }

      expect(streamTextMock).toHaveBeenCalledWith(expect.objectContaining({
        timeout: 200
      }))
      expect(collectedEvents.map(event => event.type)).toEqual(['text', 'error', 'finish'])
      expect(onStreamError).toHaveBeenCalledTimes(1)
      expect(streamTimeoutRunner.getLastResult()?.status).toBe('error')
      expect(streamTimeoutRunner.getLastResult()?.text).toBe('Partial')

      // 3. setTotalUsage sanitizes negative / NaN / Infinity values to 0
      streamTimeoutRunner.setTotalUsage({
        inputTokens: -5,
        outputTokens: Number.NaN,
        totalTokens: Number.POSITIVE_INFINITY,
        requests: 3
      })
      expect(streamTimeoutRunner.getTotalUsage()).toEqual({
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 3
      })
    })
  })

  describe('Non-destructive options merging, structured output, tools, and defensive copies', () => {
    it('preserves config maxRetries when config.options.maxRetries is undefined and honors falsy 0', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))
      generateTextMock.mockResolvedValue({ text: 'ok' })

      const runnerWithUndefinedOption = createRunner({
        provider: 'mock',
        model: 'm1',
        maxRetries: 4,
        options: { maxRetries: undefined, temperature: 0.2 }
      })
      await runnerWithUndefinedOption.generate(() => [{ role: 'user', content: 'hi' }])
      expect(generateTextMock).toHaveBeenLastCalledWith(expect.objectContaining({
        maxRetries: 4,
        temperature: 0.2
      }))

      const runnerWithZeroOverride = createRunner({
        provider: 'mock',
        model: 'm1',
        maxRetries: 4,
        options: { maxRetries: 0 }
      })
      await runnerWithZeroOverride.generate(() => [{ role: 'user', content: 'hi' }])
      expect(generateTextMock).toHaveBeenLastCalledWith(expect.objectContaining({
        maxRetries: 0
      }))
    })

    it('returns typed structured output, tool metadata, headers, and defensive copies from getLastResult() / getTotalUsage()', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const usage = {
        inputTokens: 10,
        outputTokens: 6,
        totalTokens: undefined as unknown as number,
        inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 6, reasoningTokens: 0 }
      }
      const toolCalls = [{ type: 'tool-call', toolCallId: 'c1', toolName: 'ping', input: {} }]
      const toolResults = [{ type: 'tool-result', toolCallId: 'c1', toolName: 'ping', input: {}, output: 'pong' }]
      const responseMessages = [{ role: 'assistant', content: 'Привет tiếng Việt 🚀' }]
      const outputSpec = { type: 'object' } as never

      generateTextMock.mockResolvedValueOnce({
        text: '{"answer":"Привет tiếng Việt 🚀"}',
        output: { answer: 'Привет tiếng Việt 🚀' },
        finishReason: 'stop',
        usage,
        toolCalls,
        toolResults,
        responseMessages
      })

      const runner = createRunner({
        provider: 'mock',
        model: 'm1',
        headers: { 'x-trace': 'abc' }
      })

      const result = await runner.generate<{ answer: string }>(
        () => [{ role: 'user', content: 'ping' }],
        {
          output: outputSpec,
          tools: { toolChoice: 'auto' }
        }
      )

      expectTypeOf(result).toEqualTypeOf<AiGenerateResult<{ answer: string }>>()
      expect(result.output).toEqual({ answer: 'Привет tiếng Việt 🚀' })
      expect(result.toolCalls).toEqual(toolCalls)
      expect(result.toolResults).toEqual(toolResults)
      expect(result.responseMessages).toEqual(responseMessages)
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        headers: { 'x-trace': 'abc' },
        output: outputSpec,
        toolChoice: 'auto'
      }))

      // totalTokens falls back to inputTokens + outputTokens when omitted
      expect(runner.getTotalUsage()).toEqual({
        inputTokens: 10,
        outputTokens: 6,
        totalTokens: 16,
        requests: 1
      })

      // Defensive copy isolation
      const snapshot = runner.getLastResult()
      snapshot?.toolCalls?.push({} as never)
      snapshot?.responseMessages?.push({ role: 'user', content: 'mutated' })
      const usageSnapshot = runner.getTotalUsage()
      usageSnapshot.totalTokens = 9999

      expect(runner.getLastResult()?.toolCalls).toHaveLength(1)
      expect(runner.getLastResult()?.responseMessages).toHaveLength(1)
      expect(runner.getTotalUsage().totalTokens).toBe(16)
    })

    it('records error result before calling process.exit(1) when exitOnError is true and isolates instances', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))
      const failure = new Error('fatal')
      generateTextMock.mockRejectedValueOnce(failure)

      const runnerA = createRunner({ provider: 'mock', model: 'm1' })
      const runnerB = createRunner({ provider: 'mock', model: 'm1' })

      let lastResultAtExit: AiGenerateResult<unknown> | undefined
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => {
        lastResultAtExit = runnerA.getLastResult()
        return undefined as never
      }) as typeof process.exit)

      const result = await runnerA.generate(() => [{ role: 'user', content: 'boom' }], { exitOnError: true })

      expect(exitSpy).toHaveBeenCalledWith(1)
      expect(lastResultAtExit).toEqual({
        status: 'error',
        completed: false,
        text: '',
        error: failure
      })
      expect(result).toEqual(lastResultAtExit)
      expect(runnerB.getLastResult()).toBeUndefined()
    })
  })

  describe('Unified streaming edge cases, linkAbortSignals cleanup, and partial metadata resilience', () => {
    it('links distinct config and call abortSignals and cleans up listeners after completion', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const configController = new AbortController()
      const callController = new AbortController()
      const configRemoveSpy = vi.spyOn(configController.signal, 'removeEventListener')
      const callRemoveSpy = vi.spyOn(callController.signal, 'removeEventListener')

      generateTextMock.mockResolvedValueOnce({ text: 'completed' })

      const runner = createRunner({
        provider: 'mock',
        model: 'm1',
        options: { abortSignal: configController.signal }
      })

      const result = await runner.generate(
        () => [{ role: 'user', content: 'hello' }],
        { abortSignal: callController.signal }
      )

      expect(result.status).toBe('success')
      expect(configRemoveSpy).toHaveBeenCalledWith('abort', expect.any(Function))
      expect(callRemoveSpy).toHaveBeenCalledWith('abort', expect.any(Function))
    })

    it('supports AI SDK v7 result.stream, early consumer break cleanup, and partial metadata recovery', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      // 1. Prefers modern result.stream and preserves fulfilled metadata even when usage rejects
      streamTextMock.mockReturnValueOnce({
        stream: (async function* () {
          yield { type: 'text-delta', text: 'Привет ' }
          yield { type: 'text-delta', text: 'мир' }
        })(),
        finishReason: Promise.resolve('stop'),
        usage: Promise.reject(new Error('usage unavailable')),
        responseMessages: Promise.resolve([{ role: 'assistant', content: 'Привет мир' }])
      })

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      const events = []
      for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'hi' }])) {
        events.push(event)
      }

      expect(events.map(event => event.type)).toEqual(['text', 'text', 'finish'])
      expect(runner.getLastResult()).toEqual({
        status: 'success',
        completed: true,
        text: 'Привет мир',
        finishReason: 'stop',
        responseMessages: [{ role: 'assistant', content: 'Привет мир' }]
      })

      // 2. Early consumer break records aborted partial text and runs cleanup
      const configAbort = new AbortController()
      const callAbort = new AbortController()
      const removeSpy = vi.spyOn(callAbort.signal, 'removeEventListener')
      const runnerWithAbort = createRunner({
        provider: 'mock',
        model: 'm1',
        options: { abortSignal: configAbort.signal }
      })

      streamTextMock.mockReturnValueOnce({
        textStream: (async function* () {
          yield 'part-1'
          yield 'part-2'
        })()
      })

      const collected: string[] = []
      for await (const chunk of runnerWithAbort.generateStream(
        () => [{ role: 'user', content: 'cut' }],
        { abortSignal: callAbort.signal }
      )) {
        collected.push(chunk)
        break
      }

      expect(collected).toEqual(['part-1'])
      expect(runnerWithAbort.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: 'part-1'
      })
      expect(removeSpy).toHaveBeenCalledWith('abort', expect.any(Function))
    })

    it('emits error event on stream onError without inline error part and ignores spurious onError on caller abort', async () => {
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const runner = createRunner({ provider: 'mock', model: 'm1' })
      const streamFailure = new Error('upstream dropped')
      const onError = vi.fn()

      streamTextMock.mockImplementationOnce((params: { onError?: (event: { error: unknown }) => void }) => {
        params.onError?.({ error: streamFailure })
        return {
          textStream: (async function* () {
            yield 'partial'
          })()
        }
      })

      const events = []
      for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'hi' }], { onError })) {
        events.push(event)
      }

      expect(events.map(event => event.type)).toEqual(['text', 'error', 'finish'])
      expect(onError).toHaveBeenCalledTimes(1)
      expect(runner.getLastResult()).toEqual({
        status: 'error',
        completed: false,
        text: 'partial',
        error: streamFailure
      })

      // Caller abort suppresses onError callback and records 'aborted'
      const abortController = new AbortController()
      const onAbortError = vi.fn()
      streamTextMock.mockImplementationOnce((params: { onError?: (event: { error: unknown }) => void }) => ({
        fullStream: (async function* () {
          yield { type: 'text-delta', text: 'half' }
          abortController.abort('user-stop')
          params.onError?.({ error: new Error('AbortError') })
          yield { type: 'error', error: new Error('AbortError') }
        })()
      }))

      const abortedEvents = []
      for await (const event of runner.generateFullStream(
        () => [{ role: 'user', content: 'stop' }],
        { abortSignal: abortController.signal, onError: onAbortError }
      )) {
        abortedEvents.push(event)
      }

      expect(onAbortError).not.toHaveBeenCalled()
      expect(abortedEvents.map(event => event.type)).toEqual(['text', 'finish'])
      expect(runner.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: 'half',
        error: 'user-stop'
      })
    })

    it('handles missing model and model.ensure() rejection cleanly during streaming', async () => {
      const noProviderRunner = createRunner()
      const noModelEvents = []
      for await (const event of noProviderRunner.generateFullStream(() => [{ role: 'user', content: 'hi' }])) {
        noModelEvents.push(event)
      }

      expect(noModelEvents).toEqual([
        {
          type: 'finish',
          result: {
            status: 'no-model',
            completed: false,
            text: ''
          }
        }
      ])

      const initError = new Error('provider bootstrap failed')
      AiProviders.add('broken', () => {
        throw initError
      })
      const onError = vi.fn()
      const brokenRunner = createRunner({ provider: 'broken', model: 'm1' })
      const errorEvents = []
      for await (const event of brokenRunner.generateFullStream(
        () => [{ role: 'user', content: 'hi' }],
        { onError }
      )) {
        errorEvents.push(event)
      }

      expect(onError).toHaveBeenCalledWith(initError)
      expect(errorEvents.map(event => event.type)).toEqual(['error', 'finish'])
      expect(brokenRunner.getLastResult()).toEqual({
        status: 'error',
        completed: false,
        text: '',
        error: initError
      })
    })
  })
})
