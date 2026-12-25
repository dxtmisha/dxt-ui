// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { MotionFadeDesign } from '../MotionFadeDesign'
import type { MotionFadeProps } from '../props'
import type {
  MotionFadeClasses,
  MotionFadeComponents,
  MotionFadeEmits,
  MotionFadeExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.unstubAllGlobals()
})

const textSlots: Record<string, () => unknown> = {
  first: () => h('span', 'First'),
  second: () => h('span', 'Second'),
  third: () => h('span', 'Third')
}

const buttonSlots: Record<string, () => unknown> = {
  first: () => h('button', { id: 'first-action' }, 'First'),
  second: () => [
    h('button', { id: 'disabled-action', disabled: true }, 'Disabled'),
    h('button', { id: 'second-action' }, 'Second'),
    h('button', { id: 'third-action' }, 'Third')
  ]
}

async function mountMotionFade(
  initialProps: MotionFadeProps = {},
  slots: Record<string, () => unknown> = textSlots
) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  cleanups.push(() => container.remove())

  const props = reactive<MotionFadeProps>({ ...initialProps })
  const emitted: Array<[string, unknown]> = []
  let exposed!: MotionFadeExpose

  const Host = defineComponent({
    inheritAttrs: false,
    setup() {
      const design = new MotionFadeDesign<
        MotionFadeComponents,
        MotionFadeExpose,
        MotionFadeClasses,
        MotionFadeProps
      >(
        'd1.motion-fade',
        props,
        {
          emits: ((event: keyof MotionFadeEmits, value: unknown) => {
            emitted.push([event, value])
          }) as never
        }
      )

      exposed = design.expose()
      return design.render()
    }
  })

  const app = createApp({
    render: () => h('section', [
      h('header', 'Neighbor before'),
      h(Host, null, slots),
      h('footer', 'Neighbor after')
    ])
  })
  app.mount(container)
  cleanups.push(() => app.unmount())
  await nextTick()

  const root = (): HTMLElement => container.querySelector('section > div') as HTMLElement
  const slide = (key: string): HTMLElement | null => container.querySelector(`[data-key="${key}"]`)
  const keys = (): (string | null)[] => Array
    .from(container.querySelectorAll('[data-key]'))
    .map(element => element.getAttribute('data-key'))
  const finish = async (element: Element | null): Promise<void> => {
    element?.dispatchEvent(new Event('animationend', { bubbles: true }))
    await nextTick()
  }

  return { props, emitted, exposed, root, slide, keys, finish }
}

describe('MotionFade (integration)', () => {
  it('should render only the selected slide without a transition on mount', async () => {
    const { root, slide, keys, emitted } = await mountMotionFade({ selected: 'first' })

    expect(keys()).toEqual(['first'])
    expect(slide('first')?.classList.contains('d1-motionFade__slide--active')).toBe(true)
    expect(root().classList.contains('d1-motionFade--move')).toBe(false)
    expect(emitted).toEqual([])
  })

  it('should keep the outgoing slide until the incoming one has faded in', async () => {
    const { props, root, slide, keys, finish, emitted } = await mountMotionFade({ selected: 'first' })

    props.selected = 'second'
    await nextTick()

    expect(keys()).toEqual(['first', 'second'])
    expect(root().classList.contains('d1-motionFade--move')).toBe(true)
    expect(slide('first')?.classList.contains('d1-motionFade__slide--previous')).toBe(true)
    expect(slide('first')?.getAttribute('aria-hidden')).toBe('true')
    expect(slide('first')?.hasAttribute('inert')).toBe(true)
    expect(slide('second')?.classList.contains('d1-motionFade__slide--active')).toBe(true)

    await finish(slide('first'))
    await finish(slide('second')?.querySelector('span') ?? null)
    expect(keys()).toEqual(['first', 'second'])

    await finish(slide('second'))
    expect(keys()).toEqual(['second'])
    expect(root().classList.contains('d1-motionFade--move')).toBe(false)
    expect(emitted).toEqual([
      ['update:selected', 'second'],
      ['update:modelSelected', 'second'],
      ['start', 'second'],
      ['end', 'second']
    ])
  })

  it('should navigate with next, back and to, looping at the edges', async () => {
    const { exposed, slide } = await mountMotionFade({ selected: 'third' })
    const active = (key: string) => slide(key)?.classList.contains('d1-motionFade__slide--active')

    exposed.next()
    await nextTick()
    expect(active('first')).toBe(true)

    exposed.back()
    await nextTick()
    expect(active('third')).toBe(true)

    exposed.to('second')
    await nextTick()
    expect(active('second')).toBe(true)
  })

  it('should keep the current slide when the selection is cleared', async () => {
    const { props, keys } = await mountMotionFade({ modelSelected: 'second' })

    props.modelSelected = undefined
    await nextTick()

    expect(keys()).toEqual(['second'])
  })

  it('should animate only its own size between neighboring elements', async () => {
    const sizes: Record<string, string> = { first: '200px', second: '260px' }

    vi.stubGlobal('getComputedStyle', (element: HTMLElement) => {
      const active = element.querySelector(':scope > .d1-motionFade__slide--active')

      return {
        width: '360px',
        height: sizes[active?.getAttribute('data-key') ?? ''],
        transitionDuration: '0.3s',
        transitionTimingFunction: 'linear'
      }
    })

    const { props, root } = await mountMotionFade({ selected: 'first', animationSize: true })
    const animate = vi.fn(() => ({ cancel: vi.fn() }))
    const neighbor = vi.fn()

    root().animate = animate as unknown as HTMLElement['animate']
    Array.from(root().parentElement?.querySelectorAll('header, footer') ?? []).forEach((element) => {
      (element as HTMLElement).animate = neighbor
    })

    props.selected = 'second'
    await nextTick()
    await nextTick()

    expect(root().classList.contains('d1-motionFade--size')).toBe(true)
    expect(animate).toHaveBeenCalledExactlyOnceWith(
      [
        expect.objectContaining({ height: '200px', overflow: 'clip' }),
        expect.objectContaining({ height: '260px', overflow: 'clip' })
      ],
      { duration: 300, easing: 'linear' }
    )
    expect(neighbor).not.toHaveBeenCalled()
  })

  it('should animate the size when the slide is changed by an exposed method', async () => {
    const sizes: Record<string, string> = { first: '200px', second: '260px' }

    vi.stubGlobal('getComputedStyle', (element: HTMLElement) => {
      const active = element.querySelector(':scope > .d1-motionFade__slide--active')

      return {
        width: '360px',
        height: sizes[active?.getAttribute('data-key') ?? ''],
        transitionDuration: '0.3s',
        transitionTimingFunction: 'linear'
      }
    })

    const { exposed, root } = await mountMotionFade({ selected: 'first', animationSize: true })
    const animate = vi.fn(() => ({ cancel: vi.fn() }))

    root().animate = animate as unknown as HTMLElement['animate']

    exposed.next()
    await nextTick()
    await nextTick()

    expect(animate).toHaveBeenCalledExactlyOnceWith(
      [
        expect.objectContaining({ height: '200px' }),
        expect.objectContaining({ height: '260px' })
      ],
      { duration: 300, easing: 'linear' }
    )
  })

  it('should not flash a slide that was replaced before it appeared', async () => {
    const { props, slide, keys, finish, emitted } = await mountMotionFade({ selected: 'first' })

    props.selected = 'second'
    await nextTick()
    props.selected = 'third'
    await nextTick()

    expect(keys()).toEqual(['first', 'third'])

    await finish(slide('first'))
    await finish(slide('third'))

    expect(keys()).toEqual(['third'])
    expect(emitted.filter(([event]) => event === 'end')).toEqual([['end', 'third']])
  })

  it('should finish the transition to a key without a slide', async () => {
    const { props, slide, keys, finish, emitted } = await mountMotionFade({ selected: 'first' })

    props.selected = 'missing'
    await nextTick()
    await finish(slide('first'))

    expect(keys()).toEqual([])
    expect(emitted.at(-1)).toEqual(['end', 'missing'])
  })

  describe('focus', () => {
    const mountWithButtons = async () => {
      // jsdom has no layout, every element counts as visible / В jsdom нет раскладки, все элементы считаются видимыми
      HTMLElement.prototype.checkVisibility = () => true
      cleanups.push(() => {
        delete (HTMLElement.prototype as Partial<HTMLElement>).checkVisibility
      })

      const mounted = await mountMotionFade({ selected: 'first' }, buttonSlots)
      const outside = document.createElement('button')

      document.body.appendChild(outside)
      cleanups.push(() => outside.remove())

      const button = (id: string): HTMLElement => document.getElementById(id) as HTMLElement
      const select = async (key: string): Promise<void> => {
        mounted.props.selected = key
        await nextTick()
      }
      const complete = async (): Promise<void> => {
        await mounted.finish(mounted.slide('first'))
        await mounted.finish(mounted.slide('second'))
        await nextTick()
      }

      return { outside, button, select, complete }
    }

    it('should move to the first available element of the new slide', async () => {
      const { button, select, complete } = await mountWithButtons()

      button('first-action').focus()
      await select('second')
      await complete()

      expect(document.activeElement).toBe(button('second-action'))
    })

    it('should not be moved when it was not inside the outgoing slide', async () => {
      const { outside, select, complete } = await mountWithButtons()

      outside.focus()
      await select('second')
      await complete()

      expect(document.activeElement).toBe(outside)
    })

    it('should not be taken back when it leaves the component during the transition', async () => {
      const { outside, button, select, complete } = await mountWithButtons()

      button('first-action').focus()
      await select('second')
      outside.focus()
      await complete()

      expect(document.activeElement).toBe(outside)
    })

    it('should stay on the element chosen inside the new slide', async () => {
      const { button, select, complete } = await mountWithButtons()

      button('first-action').focus()
      await select('second')
      button('third-action').focus()
      await complete()

      expect(document.activeElement).toBe(button('third-action'))
    })
  })

  it('should keep persistent slides in the DOM', async () => {
    const { props, keys } = await mountMotionFade({ selected: 'first', inDomSlide: ['third'] })

    expect(keys()).toEqual(['first', 'third'])

    props.inDom = true
    await nextTick()
    expect(keys()).toEqual(['first', 'second', 'third'])
  })
})
