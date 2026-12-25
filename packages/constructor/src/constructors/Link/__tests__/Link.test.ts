// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { RouterItemRef } from '@dxtmisha/functional'

import { LinkDesign } from '../LinkDesign'
import type { LinkPropsBasic } from '../props'
import type { LinkClasses, LinkComponents, LinkEmits, LinkExpose } from '../types'

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: { type: [String, Object], default: undefined },
    start: { type: Boolean, default: false },
    end: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    noPointerEvents: { type: Boolean, default: false }
  },
  setup(props) {
    return () => h('span', {
      'class': 'mock-icon',
      'data-icon': typeof props.icon === 'string' ? props.icon : 'custom',
      'data-start': String(props.start),
      'data-end': String(props.end),
      'data-disabled': String(props.disabled),
      'data-no-pointer-events': String(props.noPointerEvents)
    })
  }
})

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.restoreAllMocks()
})

describe('Link (integration)', () => {
  it('should render an anchor element with label, leading icon, and trailing icon', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const props: LinkPropsBasic = reactive({
      href: 'https://example.com',
      label: 'Documentation',
      icon: 'arrow_back',
      iconTrailing: 'arrow_forward'
    })

    const TestComponent = defineComponent({
      setup() {
        const design = new LinkDesign<
          LinkComponents,
          LinkExpose,
          LinkClasses,
          LinkPropsBasic
        >('d1.link', props, {
          components: {
            icon: MockIcon
          }
        })

        return design.render()
      }
    })

    const app = createApp(TestComponent)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const anchor = container.querySelector('a')
    expect(anchor).not.toBeNull()
    expect(anchor?.getAttribute('href')).toBe('https://example.com')
    expect(anchor?.classList.contains('d1-a--static')).toBe(true)
    expect(anchor?.classList.contains('d1-link--icon')).toBe(true)

    const label = container.querySelector('.d1-link__label')
    expect(label?.textContent).toBe('Documentation')

    const icons = container.querySelectorAll('.mock-icon')
    expect(icons).toHaveLength(2)
    expect(icons[0]?.getAttribute('data-icon')).toBe('arrow_back')
    expect(icons[0]?.getAttribute('data-start')).toBe('true')
    expect(icons[0]?.getAttribute('data-end')).toBe('false')
    expect(icons[0]?.getAttribute('data-no-pointer-events')).toBe('true')

    expect(icons[1]?.getAttribute('data-icon')).toBe('arrow_forward')
    expect(icons[1]?.getAttribute('data-start')).toBe('false')
    expect(icons[1]?.getAttribute('data-end')).toBe('true')
    expect(icons[1]?.getAttribute('data-no-pointer-events')).toBe('false')
  })

  it('should render numeric 0 label and default slot content', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const ZeroLink = defineComponent({
      setup() {
        const props: LinkPropsBasic = reactive({ label: 0 })
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const SlotLink = defineComponent({
      setup() {
        const props: LinkPropsBasic = reactive({})
        const design = new LinkDesign('d1.link', props)
        return design.render()
      }
    })

    const Host = defineComponent({
      setup() {
        return () => h('div', [
          h(ZeroLink),
          h(SlotLink, null, {
            default: () => [h('span', { class: 'slot-text' }, 'Custom Slot')]
          })
        ])
      }
    })

    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(container.querySelectorAll('.d1-link__label')[0]?.textContent).toBe('0')
    expect(container.querySelector('.slot-text')?.textContent).toBe('Custom Slot')
  })

  it('should emit click and clickLite on click and Enter/Space when acting as button role', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const onClick = vi.fn()
    const onClickLite = vi.fn()
    const props: LinkPropsBasic = reactive({
      label: 'Trigger',
      value: 'link-value',
      detail: { section: 'header' }
    })

    const emit = ((name: keyof LinkEmits, ...args: unknown[]) => {
      if (name === 'click') {
        onClick(...args)
      } else if (name === 'clickLite') {
        onClickLite(...args)
      }
    }) as (event: keyof LinkEmits, ...args: unknown[]) => void

    const TestComponent = defineComponent({
      setup() {
        const design = new LinkDesign('d1.link', props, {
          emits: emit as never
        })
        return design.render()
      }
    })

    const app = createApp(TestComponent)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const anchor = container.querySelector('a')!
    expect(anchor.getAttribute('role')).toBe('button')
    expect(anchor.getAttribute('tabindex')).toBe('0')

    anchor.click()
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickLite).toHaveBeenCalledWith({
      type: 'click',
      value: 'link-value',
      detail: { section: 'header' }
    })

    anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    anchor.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true }))
    expect(onClick).toHaveBeenCalledTimes(3)

    props.disabled = true
    await nextTick()
    anchor.click()
    anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(onClick).toHaveBeenCalledTimes(3)
    expect(anchor.getAttribute('aria-disabled')).toBe('true')
    expect(anchor.getAttribute('tabindex')).toBe('-1')
  })

  it('should navigate via router when to is provided', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const pushSpy = vi.spyOn(RouterItemRef, 'push').mockImplementation(() => {})
    vi.spyOn(RouterItemRef, 'get').mockReturnValue({
      resolve: (to: unknown) => ({ href: String(to) })
    } as never)

    const onClickTo = vi.fn()
    const props: LinkPropsBasic = reactive({
      to: '/settings',
      label: 'Settings'
    })

    const TestComponent = defineComponent({
      setup() {
        const design = new LinkDesign('d1.link', props, {
          emits: ((name: string, payload: unknown) => {
            if (name === 'clickTo') {
              onClickTo(payload)
            }
          }) as never
        })
        return design.render()
      }
    })

    const app = createApp(TestComponent)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const anchor = container.querySelector('a')!
    expect(anchor.getAttribute('href')).toBe('/settings')
    expect(anchor.getAttribute('role')).toBeNull()

    anchor.click()
    expect(pushSpy).toHaveBeenCalledWith('/settings')
    expect(onClickTo).toHaveBeenCalledTimes(1)
  })

  it('should block trailing icon clicks and set noPointerEvents when readonly', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const onClick = vi.fn()
    const onClickLite = vi.fn()
    const props: LinkPropsBasic = reactive({
      href: '/readonly',
      label: 'Readonly Link',
      iconTrailing: 'arrow_forward',
      readonly: true
    })

    const TestComponent = defineComponent({
      setup() {
        const design = new LinkDesign<
          LinkComponents,
          LinkExpose,
          LinkClasses,
          LinkPropsBasic
        >('d1.link', props, {
          components: {
            icon: MockIcon
          },
          emits: ((name: keyof LinkEmits, ...args: unknown[]) => {
            if (name === 'click') {
              onClick(...args)
            } else if (name === 'clickLite') {
              onClickLite(...args)
            }
          }) as never
        })

        return design.render()
      }
    })

    const app = createApp(TestComponent)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const anchor = container.querySelector('a')!
    const trailingIcon = container.querySelector('.mock-icon') as HTMLElement

    expect(anchor.getAttribute('href')).toBeNull()
    expect(anchor.getAttribute('role')).toBe('link')
    expect(anchor.getAttribute('aria-disabled')).toBe('true')
    expect(trailingIcon.getAttribute('data-no-pointer-events')).toBe('true')

    trailingIcon.setAttribute('data-event-type', 'icon-trailing')
    trailingIcon.click()
    anchor.click()

    expect(onClick).not.toHaveBeenCalled()
    expect(onClickLite).not.toHaveBeenCalled()
  })
})
