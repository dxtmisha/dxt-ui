// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref, shallowRef, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignName } from '@dxtmisha/functional'

import { SuffixInclude } from '../SuffixInclude'
import { SkeletonInclude } from '../../constructors/Skeleton'
import type { SuffixProps, SuffixSlots } from '../../types/suffixTypes'

describe('SuffixInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return correct is state, static is predicate, and preserve return types', () => {
      expect(SuffixInclude.is({ suffix: 'Suf' })).toBe(true)
      expect(SuffixInclude.is({}, { suffix: () => h('span', 'Slot') })).toBe(true)
      expect(SuffixInclude.is({})).toBe(false)
      expect(SuffixInclude.is(undefined, undefined)).toBe(false)

      const include = new SuffixInclude({ suffix: 'Suf' }, new DesignName('suffix'))
      expect(include.is).toBe(true)

      const includeEmpty = new SuffixInclude({}, new DesignName('suffix'))
      expect(includeEmpty.is).toBe(false)

      expectTypeOf(include.is).toEqualTypeOf<boolean>()
      expectTypeOf(include.id).toEqualTypeOf<string>()
      expectTypeOf(include.describedby).toEqualTypeOf<string>()
      expectTypeOf(include.render()).toEqualTypeOf<VNode[]>()
    })

    it('should return correct id and describedby with instance isolation', () => {
      const include = new SuffixInclude({ suffix: 'Suf', suffixId: 'suf-id' }, new DesignName('suffix'))
      expect(include.id).toBe('suf-id')
      expect(include.describedby).toBe('suf-id')

      const firstDefault = new SuffixInclude({ suffix: 'Suf' }, new DesignName('suffix'))
      const secondDefault = new SuffixInclude({ suffix: 'Suf' }, new DesignName('suffix'))
      expect(firstDefault.id).toBeTruthy()
      expect(firstDefault.describedby).toBe(firstDefault.id)
      expect(firstDefault.id).not.toBe(secondDefault.id)

      const includeEmpty = new SuffixInclude({}, new DesignName('suffix'))
      expect(includeEmpty.describedby).toBe('')
    })

    it('should render suffix correctly with props, slots, and lazy, ref, or direct skeleton', () => {
      const skeleton = new SkeletonInclude({ isSkeleton: true }, new DesignName('d1.field'), ['classText'])
      const skeletonGetter = vi.fn(() => skeleton)

      const includeInactive = new SuffixInclude(
        { suffix: 'Suf', suffixId: 'suf-id' },
        new DesignName('my.class'),
        { suffix: () => h('span', 'SlotSuf') },
        skeletonGetter
      )
      const inactiveNodes = includeInactive.render()
      expect(inactiveNodes[0]?.props?.class).toBe('my-class__suffix')
      expect(skeletonGetter).not.toHaveBeenCalled()

      const include = new SuffixInclude(
        { suffix: 'Suf', suffixId: 'suf-id', isSkeleton: true },
        new DesignName('my.class'),
        { suffix: () => h('span', 'SlotSuf') },
        skeletonGetter
      )
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe('div')
      expect(nodes[0]?.props).toEqual({
        'id': 'suf-id',
        'class': 'my-class__suffix d1-skeleton__text',
        'data-event-type': 'suffix',
        'key': 'div.suffix.suf-id'
      })
      expect(nodes[0]?.children).toHaveLength(2)
      expect(nodes[0]?.children).toContain('Suf')
      expect(skeletonGetter).toHaveBeenCalledTimes(1)

      const includeDirectSkeleton = new SuffixInclude(
        { suffix: 'Suf', isSkeleton: true },
        new DesignName('my.class'),
        undefined,
        skeleton
      )
      expect(includeDirectSkeleton.render()[0]?.props?.class).toBe('my-class__suffix d1-skeleton__text')

      const skeletonRef = shallowRef<SkeletonInclude | undefined>(skeleton)
      const includeRefSkeleton = new SuffixInclude(
        { suffix: 'Suf', isSkeleton: true },
        new DesignName('my.class'),
        undefined,
        skeletonRef
      )
      expect(includeRefSkeleton.render()[0]?.props?.class).toBe('my-class__suffix d1-skeleton__text')
    })

    it('should react to Vue ref and getter function props without mutating input objects', () => {
      const sourceProps: SuffixProps = { suffix: '' }
      const propsRef = ref<SuffixProps>(sourceProps)
      const includeRef = new SuffixInclude(propsRef, new DesignName('my.class'))

      expect(includeRef.is).toBe(false)
      expect(includeRef.render()).toEqual([])

      propsRef.value = { suffix: 'kg', suffixId: 'ref-id' }
      expect(includeRef.is).toBe(true)
      expect(includeRef.describedby).toBe('ref-id')
      expect(includeRef.render()[0]?.children).toEqual(['kg'])
      expect(sourceProps).toEqual({ suffix: '' })

      const state = reactive({ suffix: undefined as string | number | undefined })
      const includeGetter = new SuffixInclude(() => ({ suffix: state.suffix }), new DesignName('my.class'))
      expect(includeGetter.is).toBe(false)
      state.suffix = 0
      expect(includeGetter.is).toBe(true)
      expect(includeGetter.render()[0]?.children).toEqual([0])
    })

    it('should render suffix from slot only when suffix prop is omitted', () => {
      const slotNode = h('span', 'USD')
      const include = new SuffixInclude(
        { suffixId: 'slot-only-id' },
        new DesignName('my.class'),
        { suffix: () => slotNode }
      )

      expect(include.is).toBe(true)
      expect(include.describedby).toBe('slot-only-id')

      const nodes = include.render()
      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.children).toEqual([slotNode])
    })
  })

  describe('Boundary values, zero/falsy traps, and slot guards', () => {
    it('should treat numeric 0 and string "0" as valid suffixes via isFilledOrNumber', () => {
      expect(SuffixInclude.is({ suffix: 0 })).toBe(true)
      expect(SuffixInclude.is({ suffix: '0' })).toBe(true)
      expect(SuffixInclude.is({ suffix: 1 })).toBe(true)

      const includeZero = new SuffixInclude({ suffix: 0, suffixId: 'zero-suf' }, new DesignName('my.class'))
      expect(includeZero.is).toBe(true)
      expect(includeZero.describedby).toBe('zero-suf')
      expect(includeZero.render()[0]?.children).toEqual([0])

      const includeStringZero = new SuffixInclude({ suffix: '0', suffixId: 'str-zero-suf' }, new DesignName('my.class'))
      expect(includeStringZero.is).toBe(true)
      expect(includeStringZero.render()[0]?.children).toEqual(['0'])
    })

    it('should treat empty string, whitespace-only string, and NaN as absent suffix', () => {
      expect(SuffixInclude.is({ suffix: '' })).toBe(false)
      expect(SuffixInclude.is({ suffix: '   \t\n  ' })).toBe(false)
      expect(SuffixInclude.is({ suffix: Number.NaN })).toBe(false)

      const includeEmpty = new SuffixInclude({ suffix: '' }, new DesignName('my.class'))
      expect(includeEmpty.is).toBe(false)
      expect(includeEmpty.describedby).toBe('')
      expect(includeEmpty.render()).toEqual([])

      const includeWhitespace = new SuffixInclude({ suffix: '   ' }, new DesignName('my.class'))
      expect(includeWhitespace.is).toBe(false)
      expect(includeWhitespace.render()).toEqual([])
    })

    it('should ignore non-function slot values safely without throwing', () => {
      const invalidSlots = { suffix: 'not-a-function' } as unknown as SuffixSlots
      expect(SuffixInclude.is({}, invalidSlots)).toBe(false)

      const include = new SuffixInclude({}, new DesignName('my.class'), invalidSlots)
      expect(include.is).toBe(false)
      expect(() => include.render()).not.toThrow()
      expect(include.render()).toEqual([])
    })
  })

  describe('Security, multilingual Unicode, and SSR isomorphism', () => {
    it('should handle Unicode, Cyrillic, Vietnamese, and escape XSS payloads in SSR', async () => {
      const unicodeInclude = new SuffixInclude({ suffix: 'кг / ₫ • Tiếng Việt 🚀' }, new DesignName('my.class'))
      expect(unicodeInclude.render()[0]?.children).toEqual(['кг / ₫ • Tiếng Việt 🚀'])

      const SsrSuffixComponent = defineComponent({
        setup() {
          const include = new SuffixInclude(
            { suffix: '<script>alert(1)</script>', suffixId: 'ssr-suffix-id' },
            new DesignName('d1.field')
          )

          return () => h('div', { class: 'wrapper' }, include.render())
        }
      })

      const html = await renderToString(createSSRApp(SsrSuffixComponent))
      expect(html).toBe(
        '<div class="wrapper"><div id="ssr-suffix-id" class="d1-field__suffix" data-event-type="suffix">&lt;script&gt;alert(1)&lt;/script&gt;</div></div>'
      )
    })
  })
})
