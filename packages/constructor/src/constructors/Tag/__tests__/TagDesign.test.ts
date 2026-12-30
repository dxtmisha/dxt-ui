// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type Ref } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { Tag } from '../Tag'
import { TagDesign } from '../TagDesign'
import type { TagProps } from '../props'
import type { TagClasses, TagComponents, TagExpose } from '../types'
import { MockIcon } from './testComponents'

describe('TagDesign', () => {
  const cleanups: (() => void)[] = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  const mountDesign = (
    props: TagProps,
    options: {
      attrs?: Record<string, unknown>
      slots?: Record<string, (...args: unknown[]) => unknown>
      withIcon?: boolean
      emits?: (event: string, ...args: unknown[]) => void
      ItemConstructor?: typeof Tag
      onExpose?: (expose: TagExpose & { elementHtml?: Ref<HTMLElement | undefined> }) => void
    } = {}
  ) => {
    const host = document.createElement('div')
    document.body.append(host)

    const TestComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new TagDesign<TagComponents, TagExpose, TagClasses, TagProps>(
          'd1.tag',
          props,
          {
            classes: computed<ConstrClasses>(() => ({
              main: {
                'd1-tag': true,
                'd1-tag--dot': Boolean(props.dot),
                'd1-tag--closable': Boolean(props.closable)
              }
            })),
            components: options.withIcon === false ? {} : { icon: MockIcon },
            emits: options.emits as unknown as ConstructorParameters<typeof TagDesign>[2] extends { emits?: infer E } ? E : never
          },
          options.ItemConstructor
        )

        options.onExpose?.(design.expose() as TagExpose & { elementHtml?: Ref<HTMLElement | undefined> })

        return design.render()
      }
    })

    const app = createApp({
      render: () => h(TestComponent, options.attrs ?? {}, options.slots)
    })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  it('renders indicator, icon, label, close button and binds elementHtml ref', async () => {
    let elementHtmlRef: Ref<HTMLElement | undefined> | undefined
    const props = reactive<TagProps>({
      dot: true,
      icon: 'local_offer',
      iconClose: 'close',
      label: 'Sale',
      closable: true
    })

    const host = mountDesign(props, {
      onExpose: (expose) => {
        elementHtmlRef = expose.elementHtml
      }
    })
    await nextTick()

    const root = host.firstElementChild as HTMLElement
    expect(root.tagName).toBe('SPAN')
    expect(elementHtmlRef?.value).toBe(root)

    const indicator = root.querySelector('.d1-tag__indicator')
    expect(indicator?.tagName).toBe('SPAN')
    expect(indicator?.getAttribute('aria-hidden')).toBe('true')

    const leadingIcon = root.querySelector<HTMLElement>(':scope > .d1-tag__icon')
    expect(leadingIcon?.dataset.icon).toBe('local_offer')
    expect(leadingIcon?.dataset.animationType).toBe('type2')

    const label = root.querySelector('.d1-tag__label')
    expect(label?.textContent).toBe('Sale')

    const closeButton = root.querySelector<HTMLButtonElement>('button.d1-tag__close')
    expect(closeButton).not.toBeNull()
    expect(closeButton?.type).toBe('button')
    expect(closeButton?.getAttribute('aria-label')).toBe('Close')

    const closeIcon = closeButton?.querySelector<HTMLElement>('.mock-icon')
    expect(closeIcon?.dataset.icon).toBe('close')
    expect(closeIcon?.dataset.animationType).toBeUndefined()
  })

  it('renders default, icon, and close slots without instantiating default icon/close helpers', async () => {
    const emits = vi.fn()
    const props = reactive<TagProps>({
      icon: 'ignored_icon',
      iconClose: 'ignored_close',
      closable: true
    })

    const host = mountDesign(props, {
      emits,
      slots: {
        icon: () => h('svg', { class: 'custom-slot-icon' }),
        default: () => h('strong', { class: 'custom-slot-label' }, 'Custom Label'),
        close: (slotProps: unknown) => {
          const { close } = slotProps as { close: (event: MouseEvent) => void }
          return h('button', { type: 'button', class: 'custom-slot-close', onClick: close }, '×')
        }
      }
    })
    await nextTick()

    const root = host.firstElementChild as HTMLElement
    expect(root.querySelector('span.d1-tag__icon .custom-slot-icon')).not.toBeNull()
    expect(root.querySelector('.mock-icon')).toBeNull()
    expect(root.querySelector('.d1-tag__label .custom-slot-label')?.textContent).toBe('Custom Label')

    // Close slot uses span wrapper to prevent nested buttons
    const closeWrapper = root.querySelector('span.d1-tag__close')
    expect(closeWrapper).not.toBeNull()
    expect(root.querySelector('button.d1-tag__close')).toBeNull()

    const customButton = closeWrapper?.querySelector<HTMLButtonElement>('.custom-slot-close')
    expect(customButton).not.toBeNull()
    customButton?.click()
    expect(emits).toHaveBeenCalledTimes(1)
  })

  it('renders custom root tag and falls back to span for whitespace tag', async () => {
    const props = reactive<TagProps>({
      tag: 'div',
      label: 'Block'
    })

    const host = mountDesign(props)
    await nextTick()
    expect(host.firstElementChild?.tagName).toBe('DIV')

    props.tag = '   '
    await nextTick()
    expect(host.firstElementChild?.tagName).toBe('SPAN')
  })

  it('applies this.item.binds before external attrs so caller role and aria attributes override defaults', async () => {
    const props = reactive<TagProps>({
      label: 'Active',
      ariaLabel: 'Default label',
      closable: false
    })

    const host = mountDesign(props, {
      attrs: {
        'role': 'status',
        'aria-live': 'polite',
        'aria-label': 'Caller label',
        'class': 'extra-tag',
        'style': { marginTop: '2px' },
        'data-testid': 'override-tag'
      }
    })
    await nextTick()

    const root = host.firstElementChild as HTMLElement
    expect(root.getAttribute('role')).toBe('status')
    expect(root.getAttribute('aria-live')).toBe('polite')
    expect(root.getAttribute('aria-label')).toBe('Caller label')
    expect(root.classList.contains('d1-tag')).toBe(true)
    expect(root.classList.contains('extra-tag')).toBe(true)
    expect(root.style.marginTop).toBe('2px')
    expect(root.dataset.testid).toBe('override-tag')
  })

  it('supports ItemConstructor override and renders safely when icon component is absent', async () => {
    class CustomTag extends Tag {
      override get tag(): string {
        return 'article'
      }
    }

    const props = reactive<TagProps>({
      icon: 'star',
      iconClose: 'close',
      closable: true,
      label: 'Custom'
    })

    const host = mountDesign(props, {
      withIcon: false,
      ItemConstructor: CustomTag
    })
    await nextTick()

    const root = host.firstElementChild as HTMLElement
    expect(root.tagName).toBe('ARTICLE')
    expect(root.querySelector('.mock-icon')).toBeNull()
    expect(root.querySelector('button.d1-tag__close')).not.toBeNull()
    expect(root.querySelector('.d1-tag__label')?.textContent).toBe('Custom')
  })
})
