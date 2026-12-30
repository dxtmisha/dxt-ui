// @vitest-environment node
import { AsyncLocalStorage } from 'node:async_hooks'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { Tag } from '../Tag'
import type { TagProps } from '../props'
import { TestTag } from './testComponents'

describe('Tag (SSR)', () => {
  afterEach(() => {
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  it('renders Tag orchestrator and TestTag variants on Node without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const scope = effectScope()
    scope.run(() => {
      const tag = new Tag(
        reactive<TagProps>({ closable: true, ariaLabel: 'Server tag', isSkeleton: true }),
        ref<HTMLElement>(),
        new DesignName('d1.tag')
      )

      expect(tag.tag).toBe('span')
      expect(tag.aria).toEqual({ 'role': 'group', 'aria-label': 'Server tag' })
      expect(tag.classes).toEqual({ 'd1-skeleton__background': true })
      expect(tag.getCloseBinds()['aria-label']).toBe('Close')
    })
    scope.stop()

    const defaultHtml = await renderToString(createSSRApp({
      render: () => h(TestTag, {
        label: 'In stock',
        labelId: 'ssr-tag-1',
        dot: true,
        palette: 'emerald'
      })
    }))
    expect(defaultHtml).toContain('d1-tag--tonal')
    expect(defaultHtml).toContain('d1-tag--dot')
    expect(defaultHtml).toContain('d1-palette--emerald')
    expect(defaultHtml).toContain('d1-tag__indicator')
    expect(defaultHtml).toContain('aria-hidden="true"')
    expect(defaultHtml).toContain('id="ssr-tag-1"')
    expect(defaultHtml).toContain('In stock')

    const closableHtml = await renderToString(createSSRApp({
      render: () => h(TestTag, {
        label: 'Organic',
        labelId: 'ssr-tag-2',
        icon: 'eco',
        closable: true,
        ariaLabel: 'Organic filter',
        primary: true,
        size: 'lg',
        roundedFull: true
      })
    }))
    expect(closableHtml).toContain('role="group"')
    expect(closableHtml).toContain('aria-label="Organic filter"')
    expect(closableHtml).toContain('d1-tag--primary')
    expect(closableHtml).toContain('d1-tag--size--lg')
    expect(closableHtml).toContain('d1-tag--roundedFull')
    expect(closableHtml).toContain('data-icon="eco"')
    expect(closableHtml).toContain('<button')
    expect(closableHtml).toContain('type="button"')
    expect(closableHtml).toContain('aria-label="Close"')

    const readonlyAndSkeletonHtml = await renderToString(createSSRApp({
      render: () => h(TestTag, {
        label: 'Readonly',
        labelId: 'ssr-tag-3',
        closable: true,
        readonly: true,
        isSkeleton: true,
        tag: 'div'
      })
    }))
    expect(readonlyAndSkeletonHtml.startsWith('<div ')).toBe(true)
    expect(readonlyAndSkeletonHtml).toContain('aria-disabled="true"')
    expect(readonlyAndSkeletonHtml).toContain('d1-skeleton__background')

    const hiddenHtml = await renderToString(createSSRApp({
      render: () => h(TestTag, {
        label: 'Hidden',
        labelId: 'ssr-tag-4',
        hide: true
      })
    }))
    expect(hiddenHtml).toContain('d1-tag--hide')
    expect(hiddenHtml).toContain('aria-hidden="true"')

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('produces deterministic HTML across repeated server renders', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const renderOnce = () => renderToString(createSSRApp({
      render: () => h(TestTag, {
        label: 'Deterministic',
        labelId: 'ssr-stable-id',
        dot: true,
        icon: 'star',
        closable: true,
        ariaLabel: 'Featured tag'
      })
    }))

    const firstHtml = await renderOnce()
    const secondHtml = await renderOnce()

    expect(firstHtml).toBe(secondHtml)
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('isolates TextInclude overrides across separate concurrent SSR requests', async () => {
    const requestStorage = new AsyncLocalStorage<Record<string, unknown>>()
    ServerStorage.init(() => requestStorage.getStore())

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const [firstHtml, secondHtml] = await Promise.all([
      requestStorage.run({}, async () => {
        TextInclude.initText({ close: 'Закрыть' })
        return renderToString(createSSRApp({
          render: () => h(TestTag, { label: 'Ru', labelId: 'ssr-ru', closable: true })
        }))
      }),
      requestStorage.run({}, async () => {
        return renderToString(createSSRApp({
          render: () => h(TestTag, { label: 'En', labelId: 'ssr-en', closable: true })
        }))
      })
    ])

    expect(firstHtml).toContain('aria-label="Закрыть"')
    expect(secondHtml).toContain('aria-label="Close"')
    expect(secondHtml).not.toContain('Закрыть')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})
