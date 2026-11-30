// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, h, ref, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignName, GeoRef } from '@dxtmisha/functional'

import { LabelNumberInclude } from '../LabelNumberInclude'
import { SkeletonInclude } from '../../constructors/Skeleton'
import type { LabelNumberProps } from '../../types/labelTypes'

function getHighlightText(nodes: VNode[]): unknown {
  const children = nodes[0]?.children as unknown as VNode[] | undefined
  return children?.[0]?.props?.innerHTML
}

describe('LabelNumberInclude', () => {
  const naming = new DesignName('d1.badge')

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should render numeric value when below labelMax and preserve return types', () => {
      const include = new LabelNumberInclude({ label: 50, labelMax: 100 }, naming)
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(getHighlightText(nodes)).toBe('50')
      expectTypeOf(include.is).toEqualTypeOf<boolean>()
      expectTypeOf(include.id).toEqualTypeOf<string>()
      expectTypeOf(nodes).toEqualTypeOf<VNode[]>()
    })

    it('should cap numeric value at labelMax with plus suffix', () => {
      const include = new LabelNumberInclude({ label: 150, labelMax: 100 }, naming)
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(getHighlightText(nodes)).toBe('100+')
    })

    it('should format numeric string labels and apply explicit locale formatting when enabled', () => {
      const include = new LabelNumberInclude(
        {
          label: '12500',
          labelMax: 10000,
          formatting: true,
          language: 'en-US'
        },
        naming
      )
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(getHighlightText(nodes)).toBe('10,000+')
    })

    it('should fall back to reactive GeoRef language when formatting is enabled without explicit language', () => {
      const locale = ref('en-US')
      const getLanguageSpy = vi.spyOn(GeoRef, 'getLanguage').mockReturnValue(computed(() => locale.value))

      const include = new LabelNumberInclude(
        {
          label: 12500,
          formatting: true
        },
        naming
      )

      expect(getHighlightText(include.render())).toBe('12,500')
      expect(getLanguageSpy).toHaveBeenCalled()

      locale.value = 'de-DE'
      expect(getHighlightText(include.render())).toBe('12.500')
    })

    it('should render original text when label is non-numeric', () => {
      const include = new LabelNumberInclude({ label: 'New' }, naming)
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(nodes[0].children).toEqual(['New'])
    })

    it('should render slot content alongside numeric label when default slot is provided', () => {
      const include = new LabelNumberInclude(
        { label: 42 },
        naming,
        undefined,
        { default: () => 'items' }
      )
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(nodes[0].children).toHaveLength(2)
    })
  })

  describe('Boundary values, zero/falsy traps, and limit thresholds', () => {
    it('should treat numeric 0 and string "0" as valid numbers through labelReplacing', () => {
      const numericZero = new LabelNumberInclude({ label: 0, labelMax: 99 }, naming)
      const nodesNumeric = numericZero.render()
      expect(nodesNumeric).toHaveLength(1)
      expect(getHighlightText(nodesNumeric)).toBe('0')

      const stringZero = new LabelNumberInclude({ label: '0', labelMax: 99 }, naming)
      const nodesString = stringZero.render()
      expect(nodesString).toHaveLength(1)
      expect(getHighlightText(nodesString)).toBe('0')
    })

    it('should cap positive values when labelMax is 0', () => {
      const include = new LabelNumberInclude({ label: 5, labelMax: 0 }, naming)
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(getHighlightText(nodes)).toBe('0+')
    })

    it('should handle exact labelMax boundary, labelMax + 1, negative numbers, and decimals', () => {
      const exact = new LabelNumberInclude({ label: 99, labelMax: 99 }, naming)
      expect(getHighlightText(exact.render())).toBe('99')

      const exceeded = new LabelNumberInclude({ label: 100, labelMax: 99 }, naming)
      expect(getHighlightText(exceeded.render())).toBe('99+')

      const negative = new LabelNumberInclude({ label: -5, labelMax: 10 }, naming)
      expect(getHighlightText(negative.render())).toBe('-5')

      const decimal = new LabelNumberInclude({ label: '12.5', labelMax: 100 }, naming)
      expect(getHighlightText(decimal.render())).toBe('12.5')
    })

    it('should bypass numeric formatting for non-finite numbers (NaN, Infinity)', () => {
      const nanInclude = new LabelNumberInclude({ label: Number.NaN, labelMax: 99 }, naming)
      expect(nanInclude.render()).toEqual([])

      const infinityInclude = new LabelNumberInclude({ label: Number.POSITIVE_INFINITY, labelMax: 99 }, naming)
      expect(infinityInclude.render()[0]?.children).toEqual([Number.POSITIVE_INFINITY])
    })
  })

  describe('Empty, nullish, reactive inputs, and lazy dependencies', () => {
    it('should return empty array for empty or undefined label', () => {
      expect(new LabelNumberInclude({}, naming).render()).toEqual([])
      expect(new LabelNumberInclude({ label: '' }, naming).render()).toEqual([])
      expect(new LabelNumberInclude({ label: undefined }, naming).render()).toEqual([])
    })

    it('should not query GeoRef.getLanguage when formatting is disabled', () => {
      const getLanguageSpy = vi.spyOn(GeoRef, 'getLanguage')

      const includeDefault = new LabelNumberInclude({ label: 42, labelMax: 99 }, naming)
      expect(getHighlightText(includeDefault.render())).toBe('42')

      const includeDisabled = new LabelNumberInclude({ label: 150, labelMax: 99, formatting: false }, naming)
      expect(getHighlightText(includeDisabled.render())).toBe('99+')

      expect(getLanguageSpy).not.toHaveBeenCalled()
    })

    it('should reactively update when props are passed as a ref or getter function', () => {
      const propsRef = ref<LabelNumberProps>({ label: 5, labelMax: 10 })
      const includeRef = new LabelNumberInclude(propsRef, naming)
      expect(getHighlightText(includeRef.render())).toBe('5')

      propsRef.value = { label: 25, labelMax: 10 }
      expect(getHighlightText(includeRef.render())).toBe('10+')

      const state = ref<LabelNumberProps>({ label: 3, labelMax: 5 })
      const includeGetter = new LabelNumberInclude(() => state.value, naming)
      expect(getHighlightText(includeGetter.render())).toBe('3')

      state.value = { label: 'New' }
      expect(includeGetter.render()[0]?.children).toEqual(['New'])
    })

    it('should apply skeleton classes lazily via getter callback and isolate instances', () => {
      const skeleton = new SkeletonInclude({ isSkeleton: true }, new DesignName('d1.badge'), ['classTextVariant'])
      const skeletonGetter = vi.fn(() => skeleton)

      const inactive = new LabelNumberInclude(
        { label: 10 },
        naming,
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      expect(inactive.render()[0]?.props?.class).not.toContain('d1-skeleton__textVariant')
      expect(skeletonGetter).not.toHaveBeenCalled()

      const active = new LabelNumberInclude(
        { label: 10, isSkeleton: true },
        naming,
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      expect(active.render()[0]?.props?.class).toContain('d1-skeleton__textVariant')
      expect(skeletonGetter).toHaveBeenCalledTimes(1)
      expect(inactive.id).not.toBe(active.id)
    })
  })

  describe('Security, multilingual Unicode, and SSR isomorphism', () => {
    it('should render non-numeric XSS payloads and multilingual Unicode as plain text without innerHTML', async () => {
      const xssPayload = '<img src=x onerror=alert(1)>'
      const xssInclude = new LabelNumberInclude({ label: xssPayload, labelMax: 99 }, naming)
      expect(xssInclude.render()[0]?.children).toEqual([xssPayload])

      const unicodeInclude = new LabelNumberInclude({ label: 'Новое • Mới 🇻🇳 🚀' }, naming)
      expect(unicodeInclude.render()[0]?.children).toEqual(['Новое • Mới 🇻🇳 🚀'])

      const SsrXssComponent = defineComponent({
        setup() {
          const include = new LabelNumberInclude(
            { label: xssPayload, labelId: 'ssr-xss-label' },
            naming
          )

          return () => h('div', include.render())
        }
      })

      const xssHtml = await renderToString(createSSRApp(SsrXssComponent))
      expect(xssHtml).toBe(
        '<div><span id="ssr-xss-label" class="d1-badge__label">&lt;img src=x onerror=alert(1)&gt;</span></div>'
      )
    })

    it('should render deterministic formatted numeric markup via SSR renderToString', async () => {
      const SsrNumberComponent = defineComponent({
        setup() {
          const include = new LabelNumberInclude(
            {
              label: 12500,
              labelMax: 9999,
              formatting: true,
              language: 'en-US',
              labelId: 'ssr-number-id'
            },
            naming
          )

          return () => h('div', { class: 'wrapper' }, include.render())
        }
      })

      const html = await renderToString(createSSRApp(SsrNumberComponent))
      expect(html).toBe(
        '<div class="wrapper"><span id="ssr-number-id" class="d1-badge__label"><span>9,999+</span></span></div>'
      )
    })
  })
})
