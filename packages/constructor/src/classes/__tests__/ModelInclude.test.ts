// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h, nextTick, readonly, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { ConstrBind } from '@dxtmisha/functional'

import { ModelInclude } from '../ModelInclude'

describe('ModelInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should sync changes from syncValue to emits without firing immediately on construction', async () => {
      const emits = vi.fn()
      const syncValue = ref('initial')
      const scope = effectScope()

      scope.run(() => {
        new ModelInclude('user-name', emits, syncValue)
      })

      expect(emits).not.toHaveBeenCalled()

      syncValue.value = 'updated'
      await nextTick()

      expect(emits).toHaveBeenCalledTimes(2)
      expect(emits).toHaveBeenNthCalledWith(1, 'update:userName', 'updated')
      expect(emits).toHaveBeenNthCalledWith(2, 'update:modelUserName', 'updated')

      scope.stop()
    })

    it('should generate v-model binds with stable update handler reference and preserve types', () => {
      const syncValue = ref('some-value')
      const model = new ModelInclude('user-name', undefined, syncValue)

      const firstBinds = model.getBinds()
      const secondBinds = model.getBinds()

      expect(firstBinds).toEqual({
        'modelUserName': 'some-value',
        'onUpdate:userName': model.update,
        'onUpdate:modelUserName': model.update
      })
      expect(firstBinds['onUpdate:userName']).toBe(secondBinds['onUpdate:userName'])
      expect(model.isValue()).toBe(true)

      expectTypeOf(model.isValue()).toEqualTypeOf<boolean>()
      expectTypeOf(firstBinds).toEqualTypeOf<ConstrBind>()

      model.destroy()
    })

    it('should update syncValue via bound update callback and emit updates', async () => {
      const emits = vi.fn()
      const syncValue = ref('old')
      const model = new ModelInclude('open-state', emits, syncValue)

      const { update } = model
      update('new')
      expect(syncValue.value).toBe('new')

      await nextTick()
      expect(emits).toHaveBeenCalledWith('update:openState', 'new')
      expect(emits).toHaveBeenCalledWith('update:modelOpenState', 'new')

      model.destroy()
    })

    it('should emit normalized event names directly via emit()', () => {
      const emits = vi.fn()
      const model = new ModelInclude<number>('rows', emits)

      model.emit(25)

      expect(emits).toHaveBeenCalledTimes(2)
      expect(emits).toHaveBeenNthCalledWith(1, 'update:rows', 25)
      expect(emits).toHaveBeenNthCalledWith(2, 'update:modelRows', 25)
    })
  })

  describe('Boundary values, falsy traps, and readonly or computed refs', () => {
    it('should preserve falsy values (0, false, empty string, undefined) across getBinds, update, and emit', async () => {
      const emitsNumber = vi.fn()
      const numberRef = ref(1)
      const numberModel = new ModelInclude<number>('count', emitsNumber, numberRef)

      numberModel.update(0)
      expect(numberModel.getBinds().modelCount).toBe(0)
      await nextTick()
      expect(emitsNumber).toHaveBeenCalledWith('update:count', 0)
      expect(emitsNumber).toHaveBeenCalledWith('update:modelCount', 0)
      numberModel.destroy()

      const emitsBoolean = vi.fn()
      const booleanRef = ref(true)
      const booleanModel = new ModelInclude<boolean>('open', emitsBoolean, booleanRef)

      booleanModel.update(false)
      expect(booleanModel.getBinds().modelOpen).toBe(false)
      await nextTick()
      expect(emitsBoolean).toHaveBeenCalledWith('update:open', false)
      expect(emitsBoolean).toHaveBeenCalledWith('update:modelOpen', false)
      booleanModel.destroy()

      const emitsString = vi.fn()
      const stringRef = ref<string | undefined>('text')
      const stringModel = new ModelInclude<string | undefined>('value', emitsString, stringRef)

      stringModel.update('')
      expect(stringModel.getBinds().modelValue).toBe('')
      await nextTick()
      expect(emitsString).toHaveBeenCalledWith('update:value', '')

      stringModel.update(undefined)
      expect(stringModel.getBinds().modelValue).toBeUndefined()
      await nextTick()
      expect(emitsString).toHaveBeenCalledWith('update:value', undefined)
      stringModel.destroy()
    })

    it('should accept readonly ref without casts, return empty binds, ignore update(), and still emit source changes', async () => {
      const emits = vi.fn()
      const source = ref('initial')
      const readonlyValue = readonly(source)
      const model = new ModelInclude('user-name', emits, readonlyValue)

      expect(model.isValue()).toBe(false)
      expect(model.getBinds()).toEqual({})

      model.update('ignored')
      expect(readonlyValue.value).toBe('initial')

      source.value = 'changed-externally'
      await nextTick()
      expect(emits).toHaveBeenCalledWith('update:userName', 'changed-externally')
      expect(emits).toHaveBeenCalledWith('update:modelUserName', 'changed-externally')

      model.destroy()
    })

    it('should distinguish read-only computed from writable computed refs', async () => {
      const emitsReadonly = vi.fn()
      const source = ref('alpha')
      const computedReadonly = computed(() => source.value.toUpperCase())
      const modelReadonly = new ModelInclude('code', emitsReadonly, computedReadonly)

      expect(modelReadonly.isValue()).toBe(false)
      expect(modelReadonly.getBinds()).toEqual({})
      modelReadonly.update('IGNORED')
      expect(source.value).toBe('alpha')

      source.value = 'beta'
      await nextTick()
      expect(emitsReadonly).toHaveBeenCalledWith('update:code', 'BETA')
      modelReadonly.destroy()

      const emitsWritable = vi.fn()
      const computedWritable = computed({
        get: () => source.value,
        set: (nextValue: string) => {
          source.value = nextValue
        }
      })
      const modelWritable = new ModelInclude('code', emitsWritable, computedWritable)

      expect(modelWritable.isValue()).toBe(true)
      expect(modelWritable.getBinds().modelCode).toBe('beta')
      modelWritable.update('gamma')
      expect(source.value).toBe('gamma')
      await nextTick()
      expect(emitsWritable).toHaveBeenCalledWith('update:code', 'gamma')
      modelWritable.destroy()
    })

    it('should handle omitted syncValue and undefined emits safely without throwing', () => {
      const modelWithoutSync = new ModelInclude('user-name')

      expect(modelWithoutSync.isValue()).toBe(false)
      expect(modelWithoutSync.getBinds()).toEqual({})
      expect(() => modelWithoutSync.update('ignored')).not.toThrow()
      expect(() => modelWithoutSync.emit('test')).not.toThrow()
      expect(() => modelWithoutSync.destroy()).not.toThrow()
    })
  })

  describe('Lifecycle cleanup, instance isolation, and SSR isomorphism', () => {
    it('should stop watching when effectScope is disposed', async () => {
      const emits = vi.fn()
      const syncValue = ref('initial')
      const scope = effectScope()

      scope.run(() => {
        new ModelInclude('user-name', emits, syncValue)
      })

      syncValue.value = 'before-stop'
      await nextTick()
      expect(emits).toHaveBeenCalledTimes(2)

      emits.mockClear()
      scope.stop()

      syncValue.value = 'after-stop'
      await nextTick()
      expect(emits).not.toHaveBeenCalled()
    })

    it('should stop watching when destroy() is called manually and remain idempotent', async () => {
      const emits = vi.fn()
      const syncValue = ref('initial')
      const model = new ModelInclude('value', emits, syncValue)

      syncValue.value = 'first'
      await nextTick()
      expect(emits).toHaveBeenCalledTimes(2)

      emits.mockClear()
      model.destroy()
      expect(() => model.destroy()).not.toThrow()

      syncValue.value = 'second'
      await nextTick()
      expect(emits).not.toHaveBeenCalled()
    })

    it('should isolate state and events across independent instances', async () => {
      const firstEmits = vi.fn()
      const secondEmits = vi.fn()
      const firstRef = ref('one')
      const secondRef = ref('two')

      const firstModel = new ModelInclude('first-key', firstEmits, firstRef)
      const secondModel = new ModelInclude('second-key', secondEmits, secondRef)

      firstModel.update('one-updated')
      await nextTick()

      expect(firstEmits).toHaveBeenCalledWith('update:firstKey', 'one-updated')
      expect(secondEmits).not.toHaveBeenCalled()
      expect(secondRef.value).toBe('two')

      firstModel.destroy()
      secondModel.destroy()
    })

    it('should render deterministic SSR markup without triggering emits during server render', async () => {
      const emits = vi.fn()
      const SsrModelComponent = defineComponent({
        setup() {
          const open = ref(true)
          const model = new ModelInclude<boolean>('open', emits, open)

          return () => h('div', { 'data-open': String(model.getBinds().modelOpen) }, 'content')
        }
      })

      const html = await renderToString(createSSRApp(SsrModelComponent))
      expect(html).toBe('<div data-open="true">content</div>')
      expect(emits).not.toHaveBeenCalled()
    })
  })
})
