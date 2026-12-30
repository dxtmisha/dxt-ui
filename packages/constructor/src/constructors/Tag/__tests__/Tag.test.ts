// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, reactive, ref } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import { TestTag } from './testComponents'

describe('Tag (Integration)', () => {
  const cleanups: (() => void)[] = []

  const mountComponent = (render: () => ReturnType<typeof h>) => {
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp({ render })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    TextInclude.initText({ close: 'Close' })
    vi.restoreAllMocks()
  })

  it('renders label prop (including numeric 0), labelId, default slot, dot indicator, and leading icon', () => {
    const host = mountComponent(() => h('div', [
      h(TestTag, {
        'label': 'In stock',
        'labelId': 'tag-stock-label',
        'dot': true,
        'icon': 'local_offer',
        'iconTurn': true,
        'iconDir': true,
        'iconPalette': true,
        'selected': true,
        'iconAttrs': { 'data-extra': 'icon-attr' },
        'data-testid': 'full-tag'
      }),
      h(TestTag, {
        'label': 0,
        'data-testid': 'zero-tag'
      }),
      h(TestTag, { 'data-testid': 'slotted-tag' }, {
        default: () => h('em', 'Slot content')
      })
    ]))

    const fullTag = host.querySelector<HTMLElement>('[data-testid="full-tag"]')
    expect(fullTag?.tagName).toBe('SPAN')
    expect(fullTag?.classList.contains('d1-tag')).toBe(true)
    expect(fullTag?.classList.contains('d1-tag--tonal')).toBe(true)
    expect(fullTag?.classList.contains('d1-tag--size--md')).toBe(true)
    expect(fullTag?.classList.contains('d1-tag--dot')).toBe(true)

    const indicator = fullTag?.querySelector('.d1-tag__indicator')
    expect(indicator).not.toBeNull()
    expect(indicator?.getAttribute('aria-hidden')).toBe('true')

    const icon = fullTag?.querySelector<HTMLElement>('.d1-tag__icon')
    expect(icon?.dataset.icon).toBe('local_offer')
    expect(icon?.dataset.turn).toBe('true')
    expect(icon?.dataset.dir).toBe('true')
    expect(icon?.dataset.palette).toBe('true')
    expect(icon?.dataset.active).toBe('true')
    expect(icon?.dataset.extra).toBe('icon-attr')

    const label = fullTag?.querySelector('.d1-tag__label')
    expect(label?.id).toBe('tag-stock-label')
    expect(label?.textContent).toBe('In stock')

    const zeroTag = host.querySelector<HTMLElement>('[data-testid="zero-tag"]')
    expect(zeroTag?.querySelector('.d1-tag__label')?.textContent).toBe('0')

    const slottedTag = host.querySelector<HTMLElement>('[data-testid="slotted-tag"]')
    expect(slottedTag?.querySelector('.d1-tag__label em')?.textContent).toBe('Slot content')
  })

  it('emits close with MouseEvent on close button click and stops event propagation', () => {
    const onClose = vi.fn()
    const onParentClick = vi.fn()

    const host = mountComponent(() => h(
      'div',
      { onClick: onParentClick },
      [
        h(TestTag, {
          closable: true,
          label: 'Organic',
          onClose
        })
      ]
    ))

    const closeButton = host.querySelector<HTMLButtonElement>('button.d1-tag__close')
    expect(closeButton).not.toBeNull()
    expect(closeButton?.getAttribute('aria-label')).toBe('Close')
    expect(closeButton?.querySelector<HTMLElement>('.mock-icon')?.dataset.icon).toBe('close')

    closeButton?.click()

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(onClose.mock.calls[0]?.[0]).toBeInstanceOf(MouseEvent)
    expect(onParentClick).not.toHaveBeenCalled()
  })

  it('supports custom #icon and #close slots and guards slot close callback on readonly/disabled', async () => {
    const onClose = vi.fn()
    const state = reactive({
      closable: true,
      disabled: false,
      readonly: false
    })

    const host = mountComponent(() => h(
      TestTag,
      {
        label: 'Custom slots',
        icon: 'ignored_icon',
        closable: state.closable,
        disabled: state.disabled,
        readonly: state.readonly,
        onClose
      },
      {
        icon: () => h('span', { class: 'custom-icon-content' }, '★'),
        close: ({ close }: { close: (event: MouseEvent) => void }) => h(
          'button',
          { type: 'button', class: 'custom-close-trigger', onClick: close },
          'Dismiss'
        )
      }
    ))

    expect(host.querySelector('span.d1-tag__icon .custom-icon-content')?.textContent).toBe('★')
    expect(host.querySelector('.mock-icon')).toBeNull()
    expect(host.querySelector('span.d1-tag__close')).not.toBeNull()

    const trigger = host.querySelector<HTMLButtonElement>('.custom-close-trigger')
    expect(trigger).not.toBeNull()

    trigger?.click()
    expect(onClose).toHaveBeenCalledTimes(1)

    state.readonly = true
    await nextTick()
    trigger?.click()
    expect(onClose).toHaveBeenCalledTimes(1)

    state.readonly = false
    state.disabled = true
    await nextTick()
    trigger?.click()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('blocks close emission in disabled and readonly states with proper accessibility attributes', () => {
    const onDisabledClose = vi.fn()
    const onReadonlyClose = vi.fn()

    const host = mountComponent(() => h('div', [
      h(TestTag, {
        'closable': true,
        'disabled': true,
        'label': 'Disabled',
        'data-testid': 'tag-disabled',
        'onClose': onDisabledClose
      }),
      h(TestTag, {
        'closable': true,
        'readonly': true,
        'label': 'Readonly',
        'data-testid': 'tag-readonly',
        'onClose': onReadonlyClose
      })
    ]))

    const disabledRoot = host.querySelector<HTMLElement>('[data-testid="tag-disabled"]')
    const disabledButton = disabledRoot?.querySelector<HTMLButtonElement>('button.d1-tag__close')
    expect(disabledRoot?.classList.contains('d1-tag--disabled')).toBe(true)
    expect(disabledRoot?.hasAttribute('aria-disabled')).toBe(false)
    expect(disabledButton?.disabled).toBe(true)
    expect(disabledButton?.hasAttribute('aria-disabled')).toBe(false)

    disabledButton?.click()
    expect(onDisabledClose).not.toHaveBeenCalled()

    const readonlyRoot = host.querySelector<HTMLElement>('[data-testid="tag-readonly"]')
    const readonlyButton = readonlyRoot?.querySelector<HTMLButtonElement>('button.d1-tag__close')
    expect(readonlyButton?.disabled).toBe(false)
    expect(readonlyButton?.getAttribute('aria-disabled')).toBe('true')

    readonlyButton?.click()
    expect(onReadonlyClose).not.toHaveBeenCalled()
  })

  it('assigns ARIA roles for ariaLabel and supports hide and textClose localization', () => {
    TextInclude.initText({ close: 'Remove item' })

    const host = mountComponent(() => h('div', [
      h(TestTag, {
        'dot': true,
        'ariaLabel': 'Online status',
        'data-testid': 'tag-img-role'
      }),
      h(TestTag, {
        'closable': true,
        'label': 'Filter',
        'ariaLabel': 'Active filter',
        'textClose': 'Clear filter',
        'data-testid': 'tag-group-role'
      }),
      h(TestTag, {
        'closable': true,
        'label': 'Default close text',
        'data-testid': 'tag-global-text'
      }),
      h(TestTag, {
        'tag': 'section',
        'ariaLabel': 'Promo section',
        'label': 'Promo',
        'data-testid': 'tag-semantic'
      }),
      h(TestTag, {
        'hide': true,
        'label': 'Hidden',
        'data-testid': 'tag-hide'
      })
    ]))

    const imgRoleTag = host.querySelector<HTMLElement>('[data-testid="tag-img-role"]')
    expect(imgRoleTag?.getAttribute('role')).toBe('img')
    expect(imgRoleTag?.getAttribute('aria-label')).toBe('Online status')

    const groupRoleTag = host.querySelector<HTMLElement>('[data-testid="tag-group-role"]')
    expect(groupRoleTag?.getAttribute('role')).toBe('group')
    expect(groupRoleTag?.getAttribute('aria-label')).toBe('Active filter')
    expect(groupRoleTag?.querySelector('button.d1-tag__close')?.getAttribute('aria-label')).toBe('Clear filter')

    const globalTextTag = host.querySelector<HTMLElement>('[data-testid="tag-global-text"]')
    expect(globalTextTag?.querySelector('button.d1-tag__close')?.getAttribute('aria-label')).toBe('Remove item')

    const semanticTag = host.querySelector<HTMLElement>('[data-testid="tag-semantic"]')
    expect(semanticTag?.tagName).toBe('SECTION')
    expect(semanticTag?.hasAttribute('role')).toBe(false)
    expect(semanticTag?.getAttribute('aria-label')).toBe('Promo section')

    const hiddenTag = host.querySelector<HTMLElement>('[data-testid="tag-hide"]')
    expect(hiddenTag?.classList.contains('d1-tag--hide')).toBe(true)
    expect(hiddenTag?.getAttribute('aria-hidden')).toBe('true')
  })

  it('applies size, roundedFull, tonal/primary/outline, palette, and skeleton classes', () => {
    const host = mountComponent(() => h('div', [
      h(TestTag, {
        'size': 'sm',
        'roundedFull': true,
        'primary': true,
        'palette': 'red',
        'label': 'Sale',
        'data-testid': 'tag-primary'
      }),
      h(TestTag, {
        'size': 'lg',
        'outline': true,
        'palette': 'emerald',
        'isSkeleton': true,
        'label': 'Loading',
        'data-testid': 'tag-outline-skeleton'
      })
    ]))

    const primaryTag = host.querySelector<HTMLElement>('[data-testid="tag-primary"]')
    expect(primaryTag?.classList.contains('d1-tag--size--sm')).toBe(true)
    expect(primaryTag?.classList.contains('d1-tag--roundedFull')).toBe(true)
    expect(primaryTag?.classList.contains('d1-tag--primary')).toBe(true)
    expect(primaryTag?.classList.contains('d1-tag--tonal')).toBe(false)
    expect(primaryTag?.classList.contains('d1-palette')).toBe(true)
    expect(primaryTag?.classList.contains('d1-palette--red')).toBe(true)

    const outlineTag = host.querySelector<HTMLElement>('[data-testid="tag-outline-skeleton"]')
    expect(outlineTag?.classList.contains('d1-tag--size--lg')).toBe(true)
    expect(outlineTag?.classList.contains('d1-tag--outline')).toBe(true)
    expect(outlineTag?.classList.contains('d1-tag--tonal')).toBe(false)
    expect(outlineTag?.classList.contains('d1-palette--emerald')).toBe(true)
    expect(outlineTag?.classList.contains('d1-skeleton__background')).toBe(true)
  })

  it('handles reactive prop updates cleanly across tag lifecycle', async () => {
    const state = reactive({
      label: 'Initial',
      dot: false,
      closable: false,
      icon: undefined as string | undefined,
      iconClose: 'close',
      disabled: false,
      readonly: false,
      isSkeleton: false,
      ariaLabel: 'Status tag' as string | undefined
    })
    const closeCount = ref(0)

    const host = mountComponent(() => h(TestTag, {
      ...state,
      onClose: () => {
        closeCount.value += 1
      }
    }))

    const root = host.firstElementChild as HTMLElement
    expect(root.querySelector('.d1-tag__label')?.textContent).toBe('Initial')
    expect(root.getAttribute('role')).toBe('img')
    expect(root.querySelector('.d1-tag__indicator')).toBeNull()
    expect(root.querySelector('button.d1-tag__close')).toBeNull()

    state.dot = true
    state.icon = 'eco'
    state.closable = true
    state.isSkeleton = true
    await nextTick()

    expect(root.getAttribute('role')).toBe('group')
    expect(root.querySelector('.d1-tag__indicator')).not.toBeNull()
    expect(root.querySelector<HTMLElement>(':scope > .d1-tag__icon')?.dataset.icon).toBe('eco')
    expect(root.classList.contains('d1-skeleton__background')).toBe(true)

    root.querySelector<HTMLButtonElement>('button.d1-tag__close')?.click()
    expect(closeCount.value).toBe(1)

    // Clearing iconClose hides close icon without leaving stale VNode
    state.iconClose = '   '
    await nextTick()
    expect(root.querySelector('button.d1-tag__close .mock-icon')).toBeNull()

    // Disabling blocks close, re-enabling allows it again
    state.readonly = true
    await nextTick()
    root.querySelector<HTMLButtonElement>('button.d1-tag__close')?.click()
    expect(closeCount.value).toBe(1)

    state.readonly = false
    state.isSkeleton = false
    state.closable = false
    state.ariaLabel = undefined
    await nextTick()

    expect(root.classList.contains('d1-skeleton__background')).toBe(false)
    expect(root.querySelector('button.d1-tag__close')).toBeNull()
    expect(root.hasAttribute('role')).toBe(false)
    expect(root.hasAttribute('aria-label')).toBe(false)
  })
})
