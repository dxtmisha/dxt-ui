// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import type { ListDataRef } from '@dxtmisha/functional'
import { ListControl } from '../ListControl'
import type { ListGo } from '../ListGo'
import type { ListSearch } from '../ListSearch'
import type { ListProps } from '../props'

describe('ListControl', () => {
  afterEach(() => {
    document.body.replaceChildren()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('evaluates static is predicate for control activation', () => {
      expect(ListControl.is(undefined)).toBe(false)
      expect(ListControl.is({})).toBe(false)
      expect(ListControl.is({ control: false })).toBe(false)
      expect(ListControl.is({ control: true })).toBe(true)
    })

    it('toggles active status, starts/stops on focus/blur, and delegates input search', () => {
      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 2 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        previous: vi.fn(),
        next: vi.fn(),
        open: vi.fn(),
        close: vi.fn(),
        first: vi.fn(),
        last: vi.fn()
      } as unknown as ListGo

      const props = reactive<ListProps>({ control: false })
      const control = new ListControl(
        props,
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )

      expect(control.isActive.value).toBe(false)
      control.onFocus()
      expect(goMock.reset).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
      expect(goMock.next).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
      expect(goMock.previous).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
      expect(goMock.open).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
      expect(goMock.open).toHaveBeenCalledTimes(2)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))
      expect(goMock.first).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
      expect(goMock.last).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      expect(goMock.close).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keypress', { key: 'a', bubbles: true }))
      expect(searchMock.add).toHaveBeenCalledWith('a')

      control.onInput({ value: 'query' } as unknown as Parameters<ListControl['onInput']>[0])
      expect(searchMock.set).toHaveBeenCalledWith('query')

      control.onBlur()
      expect(goMock.stop).toHaveBeenCalledTimes(1)
    })

    it('reactively starts/stops via onMounted watcher and focuses menu control input', async () => {
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
        callback(0)
        return 1
      })
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const container = document.createElement('div')
      const input = document.createElement('input')
      input.setAttribute('data-menu-control', '1')
      const focusSpy = vi.spyOn(input, 'focus')
      container.appendChild(input)
      document.body.appendChild(container)

      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 1 } as unknown as ListDataRef
      const goMock = { reset: vi.fn(), stop: vi.fn() } as unknown as ListGo

      const props = reactive<ListProps>({ control: true })
      const control = new ListControl(
        props,
        ref(container),
        () => dataMock,
        () => goMock,
        () => searchMock
      )

      control.onMounted()
      await nextTick()
      expect(goMock.reset).toHaveBeenCalledTimes(1)
      expect(focusSpy).toHaveBeenCalledTimes(1)

      props.control = false
      await nextTick()
      expect(goMock.stop).toHaveBeenCalledTimes(1)

      control.onUnmounted()
    })
  })

  describe('IME composition and search input isolation guards', () => {
    it('ignores keyboard navigation events during IME composition', () => {
      const dataMock = { getLength: () => 2 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        open: vi.fn(),
        close: vi.fn()
      } as unknown as ListGo

      const control = new ListControl(
        { control: true },
        ref(undefined),
        () => dataMock,
        () => goMock
      )
      control.onMounted()

      const composingEnter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
      Object.defineProperty(composingEnter, 'isComposing', { value: true })
      document.body.dispatchEvent(composingEnter)

      expect(goMock.open).not.toHaveBeenCalled()
      control.onUnmounted()
    })

    it('allows Space, Home, End, and ArrowLeft/Right inside active search input without hijacking', () => {
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
        callback(0)
        return 1
      })
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const input = document.createElement('input')
      input.setAttribute('data-menu-control', '1')
      input.value = 'hello '
      document.body.appendChild(input)
      input.focus()

      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 2 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        open: vi.fn(),
        close: vi.fn(),
        first: vi.fn(),
        last: vi.fn(),
        next: vi.fn()
      } as unknown as ListGo

      const control = new ListControl(
        { control: true },
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )
      control.onMounted()

      input.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))

      expect(goMock.open).not.toHaveBeenCalled()
      expect(goMock.close).not.toHaveBeenCalled()
      expect(goMock.first).not.toHaveBeenCalled()
      expect(goMock.last).not.toHaveBeenCalled()

      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      expect(goMock.close).toHaveBeenCalledTimes(1)

      input.dispatchEvent(new KeyboardEvent('keypress', { key: 'a', bubbles: true }))
      expect(searchMock.set).toHaveBeenCalledWith('hello ')

      control.onUnmounted()
    })
  })

  describe('Disabled mode, empty-list Escape, and focus ref resolution', () => {
    it('blocks static is, isActive, onFocus, onInput, and keyboard handling when disabled=true', () => {
      expect(ListControl.is({ control: true, disabled: true })).toBe(false)

      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 2 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        open: vi.fn(),
        close: vi.fn(),
        next: vi.fn()
      } as unknown as ListGo

      const props = reactive<ListProps>({ control: true, disabled: true })
      const control = new ListControl(
        props,
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )

      expect(control.isActive.value).toBe(false)
      control.onMounted()
      control.onFocus()
      control.onInput({ value: 'abc' } as never)

      expect(goMock.reset).not.toHaveBeenCalled()
      expect(searchMock.set).not.toHaveBeenCalled()

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      expect(goMock.close).not.toHaveBeenCalled()

      control.onUnmounted()
    })

    it('closes on Escape even when list data length is 0 and focuses inputElement ref on start', async () => {
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
        callback(0)
        return 1
      })
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const wrapper = document.createElement('div')
      const input = document.createElement('input')
      input.setAttribute('data-menu-control', '1')
      wrapper.appendChild(input)
      document.body.appendChild(wrapper)

      const focusSpy = vi.spyOn(input, 'focus')
      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 0 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        open: vi.fn(),
        close: vi.fn(),
        next: vi.fn()
      } as unknown as ListGo

      const control = new ListControl(
        { control: true },
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )
      control.inputElement.value = { elementHtml: wrapper }
      control.onMounted()

      await nextTick()
      expect(focusSpy).toHaveBeenCalledTimes(1)

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
      expect(goMock.next).not.toHaveBeenCalled()

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      expect(goMock.close).toHaveBeenCalledTimes(1)

      control.onUnmounted()
    })

    it('stops Escape propagation in both empty and populated lists and ignores keypress without event.key', () => {
      let length = 0
      const dataMock = { getLength: () => length } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        close: vi.fn()
      } as unknown as ListGo
      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch

      const control = new ListControl(
        { control: true },
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )
      control.onMounted()

      const emptyEscape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
      const emptyStopSpy = vi.spyOn(emptyEscape, 'stopPropagation')
      document.body.dispatchEvent(emptyEscape)
      expect(emptyStopSpy).toHaveBeenCalledTimes(1)
      expect(goMock.close).toHaveBeenCalledTimes(1)

      length = 2
      const populatedEscape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
      const populatedStopSpy = vi.spyOn(populatedEscape, 'stopPropagation')
      document.body.dispatchEvent(populatedEscape)
      expect(populatedStopSpy).toHaveBeenCalledTimes(1)
      expect(goMock.close).toHaveBeenCalledTimes(2)

      const missingKeyEvent = new Event('keypress', { bubbles: true })
      expect(() => document.body.dispatchEvent(missingKeyEvent)).not.toThrow()
      expect(searchMock.add).not.toHaveBeenCalled()

      control.onUnmounted()
    })

    it('handles ArrowLeft, ArrowRight, and Backspace outside an active input', () => {
      const searchMock = { set: vi.fn(), add: vi.fn() } as unknown as ListSearch
      const dataMock = { getLength: () => 2 } as unknown as ListDataRef
      const goMock = {
        reset: vi.fn(),
        stop: vi.fn(),
        open: vi.fn(),
        close: vi.fn()
      } as unknown as ListGo

      const control = new ListControl(
        { control: true },
        ref(undefined),
        () => dataMock,
        () => goMock,
        () => searchMock
      )
      control.onMounted()

      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
      document.body.dispatchEvent(new KeyboardEvent('keypress', { key: 'x', bubbles: true }))

      expect(goMock.open).toHaveBeenCalledTimes(1)
      expect(goMock.close).toHaveBeenCalledTimes(1)
      expect(searchMock.add).toHaveBeenCalledTimes(1)

      control.onUnmounted()
    })
  })

  describe('getRootBinds (bindings of the list root)', () => {
    it.each([
      { title: 'own keyboard', props: { tabindex: 0 }, tabindex: 0 },
      { title: 'external control', props: { tabindex: 0, control: true }, tabindex: undefined },
      { title: 'disabled', props: { tabindex: 0, disabled: true }, tabindex: undefined }
    ])('sets tabindex for $title', ({ props, tabindex }) => {
      expect(ListControl.getRootBinds(props, vi.fn()).tabindex).toBe(tabindex)
    })

    it('passes focus and blur to the keyboard control only when they happen', () => {
      const control = { onFocus: vi.fn(), onBlur: vi.fn() }
      const callControl = vi.fn((callback: (item: ListControl) => void) => callback(control as unknown as ListControl))
      const binds = ListControl.getRootBinds({}, callControl)

      expect(callControl).not.toHaveBeenCalled()

      ;(binds.onFocus as () => void)()
      ;(binds.onBlur as () => void)()

      expect(control.onFocus).toHaveBeenCalledTimes(1)
      expect(control.onBlur).toHaveBeenCalledTimes(1)
    })
  })
})
