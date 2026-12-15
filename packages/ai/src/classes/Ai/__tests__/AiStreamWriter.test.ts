import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiStreamWriter } from '../AiStreamWriter'
import { toAiUsage } from '../../../functions/toAiUsage'
import type { AiCliStreamPart } from '../../../types/aiCliTypes'

/** Creates a mock `ReadableStreamDefaultController` recording enqueued parts and terminal calls */
function createMockController() {
  const parts: AiCliStreamPart[] = []
  const enqueue = vi.fn((chunk: AiCliStreamPart) => {
    parts.push(chunk)
  })
  const close = vi.fn()
  const error = vi.fn()

  const controller = {
    desiredSize: 1,
    enqueue,
    close,
    error
  } as unknown as ReadableStreamDefaultController<AiCliStreamPart>

  return {
    controller,
    parts,
    enqueue,
    close,
    error
  }
}

describe('AiStreamWriter', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lifecycle, metadata, reasoning/text transitions)', () => {
    it('emits stream-start, response-metadata, reasoning, text, and finish parts in a fluent chain', () => {
      vi.useFakeTimers()
      const fixedDate = new Date('2026-06-15T12:00:00.000Z')
      vi.setSystemTime(fixedDate)

      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)
      const usage = toAiUsage({ inputTotal: 12, outputTotal: 34, outputText: 20, outputReasoning: 14 })

      expect(writer.isClosed()).toBe(false)
      expect(writer.isFinished()).toBe(false)
      expect(writer.hasEmittedText()).toBe(false)

      const returned = writer
        .start()
        .metadata('gpt-4o', 'session-1')
        .reasoning('Step 1. ')
        .reasoning('Step 2.')
        .text('Hello, ')
        .text('world!')
        .finish({ unified: 'stop', raw: 'end_turn' }, usage, true)

      expect(returned).toBe(writer)
      expect(writer.hasEmittedText()).toBe(true)
      expect(writer.isFinished()).toBe(true)
      expect(writer.isClosed()).toBe(true)
      expect(close).toHaveBeenCalledTimes(1)

      expect(parts).toEqual([
        { type: 'stream-start', warnings: [] },
        { type: 'response-metadata', id: 'session-1', modelId: 'gpt-4o', timestamp: fixedDate },
        { type: 'reasoning-start', id: 'reasoning-0' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: 'Step 1. ' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: 'Step 2.' },
        { type: 'reasoning-end', id: 'reasoning-0' },
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Hello, ' },
        { type: 'text-delta', id: 'text-0', delta: 'world!' },
        { type: 'text-end', id: 'text-0' },
        {
          type: 'finish',
          finishReason: { unified: 'stop', raw: 'end_turn' },
          usage
        }
      ])
    })

    it('transitions cleanly across multiple alternating reasoning and text blocks', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .text('Draft')
        .reasoning('Wait, rethink')
        .text('Final')
        .reasoning('Post-check')
        .closeBlocks()

      expect(parts).toEqual([
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Draft' },
        { type: 'text-end', id: 'text-0' },
        { type: 'reasoning-start', id: 'reasoning-0' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: 'Wait, rethink' },
        { type: 'reasoning-end', id: 'reasoning-0' },
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Final' },
        { type: 'text-end', id: 'text-0' },
        { type: 'reasoning-start', id: 'reasoning-0' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: 'Post-check' },
        { type: 'reasoning-end', id: 'reasoning-0' }
      ])
    })

    it('omits id in response-metadata when undefined or empty, and preserves non-empty id such as "0"', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .metadata('claude-sonnet-4')
        .metadata('claude-sonnet-4', '')
        .metadata('claude-sonnet-4', '0')

      expect(parts).toHaveLength(3)

      const firstMeta = parts[0]
      const secondMeta = parts[1]
      const thirdMeta = parts[2]

      expect(firstMeta?.type).toBe('response-metadata')
      expect('id' in (firstMeta as Record<string, unknown>)).toBe(false)
      expect((firstMeta as { timestamp: Date }).timestamp).toBeInstanceOf(Date)

      expect('id' in (secondMeta as Record<string, unknown>)).toBe(false)
      expect((thirdMeta as { id?: string }).id).toBe('0')
    })

    it('uses custom textBlockId and reasoningBlockId across start, delta, and end events', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller, 'custom-text-7', 'custom-reason-3')

      writer
        .reasoning('Thinking')
        .text('Answer')
        .closeBlocks()

      expect(parts).toEqual([
        { type: 'reasoning-start', id: 'custom-reason-3' },
        { type: 'reasoning-delta', id: 'custom-reason-3', delta: 'Thinking' },
        { type: 'reasoning-end', id: 'custom-reason-3' },
        { type: 'text-start', id: 'custom-text-7' },
        { type: 'text-delta', id: 'custom-text-7', delta: 'Answer' },
        { type: 'text-end', id: 'custom-text-7' }
      ])
    })

    it('exposes exact return types for all public methods', () => {
      const { controller } = createMockController()
      const writer = new AiStreamWriter(controller)

      expectTypeOf(writer.isClosed()).toEqualTypeOf<boolean>()
      expectTypeOf(writer.isFinished()).toEqualTypeOf<boolean>()
      expectTypeOf(writer.hasEmittedText()).toEqualTypeOf<boolean>()
      expectTypeOf(writer.start()).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.metadata('model')).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.reasoning('chunk')).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.text('chunk')).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.closeBlocks()).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.error(new Error('boom'))).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.finish()).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.close()).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.fail(new Error('fatal'))).toEqualTypeOf<AiStreamWriter>()
      expectTypeOf(writer.markClosed()).toEqualTypeOf<AiStreamWriter>()
    })
  })

  describe('Empty delta skipping, whitespace tokens, and closeBlocks behavior', () => {
    it('skips empty reasoning and text deltas without opening blocks or closing active opposite blocks', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .reasoning('')
        .text('')

      expect(parts).toEqual([])
      expect(writer.hasEmittedText()).toBe(false)

      writer
        .text('Hello')
        .reasoning('')
        .text('')
        .text('!')
        .closeBlocks()

      expect(parts).toEqual([
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Hello' },
        { type: 'text-delta', id: 'text-0', delta: '!' },
        { type: 'text-end', id: 'text-0' }
      ])
    })

    it('emits whitespace-only chunks and falsy-looking string "0" as valid streaming deltas', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .reasoning(' ')
        .reasoning('\n\t')
        .text(' ')
        .text('0')
        .text('\n')
        .closeBlocks()

      expect(writer.hasEmittedText()).toBe(true)
      expect(parts).toEqual([
        { type: 'reasoning-start', id: 'reasoning-0' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: ' ' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: '\n\t' },
        { type: 'reasoning-end', id: 'reasoning-0' },
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: ' ' },
        { type: 'text-delta', id: 'text-0', delta: '0' },
        { type: 'text-delta', id: 'text-0', delta: '\n' },
        { type: 'text-end', id: 'text-0' }
      ])
    })

    it('treats closeBlocks() as a no-op when no blocks are open and allows re-opening blocks afterwards', () => {
      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer.closeBlocks()
      expect(parts).toEqual([])
      expect(writer.isClosed()).toBe(false)
      expect(close).not.toHaveBeenCalled()

      writer.text('First').closeBlocks().closeBlocks().text('Second').closeBlocks()

      expect(parts).toEqual([
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'First' },
        { type: 'text-end', id: 'text-0' },
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Second' },
        { type: 'text-end', id: 'text-0' }
      ])
      expect(writer.isClosed()).toBe(false)
    })

    it('skips closeBlocks() safely when the stream was already closed, failed, or marked closed while a block was open', () => {
      const closedMock = createMockController()
      const closedWriter = new AiStreamWriter(closedMock.controller)
      closedWriter.text('partial').close()
      const countAfterClose = closedMock.parts.length
      closedWriter.closeBlocks()
      expect(closedMock.parts).toHaveLength(countAfterClose)

      const markedMock = createMockController()
      const markedWriter = new AiStreamWriter(markedMock.controller)
      markedWriter.reasoning('partial').markClosed()
      const countAfterMark = markedMock.parts.length
      markedWriter.closeBlocks()
      expect(markedMock.parts).toHaveLength(countAfterMark)

      const failedMock = createMockController()
      const failedWriter = new AiStreamWriter(failedMock.controller)
      failedWriter.text('partial').fail(new Error('network'))
      const countAfterFail = failedMock.parts.length
      failedWriter.closeBlocks()
      expect(failedMock.parts).toHaveLength(countAfterFail)
    })
  })

  describe('Error handling, idempotent finish, close, fail, and markClosed', () => {
    it('emits error without closing open blocks or stream when closeStream is false', () => {
      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)
      const streamError = new Error('transient warning')

      writer
        .text('Partial')
        .error(streamError)
        .error(0, false)
        .error(false, false)
        .error(null, false)

      expect(writer.isClosed()).toBe(false)
      expect(close).not.toHaveBeenCalled()
      expect(parts).toEqual([
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Partial' },
        { type: 'error', error: streamError },
        { type: 'error', error: 0 },
        { type: 'error', error: false },
        { type: 'error', error: null }
      ])
    })

    it('closes open blocks before emitting error and closes stream when closeStream is true', () => {
      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)
      const fatalError = new Error('provider failed')

      writer
        .reasoning('Half thought')
        .error(fatalError, true)
        .error(new Error('ignored second error'), true)
        .text('ignored text')

      expect(writer.isClosed()).toBe(true)
      expect(close).toHaveBeenCalledTimes(1)
      expect(parts).toEqual([
        { type: 'reasoning-start', id: 'reasoning-0' },
        { type: 'reasoning-delta', id: 'reasoning-0', delta: 'Half thought' },
        { type: 'reasoning-end', id: 'reasoning-0' },
        { type: 'error', error: fatalError }
      ])
    })

    it('emits default finishReason and empty usage when finish() is called with no arguments', () => {
      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer.finish()

      expect(writer.isFinished()).toBe(true)
      expect(writer.isClosed()).toBe(false)
      expect(close).not.toHaveBeenCalled()
      expect(parts).toEqual([
        {
          type: 'finish',
          finishReason: { unified: 'stop', raw: undefined },
          usage: toAiUsage()
        }
      ])
    })

    it('guarantees idempotent finish() and closes stream when a subsequent finish() passes closeStream = true', () => {
      const { controller, parts, close } = createMockController()
      const writer = new AiStreamWriter(controller)
      const initialUsage = toAiUsage({ inputTotal: 5, outputTotal: 10 })
      const duplicateUsage = toAiUsage({ inputTotal: 99, outputTotal: 99 })

      writer
        .text('Done')
        .finish({ unified: 'length', raw: 'max_tokens' }, initialUsage, false)

      expect(writer.isFinished()).toBe(true)
      expect(writer.isClosed()).toBe(false)
      expect(close).not.toHaveBeenCalled()

      // Duplicate finish without closeStream must not emit a second finish part
      writer.finish({ unified: 'stop', raw: 'stop' }, duplicateUsage, false)
      expect(writer.isClosed()).toBe(false)
      expect(close).not.toHaveBeenCalled()

      // Subsequent finish with closeStream = true closes the stream without duplicating finish
      writer.finish(undefined, undefined, true)
      expect(writer.isClosed()).toBe(true)
      expect(close).toHaveBeenCalledTimes(1)

      // Additional calls after closed are pure no-ops
      writer.finish(undefined, undefined, true)
      expect(close).toHaveBeenCalledTimes(1)

      const finishParts = parts.filter(part => part.type === 'finish')
      expect(finishParts).toEqual([
        {
          type: 'finish',
          finishReason: { unified: 'length', raw: 'max_tokens' },
          usage: initialUsage
        }
      ])
    })

    it('errors the controller once via fail() and ignores all subsequent operations', () => {
      const { controller, parts, close, error } = createMockController()
      const writer = new AiStreamWriter(controller)
      const cause = new Error('socket hang up')

      writer
        .start()
        .fail(cause)
        .fail(new Error('second failure'))
        .close()
        .text('ignored')
        .reasoning('ignored')
        .metadata('ignored')
        .error('ignored', true)
        .finish(undefined, undefined, true)

      expect(writer.isClosed()).toBe(true)
      expect(writer.isFinished()).toBe(false)
      expect(error).toHaveBeenCalledTimes(1)
      expect(error).toHaveBeenCalledWith(cause)
      expect(close).not.toHaveBeenCalled()
      expect(parts).toEqual([{ type: 'stream-start', warnings: [] }])
    })

    it('marks writer closed via markClosed() without invoking controller.close() or controller.error()', () => {
      const { controller, parts, close, error } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .start()
        .markClosed()
        .metadata('gpt-4o', 'id-1')
        .reasoning('ignored')
        .text('ignored')
        .closeBlocks()
        .error('ignored', true)
        .finish(undefined, undefined, true)
        .close()
        .fail(new Error('ignored'))

      expect(writer.isClosed()).toBe(true)
      expect(writer.isFinished()).toBe(false)
      expect(writer.hasEmittedText()).toBe(false)
      expect(close).not.toHaveBeenCalled()
      expect(error).not.toHaveBeenCalled()
      expect(parts).toEqual([{ type: 'stream-start', warnings: [] }])
    })

    it('ignores subsequent close() calls when already closed', () => {
      const { controller, close } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer.close().close().close()

      expect(writer.isClosed()).toBe(true)
      expect(close).toHaveBeenCalledTimes(1)
    })
  })

  describe('Multilingual, Unicode, and real Web ReadableStream integration', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji deltas intact', () => {
      const { controller, parts } = createMockController()
      const writer = new AiStreamWriter(controller)

      writer
        .reasoning('Анализ: Học tiếng Việt 🇻🇳')
        .text('Привет Мир — 你好 世界 🚀 🔥 👨‍👩‍👧‍👦')
        .finish(undefined, undefined, true)

      expect(parts[1]).toEqual({
        type: 'reasoning-delta',
        id: 'reasoning-0',
        delta: 'Анализ: Học tiếng Việt 🇻🇳'
      })
      expect(parts[4]).toEqual({
        type: 'text-delta',
        id: 'text-0',
        delta: 'Привет Мир — 你好 世界 🚀 🔥 👨‍👩‍👧‍👦'
      })
    })

    it('streams parts cleanly through a real ReadableStream and handles consumer cancellation via markClosed()', async () => {
      const collected: AiCliStreamPart[] = []
      const stream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          const writer = new AiStreamWriter(controller)
          writer
            .start()
            .reasoning('Plan')
            .text('Result')
            .finish(undefined, toAiUsage({ inputTotal: 2, outputTotal: 3 }), true)
        }
      })

      const reader = stream.getReader()
      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          break
        }
        collected.push(value)
      }

      expect(collected.map(part => part.type)).toEqual([
        'stream-start',
        'reasoning-start',
        'reasoning-delta',
        'reasoning-end',
        'text-start',
        'text-delta',
        'text-end',
        'finish'
      ])

      // Verify real ReadableStream cancellation + markClosed() never throws on subsequent writes
      let cancelWriter: AiStreamWriter | undefined
      const cancellableStream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          cancelWriter = new AiStreamWriter(controller)
          cancelWriter.start().text('chunk-1')
        },
        cancel: () => {
          cancelWriter?.markClosed()
        }
      })

      const cancelReader = cancellableStream.getReader()
      await cancelReader.read()
      await cancelReader.cancel('consumer aborted')

      expect(cancelWriter?.isClosed()).toBe(true)
      expect(() => {
        cancelWriter?.text('chunk-2').closeBlocks().finish(undefined, undefined, true)
      }).not.toThrow()
    })

    it('propagates fail() error to real ReadableStream consumers', async () => {
      const expectedError = new Error('upstream disconnect')
      const stream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          const writer = new AiStreamWriter(controller)
          writer.fail(expectedError)
        }
      })

      const reader = stream.getReader()
      await expect(reader.read()).rejects.toThrow('upstream disconnect')
    })
  })

  describe('Instance isolation and SSR safety', () => {
    it('maintains completely independent state across concurrent AiStreamWriter instances', () => {
      const firstMock = createMockController()
      const secondMock = createMockController()

      const firstWriter = new AiStreamWriter(firstMock.controller, 'text-a', 'reason-a')
      const secondWriter = new AiStreamWriter(secondMock.controller, 'text-b', 'reason-b')

      firstWriter.start().text('Alpha').finish(undefined, undefined, true)
      secondWriter.start().reasoning('Beta thought')

      expect(firstWriter.isClosed()).toBe(true)
      expect(firstWriter.isFinished()).toBe(true)
      expect(firstWriter.hasEmittedText()).toBe(true)

      expect(secondWriter.isClosed()).toBe(false)
      expect(secondWriter.isFinished()).toBe(false)
      expect(secondWriter.hasEmittedText()).toBe(false)

      expect(firstMock.parts.map(part => part.type)).toEqual([
        'stream-start',
        'text-start',
        'text-delta',
        'text-end',
        'finish'
      ])
      expect(secondMock.parts.map(part => part.type)).toEqual([
        'stream-start',
        'reasoning-start',
        'reasoning-delta'
      ])
    })
  })
})
