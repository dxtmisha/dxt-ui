// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref, shallowRef, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignName } from '@dxtmisha/functional'

import { PrefixInclude } from '../PrefixInclude'
import { SkeletonInclude } from '../../constructors/Skeleton'
import type { PrefixProps, PrefixSlots } from '../../types/prefixTypes'

describe('PrefixInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return correct is state, static is predicate, and preserve return types', () => {
      expect(PrefixInclude.is({ prefix: 'Pre' })).toBe(true)
      expect(PrefixInclude.is({}, { prefix: () => h('span', 'Slot') })).toBe(true)
      expect(PrefixInclude.is({})).toBe(false)
      expect(PrefixInclude.is(undefined, undefined)).toBe(false)

      const include = new PrefixInclude({ prefix: 'Pre' }, new DesignName('prefix'))
      expect(include.is).toBe(true)

      const includeEmpty = new PrefixInclude({}, new DesignName('prefix'))
      expect(includeEmpty.is).toBe(false)

      expectTypeOf(include.is).toEqualTypeOf<boolean>()
      expectTypeOf(include.id).toEqualTypeOf<string>()
      expectTypeOf(include.describedby).toEqualTypeOf<string>()
      expectTypeOf(include.render()).toEqualTypeOf<VNode[]>()
    })

    it('should return correct id and describedby with instance isolation', () => {
      const include = new PrefixInclude({ prefix: 'Pre', prefixId: 'pref-id' }, new DesignName('prefix'))
      expect(include.id).toBe('pref-id')
      expect(include.describedby).toBe('pref-id')

      const firstDefault = new PrefixInclude({ prefix: 'Pre' }, new DesignName('prefix'))
      const secondDefault = new PrefixInclude({ prefix: 'Pre' }, new DesignName('prefix'))
      expect(firstDefault.id).toBeTruthy()
      expect(firstDefault.describedby).toBe(firstDefault.id)
      expect(firstDefault.id).not.toBe(secondDefault.id)

      const includeEmpty = new PrefixInclude({}, new DesignName('prefix'))
      expect(includeEmpty.describedby).toBe('')
    })

    it('should render prefix correctly with props, slots, and lazy or direct skeleton', () => {
      const skeleton = new SkeletonInclude({ isSkeleton: true }, new DesignName('d1.field'), ['classText'])
      const skeletonGetter = vi.fn(() => skeleton)

      const includeInactive = new PrefixInclude(
        { prefix: 'Pre', prefixId: 'pref-id' },
        new DesignName('my.class'),
        { prefix: () => h('span', 'SlotPre') },
        skeletonGetter
      )
      const inactiveNodes = includeInactive.render()
      expect(inactiveNodes[0]?.props?.class).toBe('my-class__prefix')
      expect(skeletonGetter).not.toHaveBeenCalled()

      const include = new PrefixInclude(
        { prefix: 'Pre', prefixId: 'pref-id', isSkeleton: true },
        new DesignName('my.class'),
        { prefix: () => h('span', 'SlotPre') },
        skeletonGetter
      )
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe('div')
      expect(nodes[0]?.props).toEqual({
        'id': 'pref-id',
        'class': 'my-class__prefix d1-skeleton__text',
        'data-event-type': 'prefix',
        'key': 'div.prefix.pref-id'
      })
      expect(nodes[0]?.children).toHaveLength(2)
      expect(nodes[0]?.children).toContain('Pre')
      expect(skeletonGetter).toHaveBeenCalledTimes(1)

      const includeDirectSkeleton = new PrefixInclude(
        { prefix: 'Pre', isSkeleton: true },
        new DesignName('my.class'),
        undefined,
        skeleton
      )
      expect(includeDirectSkeleton.render()[0]?.props?.class).toBe('my-class__prefix d1-skeleton__text')

      const skeletonRef = shallowRef<SkeletonInclude | undefined>(skeleton)
      const includeRefSkeleton = new PrefixInclude(
        { prefix: 'Pre', isSkeleton: true },
        new DesignName('my.class'),
        undefined,
        skeletonRef
      )
      expect(includeRefSkeleton.render()[0]?.props?.class).toBe('my-class__prefix d1-skeleton__text')
    })

    it('should react to Vue ref and getter function props without mutating input objects', () => {
      const sourceProps: PrefixProps = { prefix: '' }
      const propsRef = ref<PrefixProps>(sourceProps)
      const includeRef = new PrefixInclude(propsRef, new DesignName('my.class'))

      expect(includeRef.is).toBe(false)
      expect(includeRef.render()).toEqual([])

      propsRef.value = { prefix: '+84', prefixId: 'ref-id' }
      expect(includeRef.is).toBe(true)
      expect(includeRef.describedby).toBe('ref-id')
      expect(includeRef.render()[0]?.children).toEqual(['+84'])
      expect(sourceProps).toEqual({ prefix: '' })

      const state = reactive({ prefix: undefined as string | number | undefined })
      const includeGetter = new PrefixInclude(() => ({ prefix: state.prefix }), new DesignName('my.class'))
      expect(includeGetter.is).toBe(false)
      state.prefix = 0
      expect(includeGetter.is).toBe(true)
      expect(includeGetter.render()[0]?.children).toEqual([0])
    })

    it('should render prefix from slot only when prefix prop is omitted', () => {
      const slotNode = h('span', 'VND')
      const include = new PrefixInclude(
        { prefixId: 'slot-only-id' },
        new DesignName('my.class'),
        { prefix: () => slotNode }
      )

      expect(include.is).toBe(true)
      expect(include.describedby).toBe('slot-only-id')

      const nodes = include.render()
      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.children).toEqual([slotNode])
    })
  })

  describe('Boundary values, zero/falsy traps, and slot guards', () => {
    it('should treat numeric 0 and string "0" as valid prefixes via isFilledOrNumber', () => {
      expect(PrefixInclude.is({ prefix: 0 })).toBe(true)
      expect(PrefixInclude.is({ prefix: '0' })).toBe(true)
      expect(PrefixInclude.is({ prefix: 1 })).toBe(true)

      const includeZero = new PrefixInclude({ prefix: 0, prefixId: 'zero-pref' }, new DesignName('my.class'))
      expect(includeZero.is).toBe(true)
      expect(includeZero.describedby).toBe('zero-pref')
      expect(includeZero.render()[0]?.children).toEqual([0])

      const includeStringZero = new PrefixInclude({ prefix: '0', prefixId: 'str-zero-pref' }, new DesignName('my.class'))
      expect(includeStringZero.is).toBe(true)
      expect(includeStringZero.render()[0]?.children).toEqual(['0'])
    })

    it('should treat empty string, whitespace-only string, and NaN as absent prefix', () => {
      expect(PrefixInclude.is({ prefix: '' })).toBe(false)
      expect(PrefixInclude.is({ prefix: '   \t\n  ' })).toBe(false)
      expect(PrefixInclude.is({ prefix: Number.NaN })).toBe(false)

      const includeEmpty = new PrefixInclude({ prefix: '' }, new DesignName('my.class'))
      expect(includeEmpty.is).toBe(false)
      expect(includeEmpty.describedby).toBe('')
      expect(includeEmpty.render()).toEqual([])

      const includeWhitespace = new PrefixInclude({ prefix: '   ' }, new DesignName('my.class'))
      expect(includeWhitespace.is).toBe(false)
      expect(includeWhitespace.render()).toEqual([])
    })

    it('should ignore non-function slot values safely without throwing', () => {
      const invalidSlots = { prefix: 'not-a-function' } as unknown as PrefixSlots
      expect(PrefixInclude.is({}, invalidSlots)).toBe(false)

      const include = new PrefixInclude({}, new DesignName('my.class'), invalidSlots)
      expect(include.is).toBe(false)
      expect(() => include.render()).not.toThrow()
      expect(include.render()).toEqual([])
    })
  })

  describe('Security, multilingual Unicode, and SSR isomorphism', () => {
    it('should handle Unicode, Cyrillic, Vietnamese, and escape XSS payloads in SSR', async () => {
      const unicodeInclude = new PrefixInclude({ prefix: '₫ / ₽ • Tiếng Việt 🚀' }, new DesignName('my.class'))
      expect(unicodeInclude.render()[0]?.children).toEqual(['₫ / ₽ • Tiếng Việt 🚀'])

      const SsrPrefixComponent = defineComponent({
        setup() {
          const include = new PrefixInclude(
            { prefix: '<script>alert(1)</script>', prefixId: 'ssr-prefix-id' },
            new DesignName('d1.field')
          )

          return () => h('div', { class: 'wrapper' }, include.render())
        }
      })

      const html = await renderToString(createSSRApp(SsrPrefixComponent))
      expect(html).toBe(
        '<div class="wrapper"><div id="ssr-prefix-id" class="d1-field__prefix" data-event-type="prefix">&lt;script&gt;alert(1)&lt;/script&gt;</div></div>'
      )
    })
  })
})
