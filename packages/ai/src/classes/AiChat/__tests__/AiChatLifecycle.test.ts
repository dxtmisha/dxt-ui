import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiChatLifecycle, type AiChatTurnSlot } from '../AiChatLifecycle'
import type { AiLinkedAbortController } from '../../../functions/linkAbortSignals'
import type { AiChatConcurrency, AiChatStatus } from '../../../types/aiTypes'

describe('AiChatLifecycle', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, status, concurrency, and types)', () => {
    it('initializes with default idle status, reject concurrency, and inactive generation state', () => {
      const lifecycle = new AiChatLifecycle()

      expect(lifecycle.getStatus()).toBe('idle')
      expect(lifecycle.getConcurrency()).toBe('reject')
      expect(lifecycle.isGenerating()).toBe(false)

      expectTypeOf(lifecycle.isGenerating()).toEqualTypeOf<boolean>()
      expectTypeOf(lifecycle.getStatus()).toEqualTypeOf<AiChatStatus>()
      expectTypeOf(lifecycle.getConcurrency()).toEqualTypeOf<AiChatConcurrency>()
      expectTypeOf(lifecycle.setStatus('loading')).toEqualTypeOf<AiChatLifecycle>()
      expectTypeOf(lifecycle.setConcurrency('queue')).toEqualTypeOf<AiChatLifecycle>()
      expectTypeOf(lifecycle.abort()).toEqualTypeOf<AiChatLifecycle>()
      expectTypeOf(lifecycle.acquireSlot()).toEqualTypeOf<Promise<AiChatTurnSlot>>()
      expectTypeOf(lifecycle.createAbortContext()).toEqualTypeOf<AiLinkedAbortController>()
    })

    it.each<AiChatConcurrency>([
      'reject',
      'abort-previous',
      'queue',
      'allow'
    ])('initializes constructor with explicit concurrency policy "%s"', (policy) => {
      const lifecycle = new AiChatLifecycle(policy)

      expect(lifecycle.getConcurrency()).toBe(policy)
      expect(lifecycle.getStatus()).toBe('idle')
    })

    it('updates status across all AiChatStatus variants, supports chaining, and notifies onStatusChange only on change', () => {
      const lifecycle = new AiChatLifecycle()
      const onStatusChange = vi.fn()

      // Same initial status must not trigger callback
      expect(lifecycle.setStatus('idle', onStatusChange)).toBe(lifecycle)
      expect(onStatusChange).not.toHaveBeenCalled()

      const transitions: AiChatStatus[] = ['loading', 'streaming', 'error', 'idle']
      for (const nextStatus of transitions) {
        expect(lifecycle.setStatus(nextStatus, onStatusChange)).toBe(lifecycle)
        expect(lifecycle.getStatus()).toBe(nextStatus)
        // Repeating the same status must not re-invoke listener
        lifecycle.setStatus(nextStatus, onStatusChange)
      }

      expect(onStatusChange).toHaveBeenCalledTimes(transitions.length)
      expect(onStatusChange.mock.calls.map(call => call[0])).toEqual(transitions)

      // Works safely without onStatusChange callback
      expect(lifecycle.setStatus('loading')).toBe(lifecycle)
      expect(lifecycle.getStatus()).toBe('loading')
    })

    it('updates concurrency policy across all AiChatConcurrency variants with fluent chaining', () => {
      const lifecycle = new AiChatLifecycle()
      const policies: AiChatConcurrency[] = ['allow', 'queue', 'abort-previous', 'reject']

      for (const policy of policies) {
        expect(lifecycle.setConcurrency(policy)).toBe(lifecycle)
        expect(lifecycle.getConcurrency()).toBe(policy)
      }
    })
  })

  describe('Concurrency policy: "reject" (same-tick race safety & idempotent release)', () => {
    it('allows only the first call during same-tick Promise.all([acquireSlot(), acquireSlot()])', async () => {
      const lifecycle = new AiChatLifecycle('reject')

      const [firstSlot, secondSlot] = await Promise.all([
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot()
      ])

      expect(firstSlot.allowed).toBe(true)
      expect(firstSlot.signal).toBeUndefined()
      expect(secondSlot.allowed).toBe(false)
      expect(secondSlot.signal).toBeUndefined()

      // Calling release() on a rejected slot must not release the active slot
      secondSlot.release()

      const thirdSlot = await lifecycle.acquireSlot()
      expect(thirdSlot.allowed).toBe(false)

      // Releasing the first slot permits the next turn
      firstSlot.release()

      const fourthSlot = await lifecycle.acquireSlot()
      expect(fourthSlot.allowed).toBe(true)
      fourthSlot.release()
    })

    it('rejects all overlapping calls in a same-tick burst except the first', async () => {
      const lifecycle = new AiChatLifecycle('reject')

      const slots = await Promise.all([
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot()
      ])

      expect(slots.map(slot => slot.allowed)).toEqual([true, false, false, false])
      slots[0]?.release()
    })

    it('keeps release() idempotent and prevents double-release from freeing a newer slot', async () => {
      const lifecycle = new AiChatLifecycle('reject')

      const firstSlot = await lifecycle.acquireSlot()
      expect(firstSlot.allowed).toBe(true)

      firstSlot.release()
      firstSlot.release()

      const secondSlot = await lifecycle.acquireSlot()
      expect(secondSlot.allowed).toBe(true)

      // Calling stale release() on firstSlot must NOT decrement activeSlots for secondSlot
      firstSlot.release()

      const overlappingSlot = await lifecycle.acquireSlot()
      expect(overlappingSlot.allowed).toBe(false)

      secondSlot.release()

      const nextSlot = await lifecycle.acquireSlot()
      expect(nextSlot.allowed).toBe(true)
      nextSlot.release()
    })

    it('rejects new slots while an active AbortContext is registered even without an acquired slot', async () => {
      const lifecycle = new AiChatLifecycle('reject')
      const context = lifecycle.createAbortContext()

      expect(lifecycle.isGenerating()).toBe(true)

      const blockedSlot = await lifecycle.acquireSlot()
      expect(blockedSlot.allowed).toBe(false)

      context.cleanup()
      expect(lifecycle.isGenerating()).toBe(false)

      const permittedSlot = await lifecycle.acquireSlot()
      expect(permittedSlot.allowed).toBe(true)
      permittedSlot.release()
    })
  })

  describe('Concurrency policy: "abort-previous" (same-tick preemption & slot signal)', () => {
    it('aborts the first slot signal during same-tick Promise.all([acquireSlot(), acquireSlot()])', async () => {
      const lifecycle = new AiChatLifecycle('abort-previous')

      const [firstSlot, secondSlot] = await Promise.all([
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot()
      ])

      expect(firstSlot.allowed).toBe(true)
      expect(secondSlot.allowed).toBe(true)
      expect(firstSlot.signal).toBeInstanceOf(AbortSignal)
      expect(secondSlot.signal).toBeInstanceOf(AbortSignal)
      expect(firstSlot.signal).not.toBe(secondSlot.signal)

      expect(firstSlot.signal?.aborted).toBe(true)
      expect(firstSlot.signal?.reason).toBeInstanceOf(Error)
      expect((firstSlot.signal?.reason as Error).message).toBe('Superseded by a newer chat request.')

      expect(secondSlot.signal?.aborted).toBe(false)

      // Passing the superseded slot.signal into createAbortContext immediately yields an aborted controller
      const supersededContext = lifecycle.createAbortContext([firstSlot.signal])
      expect(supersededContext.controller.signal.aborted).toBe(true)
      expect(supersededContext.controller.signal.reason).toBe(firstSlot.signal?.reason)

      supersededContext.cleanup()
      firstSlot.release()
      secondSlot.release()
    })

    it('supersedes all prior pending slots in a 3-way same-tick burst, keeping only the latest active', async () => {
      const lifecycle = new AiChatLifecycle('abort-previous')

      const [firstSlot, secondSlot, thirdSlot] = await Promise.all([
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot()
      ])

      expect(firstSlot.signal?.aborted).toBe(true)
      expect(secondSlot.signal?.aborted).toBe(true)
      expect(thirdSlot.signal?.aborted).toBe(false)

      firstSlot.release()
      secondSlot.release()
      thirdSlot.release()
    })

    it('aborts both active request controllers and pending slot controllers when a newer turn acquires a slot', async () => {
      const lifecycle = new AiChatLifecycle('abort-previous')

      const firstSlot = await lifecycle.acquireSlot()
      const firstContext = lifecycle.createAbortContext([firstSlot.signal])

      expect(lifecycle.isGenerating()).toBe(true)
      expect(firstContext.controller.signal.aborted).toBe(false)
      expect(firstSlot.signal?.aborted).toBe(false)

      const secondSlot = await lifecycle.acquireSlot()

      expect(firstContext.controller.signal.aborted).toBe(true)
      expect((firstContext.controller.signal.reason as Error).message).toBe(
        'Superseded by a newer chat request.'
      )
      expect(firstSlot.signal?.aborted).toBe(true)
      expect(secondSlot.signal?.aborted).toBe(false)

      firstContext.cleanup()
      firstSlot.release()
      secondSlot.release()
    })

    it('unregisters slot controller on idempotent release() so subsequent abort() does not abort it', async () => {
      const lifecycle = new AiChatLifecycle('abort-previous')

      const slot = await lifecycle.acquireSlot()
      expect(slot.signal?.aborted).toBe(false)

      slot.release()
      slot.release()

      lifecycle.abort('manual-cancel')

      expect(slot.signal?.aborted).toBe(false)
    })
  })

  describe('Concurrency policy: "queue" (FIFO sequential ordering & idempotent release)', () => {
    it('executes overlapping turns strictly in FIFO order until each prior slot is released', async () => {
      const lifecycle = new AiChatLifecycle('queue')
      const events: string[] = []
      let secondResolved = false
      let thirdResolved = false

      const firstSlotPromise = lifecycle.acquireSlot().then((slot) => {
        events.push('acquired-1')
        return slot
      })
      const secondSlotPromise = lifecycle.acquireSlot().then((slot) => {
        secondResolved = true
        events.push('acquired-2')
        return slot
      })
      const thirdSlotPromise = lifecycle.acquireSlot().then((slot) => {
        thirdResolved = true
        events.push('acquired-3')
        return slot
      })

      const firstSlot = await firstSlotPromise
      expect(firstSlot.allowed).toBe(true)
      expect(firstSlot.signal).toBeInstanceOf(AbortSignal)
      expect(firstSlot.signal?.aborted).toBe(false)

      // Flush microtasks — second and third must still be waiting
      await Promise.resolve()
      expect(secondResolved).toBe(false)
      expect(thirdResolved).toBe(false)

      // Release first slot multiple times (idempotent) — only second should unblock
      events.push('release-1')
      firstSlot.release()
      firstSlot.release()

      const secondSlot = await secondSlotPromise
      expect(secondSlot.allowed).toBe(true)
      await Promise.resolve()
      expect(thirdResolved).toBe(false)

      events.push('release-2')
      secondSlot.release()

      const thirdSlot = await thirdSlotPromise
      expect(thirdSlot.allowed).toBe(true)
      events.push('release-3')
      thirdSlot.release()

      expect(events).toEqual([
        'acquired-1',
        'release-1',
        'acquired-2',
        'release-2',
        'acquired-3',
        'release-3'
      ])
    })

    it('immediately grants new queued turns after the previous queue drains completely', async () => {
      const lifecycle = new AiChatLifecycle('queue')

      const firstSlot = await lifecycle.acquireSlot()
      firstSlot.release()

      const secondSlot = await lifecycle.acquireSlot()
      expect(secondSlot.allowed).toBe(true)
      secondSlot.release()
    })

    it('cancels both active and queued turns via slot.signal when abort() is called', async () => {
      const lifecycle = new AiChatLifecycle('queue')

      const firstSlot = await lifecycle.acquireSlot()
      const queuedSlotPromise = lifecycle.acquireSlot()

      const abortReason = new Error('Cancel queued turns')
      lifecycle.abort(abortReason)

      expect(firstSlot.signal?.aborted).toBe(true)
      expect(firstSlot.signal?.reason).toBe(abortReason)

      firstSlot.release()
      const queuedSlot = await queuedSlotPromise
      expect(queuedSlot.allowed).toBe(true)
      expect(queuedSlot.signal?.aborted).toBe(true)
      expect(queuedSlot.signal?.reason).toBe(abortReason)

      // Idempotent release cleans up slot controller so a subsequent turn is unaffected
      queuedSlot.release()
      queuedSlot.release()

      const nextSlot = await lifecycle.acquireSlot()
      expect(nextSlot.signal?.aborted).toBe(false)
      nextSlot.release()
    })
  })

  describe('Concurrency policy: "allow" (unrestricted parallel execution)', () => {
    it('allows arbitrary concurrent slots even while generation is active', async () => {
      const lifecycle = new AiChatLifecycle('allow')
      const activeContext = lifecycle.createAbortContext()

      const [firstSlot, secondSlot, thirdSlot] = await Promise.all([
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot(),
        lifecycle.acquireSlot()
      ])

      expect(firstSlot.allowed).toBe(true)
      expect(secondSlot.allowed).toBe(true)
      expect(thirdSlot.allowed).toBe(true)
      expect(firstSlot.signal).toBeUndefined()
      expect(secondSlot.signal).toBeUndefined()
      expect(thirdSlot.signal).toBeUndefined()

      expect(() => {
        firstSlot.release()
        firstSlot.release()
        secondSlot.release()
        thirdSlot.release()
      }).not.toThrow()

      activeContext.cleanup()
    })
  })

  describe('Abort orchestration & createAbortContext() listener cleanup', () => {
    it('tracks active controllers, detaches source listeners on cleanup(), and keeps cleanup() idempotent', () => {
      const lifecycle = new AiChatLifecycle()
      const sourceA = new AbortController()
      const sourceB = new AbortController()
      const addSpyA = vi.spyOn(sourceA.signal, 'addEventListener')
      const removeSpyA = vi.spyOn(sourceA.signal, 'removeEventListener')
      const addSpyB = vi.spyOn(sourceB.signal, 'addEventListener')
      const removeSpyB = vi.spyOn(sourceB.signal, 'removeEventListener')

      const readonlySignals = [sourceA.signal, null, undefined, sourceB.signal] as const
      const context = lifecycle.createAbortContext(readonlySignals)

      expect(lifecycle.isGenerating()).toBe(true)
      expect(addSpyA).toHaveBeenCalledTimes(1)
      expect(addSpyB).toHaveBeenCalledTimes(1)

      const secondContext = lifecycle.createAbortContext()
      expect(lifecycle.isGenerating()).toBe(true)

      // Cleaning up the first context must detach its listeners and preserve the second active context
      context.cleanup()
      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)
      expect(lifecycle.isGenerating()).toBe(true)

      // Repeated cleanup() calls must be idempotent no-ops
      context.cleanup()
      expect(removeSpyA).toHaveBeenCalledTimes(1)
      expect(removeSpyB).toHaveBeenCalledTimes(1)

      // Source aborts after cleanup must not abort the detached controller
      sourceA.abort('post-cleanup')
      expect(context.controller.signal.aborted).toBe(false)

      secondContext.cleanup()
      expect(lifecycle.isGenerating()).toBe(false)
    })

    it('aborts both active controllers and pending slot controllers with exact reason, including falsy and Unicode values', async () => {
      const reasons: Array<{ label: string, reason: unknown }> = [
        { label: 'numeric 0', reason: 0 },
        { label: 'boolean false', reason: false },
        { label: 'empty string', reason: '' },
        { label: 'null', reason: null },
        { label: 'Unicode string', reason: 'Отмена генерации — Hủy yêu cầu 🚀' }
      ]

      for (const { reason } of reasons) {
        const lifecycle = new AiChatLifecycle('abort-previous')
        const pendingSlot = await lifecycle.acquireSlot()
        const activeContext = lifecycle.createAbortContext()

        expect(lifecycle.abort(reason)).toBe(lifecycle)

        expect(activeContext.controller.signal.aborted).toBe(true)
        expect(Object.is(activeContext.controller.signal.reason, reason)).toBe(true)
        expect(pendingSlot.signal?.aborted).toBe(true)
        expect(Object.is(pendingSlot.signal?.reason, reason)).toBe(true)

        activeContext.cleanup()
        pendingSlot.release()
      }
    })

    it('handles abort() safely when idle, defaults to AbortError without reason, and skips already-aborted controllers', async () => {
      const lifecycle = new AiChatLifecycle('abort-previous')

      // Fast no-op when no controllers or pending slots exist
      expect(lifecycle.abort('nothing-active')).toBe(lifecycle)

      // Default abort() without explicit reason uses DOMException AbortError
      const defaultSlot = await lifecycle.acquireSlot()
      const defaultContext = lifecycle.createAbortContext()
      expect(lifecycle.abort()).toBe(lifecycle)
      expect(defaultContext.controller.signal.aborted).toBe(true)
      expect(defaultContext.controller.signal.reason).toBeInstanceOf(DOMException)
      expect(defaultSlot.signal?.aborted).toBe(true)
      expect(defaultSlot.signal?.reason).toBeInstanceOf(DOMException)
      defaultContext.cleanup()
      defaultSlot.release()

      const slot = await lifecycle.acquireSlot()
      const context = lifecycle.createAbortContext()

      context.controller.abort('first-manual-reason')
      lifecycle.abort('second-abort-reason')

      expect(context.controller.signal.reason).toBe('first-manual-reason')
      expect(slot.signal?.aborted).toBe(true)
      expect(slot.signal?.reason).toBe('second-abort-reason')

      context.cleanup()
      slot.release()
    })

    it('iterates snapshots in abort() so controllers and slots registered re-entrantly are not aborted', async () => {
      // Snapshot protection for activeControllers
      const activeLifecycle = new AiChatLifecycle('allow')
      const initialContext = activeLifecycle.createAbortContext()
      let reentrantContext: AiLinkedAbortController | undefined

      initialContext.controller.signal.addEventListener('abort', () => {
        reentrantContext = activeLifecycle.createAbortContext()
      })

      activeLifecycle.abort('snapshot-active')

      expect(initialContext.controller.signal.aborted).toBe(true)
      expect(reentrantContext?.controller.signal.aborted).toBe(false)

      initialContext.cleanup()
      reentrantContext?.cleanup()

      // Snapshot protection for pendingSlotControllers
      const slotLifecycle = new AiChatLifecycle('abort-previous')
      const initialSlot = await slotLifecycle.acquireSlot()
      let reentrantSlot: AiChatTurnSlot | undefined

      initialSlot.signal?.addEventListener('abort', () => {
        void slotLifecycle.acquireSlot().then((slot) => {
          reentrantSlot = slot
        })
      })

      slotLifecycle.abort('snapshot-slot')
      await Promise.resolve()

      expect(initialSlot.signal?.aborted).toBe(true)
      expect(reentrantSlot?.signal?.aborted).toBe(false)

      initialSlot.release()
      reentrantSlot?.release()
    })
  })

  describe('Instance isolation and dynamic policy switching', () => {
    it('isolates state, slots, abort controllers, and queues across independent instances', async () => {
      const lifecycleA = new AiChatLifecycle('reject')
      const lifecycleB = new AiChatLifecycle('reject')

      const slotA = await lifecycleA.acquireSlot()
      const contextA = lifecycleA.createAbortContext()
      lifecycleA.setStatus('streaming')

      expect(lifecycleA.getStatus()).toBe('streaming')
      expect(lifecycleA.isGenerating()).toBe(true)

      expect(lifecycleB.getStatus()).toBe('idle')
      expect(lifecycleB.isGenerating()).toBe(false)

      const slotB = await lifecycleB.acquireSlot()
      expect(slotB.allowed).toBe(true)

      const contextB = lifecycleB.createAbortContext()
      lifecycleA.abort('abort-only-a')

      expect(contextA.controller.signal.aborted).toBe(true)
      expect(contextB.controller.signal.aborted).toBe(false)

      contextA.cleanup()
      contextB.cleanup()
      slotA.release()
      slotB.release()
    })

    it('handles switching concurrency policy dynamically without breaking active slot cleanup', async () => {
      const lifecycle = new AiChatLifecycle('reject')

      const rejectSlot = await lifecycle.acquireSlot()
      expect(rejectSlot.allowed).toBe(true)

      // Switching to allow permits a parallel slot immediately
      lifecycle.setConcurrency('allow')
      const allowSlot = await lifecycle.acquireSlot()
      expect(allowSlot.allowed).toBe(true)

      // Releasing the original reject slot restores activeSlots to 0 cleanly
      rejectSlot.release()
      allowSlot.release()

      lifecycle.setConcurrency('reject')
      const nextRejectSlot = await lifecycle.acquireSlot()
      expect(nextRejectSlot.allowed).toBe(true)
      nextRejectSlot.release()
    })
  })
})
