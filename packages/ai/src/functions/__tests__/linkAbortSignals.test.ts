import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { linkAbortSignals, type AiLinkedAbortController } from '../linkAbortSignals'

describe('linkAbortSignals', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path, types, and reason forwarding)', () => {
    it('creates a fresh AbortController and aborts it when any linked source signal aborts', () => {
      const sourceA = new AbortController()
      const sourceB = new AbortController()

      const linked = linkAbortSignals([sourceA.signal, sourceB.signal])

      expectTypeOf(linked).toEqualTypeOf<AiLinkedAbortController>()
      expect(linked.controller).toBeInstanceOf(AbortController)
      expect(linked.controller.signal.aborted).toBe(false)

      const reason = new Error('request timed out')
      sourceB.abort(reason)

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe(reason)

      linked.cleanup()
    })

    it('forwards default DOMException AbortError when a source signal aborts without an explicit reason', () => {
      const source = new AbortController()
      const linked = linkAbortSignals([source.signal])

      source.abort()

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe(source.signal.reason)
      expect(linked.controller.signal.reason).toBeInstanceOf(DOMException)

      linked.cleanup()
    })

    it('links signals into a caller-provided custom AbortController', () => {
      const source = new AbortController()
      const customController = new AbortController()

      const linked = linkAbortSignals([source.signal], customController)

      expect(linked.controller).toBe(customController)
      expect(customController.signal.aborted).toBe(false)

      source.abort('cancelled-by-caller')

      expect(customController.signal.aborted).toBe(true)
      expect(customController.signal.reason).toBe('cancelled-by-caller')

      linked.cleanup()
    })

    it('keeps the first abort reason when multiple source signals abort sequentially', () => {
      const first = new AbortController()
      const second = new AbortController()
      const linked = linkAbortSignals([first.signal, second.signal])

      first.abort('first-reason')
      second.abort('second-reason')

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('first-reason')

      linked.cleanup()
    })

    it('accepts readonly signal tuples and does not mutate the caller array', () => {
      const source = new AbortController()
      const signals = [undefined, source.signal, null] as const

      const linked = linkAbortSignals(signals)

      expect(signals).toHaveLength(3)
      expect(signals[1]).toBe(source.signal)
      expect(linked.controller.signal.aborted).toBe(false)

      source.abort('done')
      expect(linked.controller.signal.reason).toBe('done')

      linked.cleanup()
    })
  })

  describe('Boundary values, falsy reasons, nullish entries, and deduplication', () => {
    it('handles empty arrays and arrays with only undefined or null entries safely', () => {
      const emptyLinked = linkAbortSignals([])
      const nullishLinked = linkAbortSignals([undefined, null, undefined])

      expect(emptyLinked.controller.signal.aborted).toBe(false)
      expect(nullishLinked.controller.signal.aborted).toBe(false)

      expect(() => emptyLinked.cleanup()).not.toThrow()
      expect(() => nullishLinked.cleanup()).not.toThrow()
    })

    it('deduplicates repeated source signals and registers only a single listener per signal', () => {
      const sourceA = new AbortController()
      const sourceB = new AbortController()
      const addSpyA = vi.spyOn(sourceA.signal, 'addEventListener')
      const removeSpyA = vi.spyOn(sourceA.signal, 'removeEventListener')
      const addSpyB = vi.spyOn(sourceB.signal, 'addEventListener')
      const removeSpyB = vi.spyOn(sourceB.signal, 'removeEventListener')

      const linked = linkAbortSignals([
        sourceA.signal,
        undefined,
        sourceA.signal,
        sourceB.signal,
        null,
        sourceA.signal
      ])

      expect(addSpyA).toHaveBeenCalledTimes(1)
      expect(addSpyB).toHaveBeenCalledTimes(1)

      linked.cleanup()

      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)
    })

    it('ignores the target controller own signal without attaching a redundant self-listener', () => {
      const customController = new AbortController()
      const addSpy = vi.spyOn(customController.signal, 'addEventListener')

      const linked = linkAbortSignals([customController.signal], customController)

      expect(addSpy).not.toHaveBeenCalled()
      expect(linked.controller.signal.aborted).toBe(false)

      linked.cleanup()
    })

    it.each([
      { label: 'numeric 0', reason: 0 },
      { label: 'boolean false', reason: false },
      { label: 'empty string', reason: '' },
      { label: 'null', reason: null },
      { label: 'Unicode string', reason: 'Отмена запроса — Hủy yêu cầu 🚀' }
    ])('preserves exact abort reason for $label on runtime and pre-aborted signals', ({ reason }) => {
      const runtimeSource = new AbortController()
      const runtimeLinked = linkAbortSignals([runtimeSource.signal])
      runtimeSource.abort(reason)

      expect(runtimeLinked.controller.signal.aborted).toBe(true)
      expect(Object.is(runtimeLinked.controller.signal.reason, reason)).toBe(true)
      runtimeLinked.cleanup()

      const preAbortedSource = new AbortController()
      preAbortedSource.abort(reason)
      const preAbortedLinked = linkAbortSignals([preAbortedSource.signal])

      expect(preAbortedLinked.controller.signal.aborted).toBe(true)
      expect(Object.is(preAbortedLinked.controller.signal.reason, reason)).toBe(true)
      preAbortedLinked.cleanup()
    })
  })

  describe('Pre-aborted signals and pre-aborted custom controller', () => {
    it('immediately aborts when the first signal is already aborted and attaches no listeners to remaining signals', () => {
      const preAborted = new AbortController()
      preAborted.abort('already-aborted')
      const active = new AbortController()
      const addSpy = vi.spyOn(active.signal, 'addEventListener')

      const linked = linkAbortSignals([preAborted.signal, active.signal])

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('already-aborted')
      expect(addSpy).not.toHaveBeenCalled()

      linked.cleanup()
    })

    it('immediately aborts when a pre-aborted signal follows active signals without attaching any dangling listeners', () => {
      const activeBefore = new AbortController()
      const preAborted = new AbortController()
      const activeAfter = new AbortController()
      preAborted.abort('late-pre-aborted')

      const addSpyBefore = vi.spyOn(activeBefore.signal, 'addEventListener')
      const addSpyAfter = vi.spyOn(activeAfter.signal, 'addEventListener')

      const linked = linkAbortSignals([
        activeBefore.signal,
        preAborted.signal,
        activeAfter.signal
      ])

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('late-pre-aborted')
      expect(addSpyBefore).not.toHaveBeenCalled()
      expect(addSpyAfter).not.toHaveBeenCalled()

      linked.cleanup()
    })

    it('uses the first pre-aborted signal reason when multiple signals are pre-aborted', () => {
      const first = new AbortController()
      const second = new AbortController()
      first.abort('first-pre-aborted')
      second.abort('second-pre-aborted')

      const linked = linkAbortSignals([first.signal, second.signal])

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('first-pre-aborted')

      linked.cleanup()
    })

    it('preserves a pre-aborted custom controller reason and registers zero listeners', () => {
      const customController = new AbortController()
      customController.abort('custom-already-aborted')

      const active = new AbortController()
      const otherAborted = new AbortController()
      otherAborted.abort('other-aborted')

      const addSpyActive = vi.spyOn(active.signal, 'addEventListener')
      const addSpyOther = vi.spyOn(otherAborted.signal, 'addEventListener')

      const linked = linkAbortSignals([active.signal, otherAborted.signal], customController)

      expect(linked.controller).toBe(customController)
      expect(linked.controller.signal.reason).toBe('custom-already-aborted')
      expect(addSpyActive).not.toHaveBeenCalled()
      expect(addSpyOther).not.toHaveBeenCalled()

      linked.cleanup()
    })
  })

  describe('Lifecycle, listener cleanup spies, and memory safety', () => {
    it('registers abort listeners with once: true and detaches the exact handlers on cleanup()', () => {
      const sourceA = new AbortController()
      const sourceB = new AbortController()
      const addSpyA = vi.spyOn(sourceA.signal, 'addEventListener')
      const removeSpyA = vi.spyOn(sourceA.signal, 'removeEventListener')
      const addSpyB = vi.spyOn(sourceB.signal, 'addEventListener')
      const removeSpyB = vi.spyOn(sourceB.signal, 'removeEventListener')

      const linked = linkAbortSignals([sourceA.signal, sourceB.signal])

      expect(addSpyA).toHaveBeenCalledTimes(1)
      expect(addSpyA).toHaveBeenCalledWith('abort', expect.any(Function), { once: true })
      expect(addSpyB).toHaveBeenCalledTimes(1)
      expect(addSpyB).toHaveBeenCalledWith('abort', expect.any(Function), { once: true })

      const handlerA = addSpyA.mock.calls[0]?.[1]
      const handlerB = addSpyB.mock.calls[0]?.[1]

      linked.cleanup()

      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyA).toHaveBeenCalledWith('abort', handlerA)
      expect(removeSpyB).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledWith('abort', handlerB)

      // Subsequent cleanup() calls must be idempotent no-ops
      linked.cleanup()
      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)

      // Source aborts after cleanup must not abort the detached controller
      sourceA.abort('after-cleanup-a')
      sourceB.abort('after-cleanup-b')
      expect(linked.controller.signal.aborted).toBe(false)
    })

    it('immediately detaches sibling listeners as soon as one source signal aborts', () => {
      const sourceA = new AbortController()
      const sourceB = new AbortController()
      const removeSpyA = vi.spyOn(sourceA.signal, 'removeEventListener')
      const removeSpyB = vi.spyOn(sourceB.signal, 'removeEventListener')

      const linked = linkAbortSignals([sourceA.signal, sourceB.signal])

      sourceA.abort('abort-a')

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('abort-a')
      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)

      // Calling cleanup() in finally after abort must not call removeEventListener again
      linked.cleanup()
      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)
    })

    it('does not overwrite a manual controller.abort() reason if a source signal aborts later', () => {
      const source = new AbortController()
      const linked = linkAbortSignals([source.signal])

      linked.controller.abort('manual-stop')
      source.abort('late-source-abort')

      expect(linked.controller.signal.aborted).toBe(true)
      expect(linked.controller.signal.reason).toBe('manual-stop')

      linked.cleanup()
    })

    it('handles re-entrant abort handlers on the linked controller safely', () => {
      const sourceA = new AbortController()
      const sourceB = new AbortController()
      const linked = linkAbortSignals([sourceA.signal, sourceB.signal])
      const abortListener = vi.fn(() => {
        linked.cleanup()
        sourceB.abort('reentrant-b')
      })

      linked.controller.signal.addEventListener('abort', abortListener)
      sourceA.abort('trigger-a')

      expect(abortListener).toHaveBeenCalledTimes(1)
      expect(linked.controller.signal.reason).toBe('trigger-a')
    })

    it('keeps multiple independent links sharing a parent signal isolated', () => {
      const sharedParent = new AbortController()
      const linkedFirst = linkAbortSignals([sharedParent.signal])
      const linkedSecond = linkAbortSignals([sharedParent.signal])

      linkedFirst.cleanup()
      sharedParent.abort('parent-cancelled')

      expect(linkedFirst.controller.signal.aborted).toBe(false)
      expect(linkedSecond.controller.signal.aborted).toBe(true)
      expect(linkedSecond.controller.signal.reason).toBe('parent-cancelled')

      linkedSecond.cleanup()
    })
  })
})
