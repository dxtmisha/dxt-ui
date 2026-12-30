// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses, ConstrExpose } from '@dxtmisha/functional'

import { MapControlSearchDesign } from '../MapControlSearchDesign'
import type { MapControlSearchProps } from '../props'
import type {
  MapControlSearchClasses,
  MapControlSearchComponents,
  MapControlSearchExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('MapControlSearchDesign', () => {
  it('binds root elementHtml ref, generates subclasses, exposes API, and handles native input focus/blur/IME', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<MapControlSearchProps>({
      placeholder: 'Search street'
    })
    let exposed: ConstrExpose<HTMLDivElement, MapControlSearchExpose> | undefined

    const App = defineComponent({
      setup() {
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        exposed = design.expose()
        return design.render()
      }
    })

    const app = createApp(App)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const rootElement = host.querySelector('.d1-mapControlSearch')
    const inputWrapper = host.querySelector('.d1-mapControlSearch__input')
    const nativeInput = host.querySelector('input[type="search"]') as HTMLInputElement | null

    expect(rootElement).not.toBeNull()
    expect(exposed?.elementHtml?.value).toBe(rootElement)
    expect(inputWrapper).not.toBeNull()
    expect(nativeInput).not.toBeNull()
    expect(nativeInput?.getAttribute('aria-label')).toBe('Search street')

    // Native fallback focus and blur
    exposed?.focus()
    expect(document.activeElement).toBe(nativeInput)

    exposed?.blur()
    expect(document.activeElement).not.toBe(nativeInput)

    // IME composition input is ignored until compositionend
    nativeInput!.value = 'Đà'
    const composingEvent = new Event('input')
    Object.defineProperty(composingEvent, 'isComposing', { value: true })
    nativeInput!.dispatchEvent(composingEvent)
    expect(emits).not.toHaveBeenCalled()

    nativeInput!.value = 'Đà Nẵng'
    nativeInput!.dispatchEvent(new Event('compositionend'))
    expect(emits).toHaveBeenCalledWith('update:value', 'Đà Nẵng')
    expect(emits).toHaveBeenCalledWith('update:modelValue', 'Đà Nẵng')

    // search() returns empty list safely in native fallback mode
    await expect(exposed?.search('Đà Nẵng')).resolves.toEqual([])
  })

  it('projects custom #default slot with reactive slotData and clear action', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<MapControlSearchProps>({
      modelValue: 'Hanoi'
    })

    const SearchHost = defineComponent({
      setup() {
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        return () => h(SearchHost, null, {
          default: (slotData: { value?: unknown, disabled: boolean, clear: () => void }) => h(
            'button',
            {
              type: 'button',
              class: 'custom-slot-clear',
              onClick: () => slotData.clear()
            },
            String(slotData.value ?? '')
          )
        })
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('input[type="search"]')).toBeNull()
    const button = host.querySelector('.custom-slot-clear') as HTMLButtonElement | null
    expect(button?.textContent).toBe('Hanoi')

    button?.click()
    await nextTick()

    expect(emits).toHaveBeenCalledWith('clear')
    expect(emits).toHaveBeenCalledWith('update:value', '')
  })
})
