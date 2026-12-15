// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h, nextTick, readonly, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import type { EventClickInclude } from '../EventClickInclude'
import { ModelValueInclude } from '../ModelValueInclude'

describe('ModelValueInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize from inputValue including falsy 0, false, empty string, and computed refs', () => {
      const scope = effectScope()

      scope.run(() => {
        const stringModel = new ModelValueInclude<string>('index-key', undefined, undefined, ref('init-val'))
        expect(stringModel.get()).toBe('init-val')
        expectTypeOf(stringModel.get()).toEqualTypeOf<string | undefined>()
        expectTypeOf(stringModel.isMultiple()).toEqualTypeOf<boolean>()
        expectTypeOf(stringModel.isReadonly()).toEqualTypeOf<boolean>()

        const zeroModel = new ModelValueInclude<number>('count', undefined, undefined, ref(0))
        expect(zeroModel.get()).toBe(0)

        const falseModel = new ModelValueInclude<boolean>('active', undefined, undefined, ref(false))
        expect(falseModel.get()).toBe(false)

        const emptyModel = new ModelValueInclude<string>('empty', undefined, undefined, ref(''))
        expect(emptyModel.get()).toBe('')

        const source = ref('computed-init')
        const computedModel = new ModelValueInclude<string>('computed', undefined, undefined, computed(() => source.value))
        expect(computedModel.get()).toBe('computed-init')

        const readonlyModel = new ModelValueInclude<string>('ro', undefined, undefined, readonly(source))
        expect(readonlyModel.get()).toBe('computed-init')
      })

      scope.stop()
    })

    it('should sync inputValue changes to internal value and emit both model events', async () => {
      const scope = effectScope()
      const emits = vi.fn()
      const inputValue = ref('first')
      let modelValue!: ModelValueInclude<string>

      scope.run(() => {
        modelValue = new ModelValueInclude<string>('selected-item', emits, undefined, inputValue)
      })

      expect(modelValue.get()).toBe('first')
      expect(emits).not.toHaveBeenCalled()

      inputValue.value = 'second'
      await nextTick()

      expect(modelValue.get()).toBe('second')
      expect(emits).toHaveBeenCalledWith('update:selectedItem', 'second')
      expect(emits).toHaveBeenCalledWith('update:modelSelectedItem', 'second')

      scope.stop()
    })

    it('should update value via set() and onUpdate() and emit updates', async () => {
      const emits = vi.fn()
      const modelValue = new ModelValueInclude<string | undefined>('value', emits)

      modelValue.onUpdate('direct-update')
      expect(modelValue.get()).toBe('direct-update')
      await nextTick()
      expect(emits).toHaveBeenCalledWith('update:value', 'direct-update')
      expect(emits).toHaveBeenCalledWith('update:modelValue', 'direct-update')

      emits.mockClear()
      modelValue.set('manual-set')
      expect(modelValue.get()).toBe('manual-set')
      await nextTick()
      expect(emits).toHaveBeenCalledWith('update:value', 'manual-set')

      modelValue.set(undefined)
      expect(modelValue.get()).toBeUndefined()

      modelValue.destroy()
    })
  })

  describe('Click handling, readonly guards, and multiple mode immutability', () => {
    it('should update value on onClick including falsy values and delegate to EventClickInclude', () => {
      const eventMock = { onClick: vi.fn() } as unknown as EventClickInclude
      const emits = vi.fn()
      const modelValue = new ModelValueInclude<string | number | boolean>(
        'index-key',
        emits,
        eventMock,
        ref('old-val'),
        ref(false),
        ref(false)
      )

      const event = {} as MouseEvent
      const options = { type: 'item', value: 'new-val', detail: undefined }

      modelValue.onClick(event, options)
      expect(modelValue.get()).toBe('new-val')
      expect(eventMock.onClick).toHaveBeenCalledWith(event, options)

      modelValue.onClick(event, { type: 'item', value: 0, detail: undefined })
      expect(modelValue.get()).toBe(0)

      modelValue.onClick(event, { type: 'item', value: false, detail: undefined })
      expect(modelValue.get()).toBe(false)

      modelValue.destroy()
    })

    it('should ignore value update when options is omitted while still delegating click', () => {
      const eventMock = { onClick: vi.fn() } as unknown as EventClickInclude
      const modelValue = new ModelValueInclude<string>('index-key', undefined, eventMock, ref('keep'))
      const event = {} as MouseEvent

      modelValue.onClick(event)
      expect(modelValue.get()).toBe('keep')
      expect(eventMock.onClick).toHaveBeenCalledWith(event, undefined)

      modelValue.destroy()
    })

    it('should respect readonly as primitive boolean, Ref, and getter function while still delegating click', () => {
      const eventMock = { onClick: vi.fn() } as unknown as EventClickInclude
      const mouseEvent = {} as MouseEvent

      const modelBool = new ModelValueInclude<string>('k1', undefined, eventMock, ref('old-val'), true)
      expect(modelBool.isReadonly()).toBe(true)
      modelBool.onClick(mouseEvent, { type: 'item', value: 'new-val', detail: undefined })
      expect(modelBool.get()).toBe('old-val')
      expect(eventMock.onClick).toHaveBeenCalledTimes(1)
      modelBool.destroy()

      const readonlyRef = ref(true)
      const modelRef = new ModelValueInclude<string>('k2', undefined, undefined, ref('old-val'), readonlyRef)
      expect(modelRef.isReadonly()).toBe(true)
      modelRef.onClick(mouseEvent, { type: 'item', value: 'new-val', detail: undefined })
      expect(modelRef.get()).toBe('old-val')
      readonlyRef.value = false
      expect(modelRef.isReadonly()).toBe(false)
      modelRef.onClick(mouseEvent, { type: 'item', value: 'new-val', detail: undefined })
      expect(modelRef.get()).toBe('new-val')
      modelRef.destroy()

      let isReadonlyState = true
      const modelFn = new ModelValueInclude<string>('k3', undefined, undefined, ref('old-val'), () => isReadonlyState)
      expect(modelFn.isReadonly()).toBe(true)
      modelFn.onClick(mouseEvent, { type: 'item', value: 'new-val', detail: undefined })
      expect(modelFn.get()).toBe('old-val')
      isReadonlyState = false
      expect(modelFn.isReadonly()).toBe(false)
      modelFn.onClick(mouseEvent, { type: 'item', value: 'new-val', detail: undefined })
      expect(modelFn.get()).toBe('new-val')
      modelFn.destroy()
    })

    it('should toggle values in multiple mode (primitive, Ref, getter) without mutating initial array', () => {
      const initialArray = ['first']
      const snapshot = [...initialArray]

      const modelFromFn = new ModelValueInclude<string[]>(
        'm1',
        undefined,
        undefined,
        ref(initialArray),
        false,
        () => true
      )
      expect(modelFromFn.isMultiple()).toBe(true)
      modelFromFn.onClick({} as MouseEvent, { type: 'item', value: 'second', detail: undefined })
      expect(modelFromFn.get()).toEqual(['first', 'second'])
      expect(initialArray).toEqual(snapshot)

      modelFromFn.onClick({} as MouseEvent, { type: 'item', value: 'first', detail: undefined })
      expect(modelFromFn.get()).toEqual(['second'])
      modelFromFn.destroy()

      const multipleRef = ref(false)
      const modelFromRef = new ModelValueInclude<string | string[]>(
        'm2',
        undefined,
        undefined,
        ref('first'),
        false,
        multipleRef
      )
      expect(modelFromRef.isMultiple()).toBe(false)
      multipleRef.value = true
      expect(modelFromRef.isMultiple()).toBe(true)
      modelFromRef.onClick({} as MouseEvent, { type: 'item', value: 'second', detail: undefined })
      expect(modelFromRef.get()).toEqual(['first', 'second'])
      modelFromRef.destroy()

      const modelFromBool = new ModelValueInclude<string[]>(
        'm3',
        undefined,
        undefined,
        ref(['first']),
        false,
        true
      )
      expect(modelFromBool.isMultiple()).toBe(true)
      modelFromBool.onClick({} as MouseEvent, { type: 'item', value: 'second', detail: undefined })
      expect(modelFromBool.get()).toEqual(['first', 'second'])
      modelFromBool.destroy()
    })
  })

  describe('Lifecycle cleanup, instance isolation, and SSR isomorphism', () => {
    it('should cancel pending input and output updates when destroyed before the next tick', async () => {
      const input = ref(0)
      const emits = vi.fn()
      const model = new ModelValueInclude<number>('value', emits, undefined, input)

      model.set(10)
      input.value = 20
      model.destroy()
      await nextTick()

      expect(model.get()).toBe(10)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should stop reacting to inputValue and stop emitting after effectScope disposal', async () => {
      const scope = effectScope()
      const emits = vi.fn()
      const inputValue = ref('initial')
      let modelValue!: ModelValueInclude<string | undefined>

      scope.run(() => {
        modelValue = new ModelValueInclude<string | undefined>('index-key', emits, undefined, inputValue)
      })

      scope.stop()

      inputValue.value = 'after-stop'
      await nextTick()
      expect(modelValue.get()).toBe('initial')
      expect(emits).not.toHaveBeenCalled()

      modelValue.set('manual-after-stop')
      await nextTick()
      expect(emits).not.toHaveBeenCalled()
    })

    it('should stop both inputValue and ModelInclude watchers when destroy() is called manually', async () => {
      const emits = vi.fn()
      const inputValue = ref('initial')
      const modelValue = new ModelValueInclude<string>('value', emits, undefined, inputValue)

      inputValue.value = 'synced'
      await nextTick()
      expect(modelValue.get()).toBe('synced')
      expect(emits).toHaveBeenCalledTimes(2)

      emits.mockClear()
      modelValue.destroy()
      expect(() => modelValue.destroy()).not.toThrow()

      inputValue.value = 'ignored-input'
      await nextTick()
      expect(modelValue.get()).toBe('synced')
      expect(emits).not.toHaveBeenCalled()

      modelValue.set('manual-change')
      await nextTick()
      expect(emits).not.toHaveBeenCalled()
    })

    it('should isolate state across independent instances', () => {
      const firstModel = new ModelValueInclude<string>('first', undefined, undefined, ref('a'))
      const secondModel = new ModelValueInclude<string>('second', undefined, undefined, ref('b'))

      firstModel.set('a-updated')
      expect(firstModel.get()).toBe('a-updated')
      expect(secondModel.get()).toBe('b')

      firstModel.destroy()
      secondModel.destroy()
    })

    it('should render deterministic SSR markup with synchronous initial value and zero premature emits', async () => {
      const emits = vi.fn()
      const SsrModelValueComponent = defineComponent({
        setup() {
          const input = ref('ssr-selected')
          const modelValue = new ModelValueInclude<string>('selected', emits, undefined, input)

          return () => h('div', { 'data-value': modelValue.get() }, modelValue.get())
        }
      })

      const html = await renderToString(createSSRApp(SsrModelValueComponent))
      expect(html).toBe('<div data-value="ssr-selected">ssr-selected</div>')
      expect(emits).not.toHaveBeenCalled()
    })
  })
})
