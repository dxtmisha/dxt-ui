// @vitest-environment node
import { AsyncLocalStorage } from 'node:async_hooks'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { TestSteps } from './testComponents'

describe('Steps (SSR)', () => {
  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders horizontal, clickable/linear, error, vertical/dot, readonly, disabled, skeleton, and empty states on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const items = [
      { label: 'Cart', caption: 'Step 1', description: '3 items' },
      { label: 'Delivery', description: 'Choose address' },
      { label: 'Payment' },
      { label: 'Done' }
    ]

    const defaultHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 1, items })
    }))
    expect(defaultHtml).toContain('<nav')
    expect(defaultHtml).toContain('aria-label="Navigation"')
    expect(defaultHtml).toContain('<ol')
    expect(defaultHtml).toContain('aria-current="step"')
    expect(defaultHtml).toContain('data-icon="check"')
    expect(defaultHtml).toContain(' (Completed)')
    expect(defaultHtml).toContain('d1-steps__connector')

    const clickableLinearHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 1, clickable: true, linear: true, items })
    }))
    expect(clickableLinearHtml).toContain('<button')
    expect(clickableLinearHtml).toContain('type="button"')
    expect(clickableLinearHtml).toContain('disabled')
    expect(clickableLinearHtml).toContain('d1-steps--clickable')

    const errorHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 1, status: 'error', items })
    }))
    expect(errorHtml).toContain('aria-invalid="true"')
    expect(errorHtml).toContain('data-icon="close"')
    expect(errorHtml).toContain(' (Error)')

    const verticalDotHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, {
        value: 1,
        direction: 'vertical',
        labelPlacement: 'vertical',
        dot: true,
        items
      })
    }))
    expect(verticalDotHtml).toContain('d1-steps--direction--vertical')
    expect(verticalDotHtml).toContain('d1-steps--labelPlacement--vertical')
    expect(verticalDotHtml).toContain('d1-steps--dot')
    expect(verticalDotHtml).not.toContain('d1-steps__number')

    const readonlyHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 0, clickable: true, readonly: true, items })
    }))
    expect(readonlyHtml).toContain('d1-steps--readonly')
    expect(readonlyHtml).toContain('aria-disabled="true"')
    expect(readonlyHtml).not.toContain('d1-steps--disabled')

    const disabledHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 0, clickable: true, disabled: true, items })
    }))
    expect(disabledHtml).toContain('d1-steps--disabled')
    expect(disabledHtml).not.toContain('aria-disabled="true"')

    const skeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { value: 0, isSkeleton: true, items })
    }))
    expect(skeletonHtml).toContain('d1-skeleton__background')
    expect(skeletonHtml).toContain('d1-skeleton__text')
    expect(skeletonHtml).toContain('d1-skeleton__textVariant')
    expect(skeletonHtml).toContain('d1-skeleton__border')

    const emptyHtml = await renderToString(createSSRApp({
      render: () => h(TestSteps, { items: [] })
    }))
    expect(emptyHtml).toContain('<ol')
    expect(emptyHtml).not.toContain('d1-steps__item')

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    warn.mockRestore()
    error.mockRestore()
  })

  it('produces deterministic HTML across identical renders', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const props = {
      value: 1,
      clickable: true,
      items: [
        { value: 0, label: 'Cart' },
        { value: 'delivery', label: 'Delivery', description: 'Address' },
        { label: 'Payment' }
      ]
    }

    const firstRender = await renderToString(createSSRApp({
      render: () => h(TestSteps, props)
    }))
    const secondRender = await renderToString(createSSRApp({
      render: () => h(TestSteps, props)
    }))

    expect(firstRender).toBe(secondRender)
  })

  it('isolates TextInclude navigation labels across concurrent SSR requests', async () => {
    const requestStorage = new AsyncLocalStorage<Record<string, unknown>>()
    ServerStorage.reset()
    ServerStorage.init(() => requestStorage.getStore())

    const [firstHtml, secondHtml] = await Promise.all([
      requestStorage.run({}, async () => {
        TextInclude.initText({ navigation: 'Checkout progress' })
        return renderToString(createSSRApp({
          render: () => h(TestSteps, { items: [{ label: 'Step 1' }] })
        }))
      }),
      requestStorage.run({}, async () => {
        return renderToString(createSSRApp({
          render: () => h(TestSteps, { items: [{ label: 'Step 1' }] })
        }))
      })
    ])

    expect(firstHtml).toContain('aria-label="Checkout progress"')
    expect(secondHtml).toContain('aria-label="Navigation"')
    expect(secondHtml).not.toContain('Checkout progress')
  })
})
