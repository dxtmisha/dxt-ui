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

  describe('Smart retry, request timeout, cumulative totalUsage, and generateFullStream()', () => {
    it('skips retries for non-retryable HTTP client errors (401/400) and supports custom shouldRetry()', async () => {
      vi.useFakeTimers()
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      const unauthorized = Object.assign(new Error('Invalid API key'), { statusCode: 401 })
      generateTextMock.mockRejectedValueOnce(unauthorized)

      const runner = createRunner({ provider: 'mock', model: 'm1', maxRetries: 3 })
      const result = await runner.generate(() => [{ role: 'user', content: 'hi' }])
      expect(result.status).toBe('error')
      expect(result.error).toBe(unauthorized)
      expect(generateTextMock).toHaveBeenCalledTimes(1)

      // Custom shouldRetry overrides default heuristic
      const shouldRetry = vi.fn().mockReturnValue(true)
      const customRunner = createRunner({
        provider: 'mock',
        model: 'm1',
        maxRetries: 1,
        shouldRetry
      })
      generateTextMock
        .mockRejectedValueOnce(unauthorized)
        .mockResolvedValueOnce({ text: 'retried-ok' })

      const pending = customRunner.generate(() => [{ role: 'user', content: 'retry me' }])
      await vi.advanceTimersByTimeAsync(1000)

      expect((await pending).text).toBe('retried-ok')
      expect(shouldRetry).toHaveBeenCalledWith(unauthorized, 1)
    })

    it('enforces timeoutMs by aborting hanging generate() calls', async () => {
      vi.useFakeTimers()
      AiProviders.add('mock', () => ({ modelId: 'm1' } as never))

      generateTextMock.mockImplementationOnce((params: { abortSignal?: AbortSignal }) => new Promise((_resolve, reject) => {
        params.abortSignal?.addEventListener('abort', () => {
          reject(params.abortSignal?.reason ?? new Error('timed out'))
        })
      }))

      const runner = createRunner({ provider: 'mock', model: 'm1', timeoutMs: 250 })
      const pending = runner.generate(() => [{ role: 'user', content: 'slow' }])
      await vi.advanceTimersByTimeAsync(250)

      const result = await pending
      expect(result.status).toBe('error')
      expect(result.error).toBeInstanceOf(Error)
      expect((result.error as Error).message).toContain('250ms')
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

    it('combines config.options.abortSignal with timeoutMs, interrupts retry sleep on abort, and classifies stream timeout as error', async () => {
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

      // 2. Aborting during exponential retry backoff resolves immediately without waiting for full backoff timer
      const backoffAbort = new AbortController()
      const retryRunner = createRunner({
        provider: 'mock',
        model: 'm1',
        maxRetries: 3
      })
      generateTextMock.mockRejectedValueOnce(new Error('503 Unavailable'))

      const retryPending = retryRunner.generate(
        () => [{ role: 'user', content: 'retry' }],
        { abortSignal: backoffAbort.signal }
      )
      await vi.advanceTimersByTimeAsync(50)
      backoffAbort.abort('cancelled-during-sleep')

      const cancelledDuringSleep = await retryPending
      expect(cancelledDuringSleep).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: 'cancelled-during-sleep'
      })
      expect(generateTextMock).toHaveBeenCalledTimes(2)

      // 3. Stream timeoutMs records status: 'error' (not 'aborted') and fires onError once
      const onStreamError = vi.fn()
      const streamTimeoutRunner = createRunner({
        provider: 'mock',
        model: 'm1',
        timeoutMs: 200
      })
      streamTextMock.mockImplementationOnce((params: { abortSignal?: AbortSignal }) => ({
        fullStream: (async function* () {
          yield { type: 'text-delta', text: 'Partial' }
          await new Promise((_resolve, reject) => {
            params.abortSignal?.addEventListener('abort', () => {
              reject(params.abortSignal?.reason ?? new Error('timed out'))
            })
          })
        })()
      }))

      const streamPromise = (async () => {
        const collected = []
        for await (const event of streamTimeoutRunner.generateFullStream(
          () => [{ role: 'user', content: 'slow stream' }],
          { onError: onStreamError }
        )) {
          collected.push(event)
        }
        return collected
      })()

      await vi.advanceTimersByTimeAsync(200)
      const collectedEvents = await streamPromise
      expect(collectedEvents.map(event => event.type)).toEqual(['text', 'error', 'finish'])
      expect(onStreamError).toHaveBeenCalledTimes(1)
      expect(streamTimeoutRunner.getLastResult()?.status).toBe('error')
      expect(streamTimeoutRunner.getLastResult()?.text).toBe('Partial')

      // 4. setTotalUsage sanitizes negative / NaN / Infinity values to 0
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
})
