// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { SelectionCard } from '../SelectionCard'
import type { SelectionCardProps } from '../props'
import { TestSelectionCard, TestSelectionCardWithoutBadge } from './testComponents'

describe('SelectionCard (SSR)', () => {
  it('renders standalone, radio, checkbox, invalid, readonly, skeleton and fallback badge states deterministically in Node without browser globals', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const renderCard = () => renderToString(createSSRApp({
      render: () => h(TestSelectionCard, {
        value: true,
        label: 'Courier delivery',
        labelId: 'ssr-label',
        meta: '$4.90',
        badge: { label: 'Fast', palette: 'green' },
        description: 'Arrives tomorrow',
        descriptionId: 'ssr-desc',
        caption: 'Free returns',
        icon: 'local_shipping',
        indicatorPosition: 'end',
        invalid: true,
        isSkeleton: true
      })
    }))

    const firstRender = await renderCard()
    const secondRender = await renderCard()

    expect(firstRender).toBe(secondRender)
    expect(firstRender).toContain('<label')
    expect(firstRender).toContain('d1-selectionCard--selected')
    expect(firstRender).toContain('d1-selectionCard--multiple')
    expect(firstRender).toContain('d1-selectionCard--indicatorPosition--end')
    expect(firstRender).toContain('d1-selectionCard--invalid')
    expect(firstRender).toContain('d1-skeleton__border')
    expect(firstRender).toContain('d1-skeleton__text')
    expect(firstRender).toContain('d1-skeleton__textVariant')
    expect(firstRender).toContain('d1-skeleton__background')
    expect(firstRender).toContain('type="checkbox"')
    expect(firstRender).toContain('aria-invalid="true"')
    expect(firstRender).toContain('aria-labelledby="ssr-label"')
    expect(firstRender).toContain('aria-describedby="ssr-desc"')
    expect(firstRender).toContain('id="ssr-label"')
    expect(firstRender).toContain('id="ssr-desc"')
    expect(firstRender).toContain('Courier delivery')
    expect(firstRender).toContain('$4.90')
    expect(firstRender).toContain('Fast')

    const radioHtml = await renderToString(createSSRApp({
      render: () => h(TestSelectionCard, {
        name: 'shipping',
        valueVariant: 0,
        selected: 0,
        readonly: true,
        label: 'Free pickup'
      })
    }))
    expect(radioHtml).toContain('type="radio"')
    expect(radioHtml).toContain('value="0"')
    expect(radioHtml).toContain('checked')
    expect(radioHtml).toContain('d1-selectionCard--selected')
    expect(radioHtml).toContain('d1-selectionCard--readonly')
    expect(radioHtml).not.toContain('disabled')
    expect(radioHtml).not.toContain('aria-readonly')

    const multipleHtml = await renderToString(createSSRApp({
      render: () => h(TestSelectionCard, {
        multiple: true,
        disabled: true,
        valueVariant: 0,
        selected: [0, 'gift'],
        label: 'Disabled multi option'
      })
    }))
    expect(multipleHtml).toContain('type="checkbox"')
    expect(multipleHtml).toContain('value="0"')
    expect(multipleHtml).toContain('disabled')
    expect(multipleHtml).toContain('d1-selectionCard--selected')
    expect(multipleHtml).toContain('d1-selectionCard--multiple')
    expect(multipleHtml).toContain('d1-selectionCard--disabled')

    const fallbackBadgeHtml = await renderToString(createSSRApp({
      render: () => h(TestSelectionCardWithoutBadge, {
        label: 'Fallback badge card',
        badge: { label: 'Popular' }
      })
    }))
    expect(fallbackBadgeHtml).toContain('Popular')
    expect(fallbackBadgeHtml).not.toContain('[object Object]')
  })

  it('safely executes orchestrator methods and isolates state across SSR requests', async () => {
    const scope = effectScope()
    const props = reactive<SelectionCardProps>({
      value: true,
      label: 'SSR orchestrator'
    })
    const element = ref<HTMLLabelElement | undefined>(undefined)
    const instance = scope.run(() => new SelectionCard(props, element, new DesignName('d1.selectionCard')))!

    expect(() => instance.focus()).not.toThrow()
    expect(instance.i('state').isSelected()).toBe(true)
    scope.stop()

    const firstStorage: Record<string, unknown> = {}
    const secondStorage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => firstStorage)
    const firstRequestHtml = await renderToString(createSSRApp({
      render: () => h(TestSelectionCard, {
        name: 'plan',
        valueVariant: 'pro',
        selected: 'pro',
        label: 'Pro plan'
      })
    }))

    ServerStorage.reset()
    ServerStorage.init(() => secondStorage)
    const secondRequestHtml = await renderToString(createSSRApp({
      render: () => h(TestSelectionCard, {
        name: 'plan',
        valueVariant: 'pro',
        selected: 'starter',
        label: 'Pro plan'
      })
    }))

    expect(firstRequestHtml).toContain('d1-selectionCard--selected')
    expect(secondRequestHtml).not.toContain('d1-selectionCard--selected')
  })
})
