// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref, type App } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputSearch } from '../InputSearch'
import { InputSearchQuery } from '../InputSearchQuery'
import type { InputSearchProps } from '../props'

describe('InputSearch (Unit)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Lazy dependency instantiation and DI overrides', () => {
    it('initializes required setup dependencies and keeps form, query, field, and text lazy until accessed', () => {
      const props = reactive<InputSearchProps>({
        delay: 300,
        minQuery: 2
      })

      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.hasInstance('event')).toBe(true)
      expect(instance.hasInstance('validation')).toBe(true)
      expect(instance.hasInstance('form')).toBe(false)
      expect(instance.hasInstance('query')).toBe(false)
      expect(instance.hasInstance('field')).toBe(false)
      expect(instance.hasInstance('text')).toBe(false)

      const binds = instance.binds
      expect(instance.hasInstance('query')).toBe(true)
      expect(instance.hasInstance('text')).toBe(true)
      expect(binds).toMatchObject({
        type: 'search'
      })
      expect(typeof binds.onFocus).toBe('function')
      expect(typeof binds.onBlur).toBe('function')
      expect(typeof binds.onInput).toBe('function')
      expect(typeof binds.onChange).toBe('function')
      expect(typeof binds.onKeydown).toBe('function')

      scope.stop()
    })

    it('creates form dependency immediately during setup when name prop is provided', async () => {
      let instance!: InputSearch

      const Host = defineComponent({
        setup() {
          const props = reactive<InputSearchProps>({
            name: 'catalog-search'
          })

          instance = new InputSearch(
            props,
            ref<HTMLElement | undefined>(),
            new DesignName('d1.inputSearch')
          )

          return () => h('div')
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp({ render: () => h(Host) })
      app.mount(container)
      mountedApps.push({ app, container })
      await nextTick()

      expect(instance.hasInstance('form')).toBe(true)
      expect(instance.i('form').getElement()?.name).toBe('catalog-search')
    })

    it('supports custom dependency constructor overrides via DI', () => {
      class CustomQuery extends InputSearchQuery {
        readonly marker = 'custom-query'
      }

      const props = reactive<InputSearchProps>({ delay: 100 })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch'),
          undefined,
          undefined,
          undefined,
          { query: CustomQuery }
        )
      })

      expect(instance.i('query')).toBeInstanceOf(CustomQuery)
      expect((instance.i('query') as CustomQuery).marker).toBe('custom-query')

      scope.stop()
    })
  })

  describe('Placeholder fallback and binds assembly', () => {
    it('uses textSearch as placeholder fallback when placeholder is undefined and preserves explicit empty string', () => {
      const props = reactive<InputSearchProps>({
        placeholder: undefined,
        textSearch: 'Find items'
      })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.binds.placeholder).toBe('Find items')

      props.placeholder = ''
      expect(instance.binds.placeholder).toBe('')

      props.placeholder = 'Explicit placeholder'
      expect(instance.binds.placeholder).toBe('Explicit placeholder')

      scope.stop()
    })

    it('skips TextInclude instantiation when explicit placeholder is already provided', () => {
      const props = reactive<InputSearchProps>({
        placeholder: 'Direct placeholder'
      })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.binds.placeholder).toBe('Direct placeholder')
      expect(instance.hasInstance('text')).toBe(false)

      scope.stop()
    })

    it('prioritizes query draft over committed value during active debounce and merges inputAttrs', () => {
      const props = reactive<InputSearchProps>({
        value: 'initial',
        delay: 300,
        minQuery: 2,
        type: 'text',
        inputAttrs: {
          'data-testid': 'search-box',
          'aria-label': 'Product search'
        }
      })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.binds.value).toBe('initial')
      expect(instance.binds.type).toBe('text')
      expect(instance.binds['data-testid']).toBe('search-box')
      expect(instance.binds['aria-label']).toBe('Product search')

      instance.i('query').onInput({ target: { value: 'pending' } } as unknown as InputEvent)
      expect(instance.binds.value).toBe('pending')

      vi.advanceTimersByTime(300)
      expect(instance.i('query').draft.value).toBeUndefined()
      expect(instance.binds.value).toBe('pending')

      scope.stop()
    })

    it('exposes debounce loading to FieldInclude even when props.loading is false while preserving explicit true and object configs', () => {
      const props = reactive<InputSearchProps>({
        loading: false,
        delay: 300,
        minQuery: 2
      })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.i('field').binds.value.loading).toBe(false)

      instance.i('query').onInput({ target: { value: 'abc' } } as unknown as InputEvent)
      expect(instance.i('query').loading.value).toBe(true)
      expect(instance.i('field').binds.value.loading).toBe(true)

      props.loading = { circular: true }
      expect(instance.i('field').binds.value.loading).toEqual({ circular: true })

      props.loading = false
      vi.advanceTimersByTime(300)
      expect(instance.i('query').loading.value).toBe(false)
      expect(instance.i('field').binds.value.loading).toBe(false)

      props.loading = true
      expect(instance.i('field').binds.value.loading).toBe(true)

      scope.stop()
    })

    it('forwards maxlength to FieldInclude, treats string "0" as filled, and exposes draft state to FieldInclude', () => {
      const props = reactive<InputSearchProps>({
        value: '0',
        maxlength: 32,
        minQuery: 3,
        delay: 300
      })
      const scope = effectScope()
      let instance!: InputSearch

      scope.run(() => {
        instance = new InputSearch(
          props,
          ref<HTMLElement | undefined>(),
          new DesignName('d1.inputSearch')
        )
      })

      expect(instance.i('field').binds.value.maxlength).toBe(32)
      expect(instance.i('value').is()).toBe(true)
      expect(instance.i('value').boolean).toBe(true)

      instance.i('query').onInput({ target: { value: 'ab' } } as unknown as InputEvent)
      expect(instance.binds.value).toBe('ab')
      expect(instance.i('query').draft.value).toBe('ab')

      scope.stop()
    })
  })

  describe('Lifecycle cleanup', () => {
    it('cancels active debounce timer when unmounted', async () => {
      const emitsSpy = vi.fn()
      let capturedInstance!: InputSearch

      const Host = defineComponent({
        setup() {
          const element = ref<HTMLElement | undefined>()
          capturedInstance = new InputSearch(
            { delay: 400 } as InputSearchProps,
            element,
            new DesignName('d1.inputSearch'),
            undefined,
            undefined,
            emitsSpy as never
          )

          return () => h('input', { ...capturedInstance.binds, ref: element })
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp({ render: () => h(Host) })
      app.mount(container)
      mountedApps.push({ app, container })
      await nextTick()

      const input = container.querySelector('input')!
      input.value = 'laptop'
      input.dispatchEvent(new InputEvent('input'))

      expect(capturedInstance.i('query').loading.value).toBe(true)
      expect(emitsSpy).not.toHaveBeenCalled()

      app.unmount()
      vi.advanceTimersByTime(400)

      expect(capturedInstance.i('query').loading.value).toBe(false)
      expect(capturedInstance.i('query').draft.value).toBeUndefined()
      expect(emitsSpy).not.toHaveBeenCalled()
    })
  })
})
