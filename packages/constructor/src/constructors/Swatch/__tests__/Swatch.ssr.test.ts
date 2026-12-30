// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import type { SwatchItem } from '../basicTypes'
import { TestSwatch } from './testComponents'

const ssrItems: SwatchItem[] = [
  { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
  { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
  { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true }
]

describe('Swatch (SSR)', () => {
  it('renders single, multiple, readonly, skeleton, and sanitized color states in Node without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    // Single color & split swatches with deterministic labelId
    const singleHtml = await renderToString(createSSRApp({
      render: () => h(TestSwatch, {
        label: 'Color',
        labelId: 'swatch-color-label',
        value: 'duotone',
        shape: 'circle',
        items: ssrItems
      })
    }))

    expect(singleHtml).toContain('id="swatch-color-label"')
    expect(singleHtml).toContain('role="radiogroup"')
    expect(singleHtml).toContain('aria-labelledby="swatch-color-label"')
    expect(singleHtml).not.toContain('aria-readonly')
    expect(singleHtml).toContain('Ocean / Sand')
    expect(singleHtml).toContain('--d1-swatch-sys-color:#1d4ed8')
    expect(singleHtml).toContain('--d1-swatch-sys-color-secondary:#f5deb3')
    expect(singleHtml).toContain('d1-swatch__swatchSecondary')
    expect(singleHtml).toContain('d1-swatch__check')
    expect(singleHtml).toContain('d1-swatch__strike')
    expect(singleHtml).toContain('aria-checked="true"')
    expect(singleHtml).toContain('tabindex="0"')
    expect(singleHtml).toContain('tabindex="-1"')
    expect(singleHtml).toContain('aria-label="Navy, Unavailable"')

    // Multiple text pill swatches with caption
    const multiHtml = await renderToString(createSSRApp({
      render: () => h(TestSwatch, {
        label: 'Pack weight',
        multiple: true,
        shape: 'pill',
        value: ['500g'],
        items: [
          { value: '250g', label: '250 g' },
          { value: '500g', label: '500 g', caption: 'Popular' }
        ]
      })
    }))

    expect(multiHtml).toContain('d1-swatch--multiple')
    expect(multiHtml).toContain('role="group"')
    expect(multiHtml).not.toContain('aria-readonly')
    expect(multiHtml).toContain('aria-pressed="true"')
    expect(multiHtml).toContain('aria-pressed="false"')
    expect(multiHtml).toContain('aria-label="500 g, Popular"')
    expect(multiHtml).toContain('d1-swatch__caption')

    // Readonly and skeleton states
    const readonlySkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestSwatch, {
        label: 'Finish',
        value: 'forest',
        readonly: true,
        isSkeleton: true,
        items: ssrItems
      })
    }))

    expect(readonlySkeletonHtml).toContain('aria-readonly="true"')
    expect(readonlySkeletonHtml).toContain('aria-disabled="true"')
    expect(readonlySkeletonHtml).toContain('d1-skeleton__text')
    expect(readonlySkeletonHtml).toContain('d1-skeleton__textVariant')
    expect(readonlySkeletonHtml).toContain('d1-skeleton__background')

    // SSR CSS injection defense: unsafe color payload must never reach style attribute
    const sanitizedHtml = await renderToString(createSSRApp({
      render: () => h(TestSwatch, {
        items: [
          {
            value: 'injected',
            label: 'Untrusted',
            color: 'red; background-image: url(https://evil.example/ssr.png)',
            colorSecondary: 'blue} * { color: red'
          },
          {
            value: 'safe',
            label: 'Safe',
            color: 'oklch(0.65 0.15 240)'
          }
        ]
      })
    }))

    expect(sanitizedHtml).not.toContain('evil.example')
    expect(sanitizedHtml).not.toContain('background-image')
    expect(sanitizedHtml).toContain('--d1-swatch-sys-color:oklch(0.65 0.15 240)')

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    warn.mockRestore()
    error.mockRestore()
  })

  it('produces deterministic markup for repeated renders and isolates SSR requests via ServerStorage', async () => {
    const firstStorage: Record<string, unknown> = {}
    const secondStorage: Record<string, unknown> = {}
    const renderProps = {
      label: 'Color',
      labelId: 'deterministic-swatch',
      value: 'forest',
      items: ssrItems
    }

    ServerStorage.init(() => firstStorage)
    const firstRender = await renderToString(createSSRApp({
      render: () => h(TestSwatch, { ...renderProps, textUnavailable: 'Out of stock' })
    }))
    const repeatedFirstRender = await renderToString(createSSRApp({
      render: () => h(TestSwatch, { ...renderProps, textUnavailable: 'Out of stock' })
    }))

    ServerStorage.init(() => secondStorage)
    const secondRender = await renderToString(createSSRApp({
      render: () => h(TestSwatch, renderProps)
    }))

    expect(firstRender).toBe(repeatedFirstRender)
    expect(firstRender).toContain('Navy, Out of stock')
    expect(secondRender).toContain('Navy, Unavailable')
    expect(secondRender).not.toContain('Out of stock')
  })
})
