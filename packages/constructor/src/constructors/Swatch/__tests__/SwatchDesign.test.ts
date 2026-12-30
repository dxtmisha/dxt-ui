// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import type { SwatchItem, SwatchSlotData } from '../basicTypes'
import type { SwatchExpose } from '../types'
import { TestSwatch, TestSwatchWithoutIcon } from './testComponents'

describe('SwatchDesign', () => {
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
  })

  it('renders color, dual-color split, image, text pill, strike overlay, check icon via getBind, and expose API', async () => {
    const exposed = ref<SwatchExpose & { elementHtml?: HTMLDivElement }>()
    const items: SwatchItem[] = [
      { value: 'olive', label: 'Olive', color: '#556b2f' },
      { value: 'split', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
      { value: 'photo', label: 'Linen', image: '/textures/linen.webp' },
      { value: '500g', label: '500 g', caption: '0' },
      { value: 'soldout', label: 'Navy', color: '#1b365d', outOfStock: true }
    ]

    const host = mountComponent(() => h(TestSwatch, {
      ref: exposed,
      label: 'Variant',
      value: 'split',
      shape: 'pill',
      iconCheck: { icon: 'done', turn: true },
      iconAttrs: { size: 'sm' },
      imageAttrs: { lazy: true },
      items
    }))

    // Root ref & classes
    expect(exposed.value?.elementHtml).toBeInstanceOf(HTMLDivElement)
    expect(exposed.value?.getValue()).toBe('split')
    expect(host.querySelector('.d1-swatch--shape--pill')).not.toBeNull()

    // Header label + selectedLabel
    const labelElement = host.querySelector('.d1-swatch__label')
    const listElement = host.querySelector('.d1-swatch__list')
    expect(labelElement?.textContent).toBe('Variant')
    expect(listElement?.getAttribute('aria-labelledby')).toBe(labelElement?.id)
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Ocean / Sand')

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    expect(buttons.length).toBe(5)

    // Color swatch
    expect(buttons[0]?.classList.contains('d1-swatch--visual')).toBe(true)
    expect(buttons[0]?.style.getPropertyValue('--d1-swatch-sys-color')).toBe('#556b2f')
    expect(buttons[0]?.querySelector('.d1-swatch__check')).toBeNull()

    // Dual-color split swatch + selected check icon rendered via getBind with iconAttrs
    expect(buttons[1]?.classList.contains('d1-swatch--split')).toBe(true)
    expect(buttons[1]?.classList.contains('d1-swatch--selected')).toBe(true)
    expect(buttons[1]?.style.getPropertyValue('--d1-swatch-sys-color-secondary')).toBe('#f5deb3')
    const secondaryLayer = buttons[1]?.querySelector('.d1-swatch__swatchSecondary')
    expect(secondaryLayer?.getAttribute('aria-hidden')).toBe('true')
    const checkWrapper = buttons[1]?.querySelector('.d1-swatch__check')
    expect(checkWrapper?.getAttribute('aria-hidden')).toBe('true')
    const mockIcon = checkWrapper?.querySelector<HTMLElement>('.mock-icon')
    expect(mockIcon?.dataset.icon).toBe('done')
    expect(mockIcon?.dataset.turn).toBe('true')
    expect(mockIcon?.dataset.size).toBe('sm')

    // Image swatch with alt="" and imageAttrs
    const mockImage = buttons[2]?.querySelector<HTMLImageElement>('.d1-swatch__image')
    expect(mockImage).not.toBeNull()
    expect(mockImage?.getAttribute('src')).toBe('/textures/linen.webp')
    expect(mockImage?.getAttribute('alt')).toBe('')
    expect(mockImage?.dataset.lazy).toBe('true')

    // Text pill swatch with falsy-looking '0' caption preserved
    expect(buttons[3]?.classList.contains('d1-swatch--visual')).toBe(false)
    expect(buttons[3]?.querySelector('.d1-swatch__text')?.textContent).toContain('500 g')
    expect(buttons[3]?.querySelector('.d1-swatch__caption')?.textContent).toBe('0')

    // Out-of-stock diagonal strike overlay with aria-hidden="true"
    const strikeOverlay = buttons[4]?.querySelector('.d1-swatch__strike')
    expect(strikeOverlay?.getAttribute('aria-hidden')).toBe('true')

    // Exposed select() and clear() update rendered DOM
    expect(exposed.value?.select('olive')).toBe('olive')
    await nextTick()
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Olive')
    expect(buttons[0]?.querySelector('.d1-swatch__check')).not.toBeNull()
    expect(buttons[1]?.querySelector('.d1-swatch__check')).toBeNull()

    exposed.value?.clear()
    await nextTick()
    expect(exposed.value?.getValue()).toBeUndefined()
    expect(host.querySelector('.d1-swatch__selectedLabel')).toBeNull()
  })

  it('omits empty check wrapper when no icon component is registered or iconCheck is empty', () => {
    const items: SwatchItem[] = [{ value: 'red', label: 'Red', color: '#dc2626' }]

    const withoutIconHost = mountComponent(() => h(TestSwatchWithoutIcon, {
      value: 'red',
      items
    }))
    expect(withoutIconHost.querySelector('.d1-swatch__check')).toBeNull()

    const emptyIconCheckHost = mountComponent(() => h(TestSwatch, {
      value: 'red',
      iconCheck: '',
      items
    }))
    expect(emptyIconCheckHost.querySelector('.d1-swatch__check')).toBeNull()
  })

  it('renders #label, #item, and #default slots without duplicating #default inside header', async () => {
    const host = mountComponent(() => h(
      TestSwatch,
      {
        value: 's',
        items: [
          { value: 's', label: 'S' },
          { value: 'm', label: 'M' }
        ]
      },
      {
        label: () => h('strong', { class: 'custom-label-slot' }, 'Custom Size'),
        item: (slotData: SwatchSlotData) => h(
          'span',
          { 'class': 'custom-item-slot', 'data-selected': String(slotData.selected) },
          `${slotData.index}:${slotData.item.label}`
        ),
        default: () => h('p', { class: 'custom-default-slot' }, 'Size guide hint')
      }
    ))

    const header = host.querySelector('.d1-swatch__header')
    expect(header?.querySelector('.custom-label-slot')?.textContent).toBe('Custom Size')
    expect(header?.querySelector('.custom-default-slot')).toBeNull()
    expect(host.querySelectorAll('.custom-default-slot').length).toBe(1)

    const customItems = host.querySelectorAll<HTMLElement>('.custom-item-slot')
    expect(customItems.length).toBe(2)
    expect(customItems[0]?.textContent).toBe('0:S')
    expect(customItems[0]?.dataset.selected).toBe('true')
    expect(customItems[1]?.textContent).toBe('1:M')
    expect(customItems[1]?.dataset.selected).toBe('false')

    host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')[1]?.click()
    await nextTick()
    expect(host.querySelectorAll<HTMLElement>('.custom-item-slot')[1]?.dataset.selected).toBe('true')
  })

  it('applies structured skeleton classes on label, selectedLabel, and item buttons when isSkeleton is true', () => {
    const host = mountComponent(() => h(TestSwatch, {
      label: 'Color',
      value: '0',
      isSkeleton: true,
      items: [{ value: '0', label: '0', color: '#dc2626' }]
    }))

    expect(host.querySelector('.d1-swatch__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('0')
    expect(host.querySelector('.d1-swatch__selectedLabel')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-swatch__item')?.classList.contains('d1-skeleton__background')).toBe(true)
  })
})
