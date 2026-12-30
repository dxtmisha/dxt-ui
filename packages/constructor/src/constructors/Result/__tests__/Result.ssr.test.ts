// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { Result } from '../Result'
import { defaultsResult, type ResultProps } from '../props'
import { TestResult } from './testComponents'

describe('Result (SSR)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('evaluates Result orchestrator and renders all variants in Node without browser globals or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    // Orchestrator execution in pure Node effectScope
    const scope = effectScope()
    const props = reactive<ResultProps>({
      ...defaultsResult,
      status: 'error',
      label: 'Server failure',
      labelId: 'ssr-error-label',
      description: 'Please retry',
      descriptionId: 'ssr-error-desc',
      bordered: true,
      isSkeleton: true
    })
    const instance = scope.run(() => new Result(
      props,
      ref<HTMLDivElement | undefined>(undefined),
      new DesignName('d1.result')
    ))!

    expect(instance.aria).toEqual({
      'role': 'alert',
      'aria-live': 'assertive',
      'aria-atomic': 'true',
      'aria-labelledby': 'ssr-error-label',
      'aria-describedby': 'ssr-error-desc'
    })
    expect(instance.classes).toEqual({ 'd1-skeleton__border': true })
    scope.stop()

    // Full component SSR HTML rendering across statuses, slots, media, actions, and skeleton
    const successHtml = await renderToString(createSSRApp({
      render: () => h(
        TestResult,
        {
          status: 'success',
          bordered: true,
          compact: true,
          label: 'Order confirmed',
          labelId: 'ssr-order-label',
          subtitle: 'Order #2026-4812',
          description: 'Confirmation sent to email.',
          descriptionId: 'ssr-order-desc',
          actionsList: [{ label: 'Track order' }],
          actionsSecondary: [{ label: 'Back' }]
        },
        {
          default: () => h('div', { class: 'ssr-extra' }, 'Total paid: $47.40')
        }
      )
    }))

    expect(successHtml).toContain('d1-result--status--success')
    expect(successHtml).toContain('d1-result--bordered')
    expect(successHtml).toContain('d1-result--compact')
    expect(successHtml).toContain('role="status"')
    expect(successHtml).toContain('aria-live="polite"')
    expect(successHtml).toContain('aria-atomic="true"')
    expect(successHtml).toContain('aria-labelledby="ssr-order-label"')
    expect(successHtml).toContain('aria-describedby="ssr-order-desc"')
    expect(successHtml).toContain('id="ssr-order-label"')
    expect(successHtml).toContain('id="ssr-order-desc"')
    expect(successHtml).toContain('Order confirmed')
    expect(successHtml).toContain('Order #2026-4812')
    expect(successHtml).toContain('Confirmation sent to email.')
    expect(successHtml).toContain('data-icon="check_circle"')
    expect(successHtml).toContain('data-align="right"')
    expect(successHtml).toContain('Track order')
    expect(successHtml).toContain('Back')
    expect(successHtml.match(/ssr-extra/g)).toHaveLength(1)

    const errorSkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestResult, {
        status: 'error',
        bordered: true,
        isSkeleton: true,
        label: 'Payment failed',
        subtitle: 'Code 402',
        description: 'Card was declined.',
        actionsList: [{ label: 'Try again' }],
        actionsAttrs: { buttonAttrs: { primary: true } }
      })
    }))

    expect(errorSkeletonHtml).toContain('role="alert"')
    expect(errorSkeletonHtml).toContain('aria-live="assertive"')
    expect(errorSkeletonHtml).toContain('d1-skeleton__border')
    expect(errorSkeletonHtml).toContain('d1-skeleton__background')
    expect(errorSkeletonHtml).toContain('d1-skeleton__text')
    expect(errorSkeletonHtml).toContain('d1-skeleton__textVariant')
    expect(errorSkeletonHtml).toContain('data-skeleton="true"')
    expect(errorSkeletonHtml).toContain('data-primary="true"')

    const imageHtml = await renderToString(createSSRApp({
      render: () => h(TestResult, {
        status: 'empty',
        image: 'https://example.com/empty.svg',
        label: 'Nothing here'
      })
    }))

    expect(imageHtml).toContain('d1-result__image')
    expect(imageHtml).toContain('data-value="https://example.com/empty.svg"')
    expect(imageHtml).not.toContain('data-icon=')

    const autoIdHtml = await renderToString(createSSRApp({
      render: () => h(TestResult, {
        status: 'info',
        label: 'Auto linked heading',
        description: 'Auto linked description'
      })
    }))

    const labelledByMatch = autoIdHtml.match(/aria-labelledby="([^"]+)"/)
    const describedByMatch = autoIdHtml.match(/aria-describedby="([^"]+)"/)
    expect(labelledByMatch?.[1]).toBeTruthy()
    expect(describedByMatch?.[1]).toBeTruthy()
    expect(autoIdHtml).toContain(`id="${labelledByMatch?.[1]}"`)
    expect(autoIdHtml).toContain(`id="${describedByMatch?.[1]}"`)

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('produces deterministic HTML with explicit IDs and isolates separate SSR requests', async () => {
    const firstStorage: Record<string, unknown> = {}
    const secondStorage: Record<string, unknown> = {}

    const renderFixed = () => renderToString(createSSRApp({
      render: () => h(TestResult, {
        status: 'warning',
        label: 'Low stock',
        labelId: 'deterministic-label',
        description: 'Only 1 left',
        descriptionId: 'deterministic-desc'
      })
    }))

    ServerStorage.init(() => firstStorage)
    const firstDeterministic = await renderFixed()
    const secondDeterministic = await renderFixed()
    expect(firstDeterministic).toBe(secondDeterministic)

    ServerStorage.init(() => firstStorage)
    const requestOneHtml = await renderToString(createSSRApp({
      render: () => h(
        TestResult,
        { status: 'success', label: 'Tenant A order' },
        { default: () => h('span', 'Secret A') }
      )
    }))

    ServerStorage.init(() => secondStorage)
    const requestTwoHtml = await renderToString(createSSRApp({
      render: () => h(
        TestResult,
        { status: 'error', label: 'Tenant B error' },
        { default: () => h('span', 'Secret B') }
      )
    }))

    expect(requestOneHtml).toContain('Tenant A order')
    expect(requestOneHtml).toContain('Secret A')
    expect(requestOneHtml).not.toContain('Tenant B error')
    expect(requestOneHtml).not.toContain('Secret B')

    expect(requestTwoHtml).toContain('Tenant B error')
    expect(requestTwoHtml).toContain('Secret B')
    expect(requestTwoHtml).not.toContain('Tenant A order')
    expect(requestTwoHtml).not.toContain('Secret A')
  })
})
