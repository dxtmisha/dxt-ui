// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestQuantity } from './testComponents'

describe('Quantity (SSR)', () => {
  it('renders collapsed, active, alwaysOpen and editable states on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const collapsedHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 0, language: 'en-US' })
    }))
    expect(collapsedHtml).toContain('Add to cart')
    expect(collapsedHtml).toContain('d1-quantity--collapsed')

    const activeRemoveHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 1, suffix: 'pcs', language: 'en-US' })
    }))
    expect(activeRemoveHtml).toContain('data-icon="delete"')
    expect(activeRemoveHtml).toContain('d1-quantity--remove')
    expect(activeRemoveHtml).toContain('pcs')

    const editableDecimalHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 2.5, editable: true, step: 0.5, max: 10, language: 'en-US' })
    }))
    expect(editableDecimalHtml).toContain('d1-quantity__mask')
    expect(editableDecimalHtml).toContain('role="spinbutton"')
    expect(editableDecimalHtml).toContain('inputmode="decimal"')
    expect(editableDecimalHtml).toContain('enterkeyhint="done"')
    expect(editableDecimalHtml).toContain('value="2.5"')
    expect(editableDecimalHtml).toContain('aria-valuemax="10"')

    const editableIntegerHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 3, editable: true, step: 1, max: 10, language: 'en-US' })
    }))
    expect(editableIntegerHtml).toContain('inputmode="numeric"')
    expect(editableIntegerHtml).toContain('pattern="[0-9]*"')
    expect(editableIntegerHtml).toContain('value="3"')

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    warn.mockRestore()
    error.mockRestore()
  })

  it('isolates text overrides across separate SSR requests', async () => {
    const firstStorage: Record<string, unknown> = {}
    const secondStorage: Record<string, unknown> = {}

    ServerStorage.init(() => firstStorage)
    const firstHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 0, textAddToCart: 'Buy milk' })
    }))

    ServerStorage.init(() => secondStorage)
    const secondHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 0 })
    }))

    expect(firstHtml).toContain('Buy milk')
    expect(secondHtml).toContain('Add to cart')
    expect(secondHtml).not.toContain('Buy milk')
  })

  it('renders skeleton classes on __value in active stepper mode and only on the add button when collapsed during SSR', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const collapsedSkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 0, isSkeleton: true, language: 'en-US' })
    }))
    expect(collapsedSkeletonHtml).toContain('data-skeleton="true"')
    expect(collapsedSkeletonHtml).toContain('d1-quantity__add')
    expect(collapsedSkeletonHtml).not.toContain('d1-skeleton__background')

    const activeSkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 2, isSkeleton: true, language: 'en-US' })
    }))
    expect(activeSkeletonHtml).not.toMatch(/<div[^>]*d1-skeleton__background/)
    expect(activeSkeletonHtml).toMatch(/<span[^>]*class="[^"]*d1-quantity__value[^"]*d1-skeleton__background[^"]*"/)
    expect(activeSkeletonHtml).toContain('data-skeleton="true"')

    const editableSkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestQuantity, { value: 2, editable: true, isSkeleton: true, language: 'en-US' })
    }))
    expect(editableSkeletonHtml).not.toMatch(/<div[^>]*d1-skeleton__background/)
    expect(editableSkeletonHtml).toMatch(/<label[^>]*class="[^"]*d1-quantity__value[^"]*d1-skeleton__background[^"]*"/)

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    warn.mockRestore()
    error.mockRestore()
  })
})
