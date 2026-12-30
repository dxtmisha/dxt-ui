// @vitest-environment jsdom
import { createApp, createSSRApp, defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ComponentStorage } from '../../../classes/ComponentStorage'
import type { ConstrItem } from '../../../types/constructorTypes'

import ComponentStorageOutlet from '../ComponentStorageOutlet.vue'

import type { ComponentStorageOutletExpose } from '../types'

function clearComponentStorage(): void {
  ;(ComponentStorage.getItem() as unknown as { items: Map<string, unknown> }).items.clear()
}

const mountedCleanups: Array<() => void> = []

describe('ComponentStorageOutlet', () => {
  beforeEach(() => {
    clearComponentStorage()
  })

  afterEach(() => {
    while (mountedCleanups.length > 0) {
      mountedCleanups.pop()?.()
    }
    clearComponentStorage()
    vi.restoreAllMocks()
  })

  it('resolves registered component from ComponentStorage, merges props/attrs/classes/styles/events, and exposes getElement()', () => {
    const onClickStorage = vi.fn()
    const onClickProps = vi.fn()
    const onClickAttrs = vi.fn()

    const ActionButton = defineComponent({
      name: 'ActionButton',
      props: {
        label: { type: String, default: '' },
        disabled: { type: Boolean, default: false }
      },
      setup(buttonProps, { expose }) {
        expose({
          getLabel: () => buttonProps.label
        })

        return () => h('button', {
          class: 'action-button',
          disabled: buttonProps.disabled
        }, buttonProps.label)
      }
    })

    ComponentStorage.add('outlet-button', ActionButton, {
      label: 'Default',
      disabled: false,
      class: 'storage-class',
      style: { '--storage-gap': '4px' },
      onClick: onClickStorage
    })

    const outletRef = ref<ComponentStorageOutletExpose>()
    const host = document.createElement('div')
    document.body.appendChild(host)

    const app = createApp({
      setup() {
        return () => h(ComponentStorageOutlet, {
          'ref': outletRef,
          'name': 'outlet-button',
          'props': {
            label: 'Save',
            class: 'props-class',
            style: { '--props-pad': '8px' },
            onClick: onClickProps
          },
          'id': 'save-btn',
          'data-role': 'submit',
          'class': 'attrs-class',
          'style': { '--attrs-border': '1px' },
          'onClick': onClickAttrs
        })
      }
    })

    app.mount(host)
    mountedCleanups.push(() => {
      app.unmount()
      host.remove()
    })

    const button = host.querySelector<HTMLButtonElement>('button.action-button')!
    expect(button).not.toBeNull()
    expect(button.id).toBe('save-btn')
    expect(button.getAttribute('data-role')).toBe('submit')
    expect(button.classList.contains('storage-class')).toBe(true)
    expect(button.classList.contains('props-class')).toBe(true)
    expect(button.classList.contains('attrs-class')).toBe(true)
    expect(button.style.getPropertyValue('--storage-gap')).toBe('4px')
    expect(button.style.getPropertyValue('--props-pad')).toBe('8px')
    expect(button.style.getPropertyValue('--attrs-border')).toBe('1px')
    expect(button.textContent).toBe('Save')

    button.click()
    expect(onClickAttrs).toHaveBeenCalledTimes(1)
    expect(onClickProps).toHaveBeenCalledTimes(1)
    expect(onClickStorage).not.toHaveBeenCalled()

    const instance = outletRef.value?.getElement<{ getLabel: () => string }>()
    expect(instance?.getLabel()).toBe('Save')
  })

  it('updates merged props and attrs reactively and handles empty name, missing default slot, and getElement() across fallback transitions', async () => {
    const DynamicBox = defineComponent({
      name: 'DynamicBox',
      props: {
        title: { type: String, default: 'Initial' }
      },
      setup(boxProps) {
        return () => h('div', { class: 'dynamic-box' }, boxProps.title)
      }
    })

    ComponentStorage.add('dynamic-box', DynamicBox, { title: 'Stored' })

    const outletRef = ref<ComponentStorageOutletExpose>()
    const currentName = ref<string | undefined>('dynamic-box')
    const currentTitle = ref('First')
    const currentDataState = ref('open')
    const host = document.createElement('div')
    document.body.appendChild(host)

    const app = createApp({
      setup() {
        return () => h(ComponentStorageOutlet, {
          'ref': outletRef,
          'name': currentName.value,
          'props': { title: currentTitle.value },
          'data-state': currentDataState.value
        })
      }
    })

    app.mount(host)
    mountedCleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(host.querySelector('.dynamic-box')?.textContent).toBe('First')
    expect(host.querySelector('.dynamic-box')?.getAttribute('data-state')).toBe('open')
    expect(outletRef.value?.getElement()).toBeDefined()

    // Reactive update of props.props and attrs
    currentTitle.value = 'Updated'
    currentDataState.value = 'closed'
    await nextTick()
    expect(host.querySelector('.dynamic-box')?.textContent).toBe('Updated')
    expect(host.querySelector('.dynamic-box')?.getAttribute('data-state')).toBe('closed')

    // Empty string name falls back cleanly without default slot and getElement() returns undefined
    currentName.value = ''
    await nextTick()
    expect(host.querySelector('.dynamic-box')).toBeNull()
    expect(host.textContent).toBe('')
    expect(outletRef.value?.getElement()).toBeUndefined()

    // Restoring registered name re-mounts component and restores getElement()
    currentName.value = 'dynamic-box'
    await nextTick()
    expect(host.querySelector('.dynamic-box')?.textContent).toBe('Updated')
    expect(outletRef.value?.getElement()).toBeDefined()
  })

  it('forwards default, named, and scoped slots and falls back to default slot when unregistered or name omitted', async () => {
    const CardPanel = defineComponent({
      name: 'CardPanel',
      setup(_cardProps, { slots }) {
        return () => h('section', { class: 'card-panel' }, [
          slots.header ? h('header', slots.header({ title: 'Outlet Header' })) : null,
          h('div', { class: 'card-body' }, slots.default?.({ count: 3 })),
          slots.footer ? h('footer', slots.footer()) : null
        ])
      }
    })

    ComponentStorage.add('outlet-card', CardPanel)

    const currentName = ref<string | undefined>('outlet-card')
    const showFooter = ref(false)
    const host = document.createElement('div')
    document.body.appendChild(host)

    const app = createApp({
      setup() {
        return () => h(
          ComponentStorageOutlet,
          { name: currentName.value },
          showFooter.value
            ? {
                header: (slotProps: ConstrItem) => h('h2', String(slotProps.title)),
                default: (slotProps: ConstrItem) => h('p', `Count: ${String(slotProps?.count ?? 'fallback')}`),
                footer: () => h('small', 'Footer text')
              }
            : {
                header: (slotProps: ConstrItem) => h('h2', String(slotProps.title)),
                default: (slotProps: ConstrItem) => h('p', `Count: ${String(slotProps?.count ?? 'fallback')}`)
              }
        )
      }
    })

    app.mount(host)
    mountedCleanups.push(() => {
      app.unmount()
      host.remove()
    })

    expect(host.querySelector('h2')?.textContent).toBe('Outlet Header')
    expect(host.querySelector('.card-body p')?.textContent).toBe('Count: 3')
    expect(host.querySelector('footer')).toBeNull()

    showFooter.value = true
    await nextTick()
    expect(host.querySelector('footer small')?.textContent).toBe('Footer text')

    // Unregistered name renders default slot fallback without wrapper
    currentName.value = 'missing-component'
    await nextTick()
    expect(host.querySelector('.card-panel')).toBeNull()
    expect(host.querySelector('p')?.textContent).toBe('Count: fallback')

    // Omitted name also renders default slot fallback
    currentName.value = undefined
    await nextTick()
    expect(host.querySelector('p')?.textContent).toBe('Count: fallback')
  })

  it('renders cleanly during SSR with renderToString (registered and fallback states)', async () => {
    const SsrBadge = defineComponent({
      name: 'SsrBadge',
      props: {
        text: { type: String, default: '' }
      },
      setup(badgeProps) {
        return () => h('span', { class: 'ssr-badge' }, badgeProps.text)
      }
    })

    ComponentStorage.add('ssr-badge', SsrBadge, { text: 'SSR Default' })

    const registeredApp = createSSRApp({
      render: () => h(ComponentStorageOutlet, {
        name: 'ssr-badge',
        props: { text: 'SSR Ready' }
      })
    })
    const registeredHtml = await renderToString(registeredApp)
    expect(registeredHtml).toContain('<span class="ssr-badge">SSR Ready</span>')

    const fallbackApp = createSSRApp({
      render: () => h(ComponentStorageOutlet, { name: 'unknown-ssr' }, {
        default: () => h('em', 'SSR Fallback')
      })
    })
    const fallbackHtml = await renderToString(fallbackApp)
    expect(fallbackHtml).toContain('<em>SSR Fallback</em>')
  })
})
