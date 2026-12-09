// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createApp, createSSRApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { ConstrClasses, ConstrExpose, ConstrStyles } from '@dxtmisha/functional'

import { Ripple } from '../Ripple'
import { RippleDesign } from '../RippleDesign'
import type { RippleProps } from '../props'
import type { RippleClasses, RippleComponents, RippleExpose } from '../types'

describe('RippleDesign', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the decorative root and delegates pointer events and exposed methods', () => {
    const pointerHandler = vi.fn()
    /** Ripple with an observable event handler / Ripple с отслеживаемым обработчиком события */
    class TestRipple extends Ripple {
      override readonly onPointerdown = pointerHandler
    }

    const host = document.createElement('div')
    document.body.appendChild(host)
    let exposed!: RippleExpose
    const component = defineComponent({
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd1.ripple',
          {},
          { classes: computed<ConstrClasses>(() => ({ main: { 'd1-ripple': true } })) },
          TestRipple
        )
        exposed = design.expose()
        return design.render()
      }
    })
    const app = createApp(component)

    try {
      app.mount(host)
      const root = host.querySelector('span.d1-ripple')
      expect(root?.getAttribute('aria-hidden')).toBe('true')
      root?.dispatchEvent(new Event('pointerdown'))
      expect(pointerHandler).toHaveBeenCalledOnce()

      exposed.add({ x: 4, y: 8 })
      const wave = root?.querySelector<HTMLElement>('.d1-ripple__item')
      expect(wave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('4px')
      expect(wave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('8px')
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('exposes typed API with elementHtml ref and handles zero or omitted coordinates', () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    let exposed!: ConstrExpose<HTMLSpanElement, RippleExpose>
    const component = defineComponent({
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd1.ripple',
          {}
        )
        exposed = design.expose()
        expectTypeOf(exposed).toEqualTypeOf<ConstrExpose<HTMLSpanElement, RippleExpose>>()
        return design.render()
      }
    })
    const app = createApp(component)

    try {
      app.mount(host)
      const root = host.querySelector('span')
      expect(exposed.elementHtml?.value).toBe(root)

      if (root) {
        Object.defineProperty(root, 'offsetWidth', { value: 100, configurable: true })
        Object.defineProperty(root, 'offsetHeight', { value: 40, configurable: true })
      }

      exposed.add({ x: 0, y: 0 })
      const zeroWave = root?.children[0] as HTMLElement | undefined
      expect(zeroWave?.classList.contains('d1-ripple__item')).toBe(true)
      expect(zeroWave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('0px')
      expect(zeroWave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('0px')

      exposed.add()
      const centerWave = root?.children[1] as HTMLElement | undefined
      expect(centerWave?.classList.contains('d1-ripple__item')).toBe(true)
      expect(centerWave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('50px')
      expect(centerWave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('20px')
    } finally {
      app.unmount()
      host.remove()
    }

    expect(exposed.elementHtml?.value).toBeNull()
  })

  it('merges reactive classes and styles and preserves active wave elements across re-renders', async () => {
    const opacity = ref('0.2')
    const active = ref(false)
    let exposed!: ConstrExpose<HTMLSpanElement, RippleExpose>
    const component = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd1.ripple',
          {},
          {
            classes: computed<ConstrClasses>(() => ({
              main: {
                'd1-ripple': true,
                'd1-ripple--active': active.value
              }
            })),
            styles: computed<ConstrStyles>(() => ({
              '--d1-ripple-background-opacity': opacity.value
            }))
          }
        )
        exposed = design.expose()
        return design.render()
      }
    })
    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp(defineComponent({
      setup: () => () => h(component, {
        class: 'external-ripple',
        style: { pointerEvents: 'auto' }
      })
    }))

    try {
      app.mount(host)
      const root = host.querySelector<HTMLSpanElement>('span')
      expect(root?.classList.contains('d1-ripple')).toBe(true)
      expect(root?.classList.contains('external-ripple')).toBe(true)
      expect(root?.style.getPropertyValue('--d1-ripple-background-opacity')).toBe('0.2')
      expect(root?.style.pointerEvents).toBe('auto')

      exposed.addCenter()
      const wave = root?.querySelector('.d1-ripple__item')
      expect(wave).not.toBeNull()

      active.value = true
      opacity.value = '0.4'
      await nextTick()

      expect(root?.classList.contains('d1-ripple--active')).toBe(true)
      expect(root?.style.getPropertyValue('--d1-ripple-background-opacity')).toBe('0.4')
      expect(root?.querySelector('.d1-ripple__item')).toBe(wave)
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('isolates state and wave namespaces across multiple instances', () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    let firstExposed!: ConstrExpose<HTMLSpanElement, RippleExpose>
    let secondExposed!: ConstrExpose<HTMLSpanElement, RippleExpose>

    const firstComponent = defineComponent({
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd1.ripple',
          { disabled: false }
        )
        firstExposed = design.expose()
        return design.render()
      }
    })
    const secondComponent = defineComponent({
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd2.ripple',
          { disabled: true }
        )
        secondExposed = design.expose()
        return design.render()
      }
    })
    const app = createApp(defineComponent({
      setup: () => () => h('div', [h(firstComponent), h(secondComponent)])
    }))

    try {
      app.mount(host)
      firstExposed.addCenter()
      secondExposed.addCenter()

      expect(firstExposed.elementHtml?.value?.querySelectorAll('.d1-ripple__item')).toHaveLength(1)
      expect(secondExposed.elementHtml?.value?.children).toHaveLength(0)
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('applies reactive disabled state to the exposed wave methods', async () => {
    const props = reactive<RippleProps>({ disabled: true })
    const host = document.createElement('div')
    document.body.appendChild(host)
    let exposed!: RippleExpose
    const component = defineComponent({
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>(
          'd1.ripple',
          props
        )
        exposed = design.expose()
        return design.render()
      }
    })
    const app = createApp(component)

    try {
      app.mount(host)
      const root = host.querySelector('span')
      exposed.addCenter()
      expect(root?.children).toHaveLength(0)

      props.disabled = false
      await nextTick()
      exposed.addCenter()
      expect(root?.children).toHaveLength(1)
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it('forwards attributes and preserves both pointer handlers', async () => {
    const listener = vi.fn()
    const attributes = reactive({ 'id': 'first', 'data-testid': 'ripple', 'aria-hidden': 'false' })
    const component = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>('d1.ripple', {})
        return design.render()
      }
    })
    const host = document.createElement('div')
    document.body.appendChild(host)
    const app = createApp(defineComponent({
      setup: () => () => h(component, { ...attributes, onPointerdown: listener })
    }))

    try {
      app.mount(host)
      const root = host.querySelector('span')
      expect(root?.getAttribute('data-testid')).toBe('ripple')
      expect(root?.id).toBe('first')
      expect(root?.getAttribute('aria-hidden')).toBe('true')

      const event = new MouseEvent('pointerdown', { button: 0 })
      Object.defineProperty(event, 'isPrimary', { value: true })
      root?.dispatchEvent(event)
      expect(listener).toHaveBeenCalledOnce()
      expect(root?.children).toHaveLength(1)

      attributes.id = 'updated'
      await nextTick()
      expect(root?.id).toBe('updated')
    } finally {
      app.unmount()
      host.remove()
    }
  })

  it.each(['direct', 'wrapper'] as const)(
    'hydrates the %s render with an explicit aria-hidden attribute without mismatch',
    async (mode) => {
      const component = defineComponent({
        setup() {
          const design = new RippleDesign<RippleComponents, RippleExpose, RippleClasses, RippleProps>('d1.ripple', {})
          const render = design.render()
          return mode === 'direct' ? render : () => h(render)
        }
      })
      const root = defineComponent({
        setup: () => () => h(component, { 'data-testid': 'ripple-hydration', 'aria-hidden': 'false' })
      })
      const html = await renderToString(createSSRApp(root))
      const expectedAriaHidden = mode === 'direct' ? 'false' : 'true'
      const host = document.createElement('div')
      host.innerHTML = html
      document.body.appendChild(host)
      const existing = host.firstElementChild
      const app = createSSRApp(root)

      try {
        expect(existing?.getAttribute('aria-hidden')).toBe(expectedAriaHidden)
        app.mount(host)
        await nextTick()
        expect(host.firstElementChild).toBe(existing)
        expect(host.querySelector('span')?.getAttribute('data-testid')).toBe('ripple-hydration')
        expect(host.querySelector('span')?.getAttribute('aria-hidden')).toBe(expectedAriaHidden)
      } finally {
        app.unmount()
        host.remove()
      }
    }
  )
})
