// @vitest-environment node
import './testWarnings'
import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { ClockDialEmit } from '../ClockDialEmit'
import { ClockDialList } from '../ClockDialList'
import { ClockDialValue } from '../ClockDialValue'
import type { ClockDialProps } from '../props'
import type { ClockDialEmits } from '../types'

describe('ClockDialEmit', () => {
  const createEmitManager = (
    props: ClockDialProps,
    initialValue?: number,
    withEmits = true
  ) => {
    const emitsSpy = vi.fn()
    const emits = withEmits ? (emitsSpy as unknown as ConstrEmit<ClockDialEmits>) : undefined
    const naming = new DesignName('d.clock-dial')
    const list = new ClockDialList(props, naming)
    const model = new ModelValueInclude<number>('value', emits, undefined, ref(initialValue))
    const valueItem = new ClockDialValue(props, () => model)
    const emitManager = new ClockDialEmit(props, () => list, () => valueItem, emits)

    return { emitManager, emitsSpy, list, model, valueItem }
  }

  describe('Standard event emission scenarios', () => {
    it('emits input and inputLite by default with full payload and numeric value', () => {
      const { emitManager, emitsSpy } = createEmitManager({ type: '12' }, 4)

      emitManager.emit()

      expect(emitsSpy).toHaveBeenCalledTimes(2)
      expect(emitsSpy).toHaveBeenNthCalledWith(
        1,
        'input',
        expect.objectContaining({
          clock: '12',
          value: 4,
          item: expect.objectContaining({ value: 4, name: '04' })
        }),
        4
      )
      expect(emitsSpy).toHaveBeenNthCalledWith(2, 'inputLite', 4)
    })

    it('emits change and changeLite with 24-hour section metadata', () => {
      const { emitManager, emitsSpy } = createEmitManager({ type: '24' }, 14)

      emitManager.emit('change')

      expect(emitsSpy).toHaveBeenCalledTimes(2)
      expect(emitsSpy).toHaveBeenNthCalledWith(
        1,
        'change',
        expect.objectContaining({
          clock: '24',
          value: 14,
          item: expect.objectContaining({ value: 14, section: true })
        }),
        14
      )
      expect(emitsSpy).toHaveBeenNthCalledWith(2, 'changeLite', 14)
    })

    it.each(['12', '24', 'minute', 'second', undefined] as const)(
      'forwards clock type %s into emitted event payload',
      (type) => {
        const { emitManager, emitsSpy } = createEmitManager({ type }, 5)

        emitManager.emit('input')

        expect(emitsSpy).toHaveBeenCalledWith(
          'input',
          expect.objectContaining({
            clock: type,
            value: 5,
            item: expect.objectContaining({ value: 5 })
          }),
          5
        )
      }
    )

    it('exposes accurate TypeScript return type for emit', () => {
      const { emitManager } = createEmitManager({ type: '12' }, 5)

      expectTypeOf(emitManager.emit('input')).toEqualTypeOf<void>()
    })
  })

  describe('Boundary values, nullish fallbacks, and omitted emits guard', () => {
    it('handles 0 value and out-of-range mark item safely', () => {
      const minuteZero = createEmitManager({ type: 'minute' }, 0)
      minuteZero.emitManager.emit('input')
      expect(minuteZero.emitsSpy).toHaveBeenCalledWith(
        'input',
        expect.objectContaining({
          clock: 'minute',
          value: 0,
          item: expect.objectContaining({ value: 0, name: '00' })
        }),
        0
      )

      const outOfRange = createEmitManager({ type: '12' }, 99)
      outOfRange.emitManager.emit('change')
      expect(outOfRange.emitsSpy).toHaveBeenCalledWith(
        'change',
        {
          clock: '12',
          value: 99,
          item: undefined
        },
        99
      )
    })

    it('resolves undefined model value to 0 with undefined item in 12h mode', () => {
      const { emitManager, emitsSpy } = createEmitManager({ type: '12' }, undefined)

      emitManager.emit('input')

      expect(emitsSpy).toHaveBeenCalledWith(
        'input',
        {
          clock: '12',
          value: 0,
          item: undefined
        },
        0
      )
      expect(emitsSpy).toHaveBeenCalledWith('inputLite', 0)
    })

    it('returns early without evaluating lazy list/value factories when emits callback is omitted', () => {
      const listFactory = vi.fn()
      const valueFactory = vi.fn()
      const emitManager = new ClockDialEmit(
        { type: '12' },
        listFactory,
        valueFactory,
        undefined
      )

      expect(() => emitManager.emit('input')).not.toThrow()
      expect(() => emitManager.emit('change')).not.toThrow()
      expect(listFactory).not.toHaveBeenCalled()
      expect(valueFactory).not.toHaveBeenCalled()
    })
  })

  describe('Reactivity, instance isolation, and SSR compatibility', () => {
    it('reflects reactive prop and model changes without mutating frozen props or leaking across instances', () => {
      const propsFirst = reactive<ClockDialProps>({ type: '12' })
      const first = createEmitManager(propsFirst, 3)
      const second = createEmitManager(Object.freeze({ type: 'second' }), 45)

      propsFirst.type = '24'
      first.model.set(18)

      first.emitManager.emit('input')
      second.emitManager.emit('change')

      expect(first.emitsSpy).toHaveBeenCalledWith(
        'input',
        expect.objectContaining({
          clock: '24',
          value: 18,
          item: expect.objectContaining({ value: 18, section: true })
        }),
        18
      )
      expect(second.emitsSpy).toHaveBeenCalledWith(
        'change',
        expect.objectContaining({
          clock: 'second',
          value: 45,
          item: expect.objectContaining({ value: 45, section: false })
        }),
        45
      )
    })

    it('operates cleanly in Node SSR environment inside effectScope', () => {
      expect(typeof window).toBe('undefined')
      expect(typeof document).toBe('undefined')

      const scope = effectScope()
      let emittedSpy!: ReturnType<typeof vi.fn>

      scope.run(() => {
        const { emitManager, emitsSpy, model } = createEmitManager({ type: '24' }, 20)
        emittedSpy = emitsSpy
        emitManager.emit('change')
        model.destroy()
      })

      expect(emittedSpy).toHaveBeenCalledWith('changeLite', 20)
      scope.stop()
    })
  })
})
