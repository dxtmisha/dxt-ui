// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignName } from '@dxtmisha/functional'

import { LabelHighlightInclude } from '../LabelHighlightInclude'
import { SkeletonInclude } from '../../constructors/Skeleton'
import type { LabelHighlightProps } from '../../types/labelTypes'

const getFirstChild = (nodes: VNode[]): VNode | undefined =>
  Array.isArray(nodes[0]?.children) ? nodes[0].children[0] as VNode : undefined

describe('LabelHighlightInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Highlight matching predicate (isHighlight)', () => {
    it('should return true when highlight is omitted, whitespace-only, or shorter than highlightLengthStart', () => {
      const naming = new DesignName('prefix')

      expect(new LabelHighlightInclude({ label: 'Hello World' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: '' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: '   \t\n  ' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: 'h' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: '  h  ' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: 'he', highlightLengthStart: 3 }, naming).isHighlight()).toBe(true)
    })

    it('should match label, value, and search metadata case-insensitively and reject missing label or mismatches', () => {
      const naming = new DesignName('prefix')

      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: 'WORLD' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: '  world  ' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Title', value: 'custom-val', highlight: 'val' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Vietnam', search: 'Việt Nam +84', highlight: '+84' }, naming).isHighlight()).toBe(true)
      expect(new LabelHighlightInclude({ label: 'Hello World', highlight: 'missing' }, naming).isHighlight()).toBe(false)
      expect(new LabelHighlightInclude({ highlight: 'missing' }, naming).isHighlight()).toBe(false)
    })

    it('should react to Vue refs and getter functions via inherited getProps', () => {
      const naming = new DesignName('prefix')
      const propsRef = ref<LabelHighlightProps>({ label: 'Alpha', highlight: 'be' })
      const includeRef = new LabelHighlightInclude(propsRef, naming)

      expect(includeRef.isHighlight()).toBe(false)
      propsRef.value = { label: 'Beta', highlight: 'be' }
      expect(includeRef.isHighlight()).toBe(true)

      const state = reactive({ query: 'zz' })
      const includeGetter = new LabelHighlightInclude(() => ({ label: 'Gamma', highlight: state.query }), naming)
      expect(includeGetter.isHighlight()).toBe(false)
      state.query = 'am'
      expect(includeGetter.isHighlight()).toBe(true)
    })
  })

  describe('Highlight rendering and custom highlightLengthStart', () => {
    it('should render plain text when highlight is inactive or whitespace-only and highlight when threshold is met', () => {
      const naming = new DesignName('prefix')

      const includeTooShort = new LabelHighlightInclude(
        { label: 'Hello World', highlight: 'he', highlightLengthStart: 3 },
        naming
      )
      expect(includeTooShort.isHighlight()).toBe(true)
      expect(includeTooShort.render()[0]?.children).toEqual(['Hello World'])

      const includeWhitespace = new LabelHighlightInclude(
        { label: 'Hello World', highlight: '    ' },
        naming
      )
      expect(includeWhitespace.isHighlight()).toBe(true)
      expect(includeWhitespace.render()[0]?.children).toEqual(['Hello World'])

      const includeLongEnough = new LabelHighlightInclude(
        { label: 'Hello World', highlight: '  hel  ', highlightLengthStart: 3 },
        naming
      )
      expect(includeLongEnough.isHighlight()).toBe(true)
      const highlightNode = getFirstChild(includeLongEnough.render())
      expect(highlightNode?.type).toBe('span')
      expect(highlightNode?.props?.innerHTML).toBe('<span class="prefix__highlight">Hel</span>lo World')
    })

    it('should highlight label text when matching including regex metacharacters', () => {
      const naming = new DesignName('prefix')

      const include = new LabelHighlightInclude({ label: 'Hello World', highlight: 'world' }, naming)
      const nodes = include.render()
      expect(nodes).toHaveLength(1)
      const highlightNode = getFirstChild(nodes)
      expect(highlightNode?.type).toBe('span')
      expect(highlightNode?.props?.innerHTML).toBe('Hello <span class="prefix__highlight">World</span>')

      const includeRegex = new LabelHighlightInclude({ label: 'Learn C++ $10', highlight: 'c++' }, naming)
      expect(getFirstChild(includeRegex.render())?.props?.innerHTML).toBe('Learn <span class="prefix__highlight">C++</span> $10')

      const includeDot = new LabelHighlightInclude({ label: 'axb', highlight: 'a.b' }, naming)
      expect(includeDot.isHighlight()).toBe(false)
      expect(includeDot.render()[0]?.children).toEqual(['axb'])
    })

    it('should highlight entire label when value or search property matches', () => {
      const naming = new DesignName('prefix')

      const includeValue = new LabelHighlightInclude({ label: 'Title', value: 'val', highlight: 'val' }, naming)
      expect(getFirstChild(includeValue.render())?.props?.innerHTML).toBe('<span class="prefix__highlight">Title</span>')

      const includeCode = new LabelHighlightInclude(
        {
          label: 'Vietnam',
          value: 'VN',
          search: 'Vietnam Việt Nam VN +84 84',
          highlight: '+84',
          highlightLengthStart: 1
        },
        naming
      )
      expect(includeCode.isHighlight()).toBe(true)
      expect(getFirstChild(includeCode.render())?.props?.innerHTML).toBe('<span class="prefix__highlight">Vietnam</span>')

      const includeMismatch = new LabelHighlightInclude(
        {
          label: 'Russia',
          value: 'RU',
          search: 'Russia Россия RU +7 7',
          highlight: '+84',
          highlightLengthStart: 1
        },
        naming
      )
      expect(includeMismatch.isHighlight()).toBe(false)
    })
  })

  describe('Boundary values, numeric zero, and skeleton integration', () => {
    it('should handle numeric 0 in label and value without falsy traps', () => {
      const naming = new DesignName('prefix')

      const includeZeroValue = new LabelHighlightInclude({ label: 'Zero', value: 0, highlight: '0', highlightLengthStart: 1 }, naming)
      expect(includeZeroValue.isHighlight()).toBe(true)
      expect(getFirstChild(includeZeroValue.render())?.props?.innerHTML).toBe('<span class="prefix__highlight">Zero</span>')

      const includeZeroLabel = new LabelHighlightInclude({ label: 0, highlight: '0', highlightLengthStart: 1 }, naming)
      expect(includeZeroLabel.isHighlight()).toBe(true)
      expect(getFirstChild(includeZeroLabel.render())?.props?.innerHTML).toBe('<span class="prefix__highlight">0</span>')

      const includeZeroLabelMismatch = new LabelHighlightInclude({ label: 0, highlight: '9', highlightLengthStart: 1 }, naming)
      expect(includeZeroLabelMismatch.isHighlight()).toBe(false)
    })

    it('should respect highlightLengthStart of 0 without falling back to default and preserve return types', () => {
      const naming = new DesignName('prefix')

      const includeZeroStart = new LabelHighlightInclude(
        { label: 'Alpha', highlight: 'a', highlightLengthStart: 0 },
        naming
      )
      expect(includeZeroStart.isHighlight()).toBe(true)
      expect(getFirstChild(includeZeroStart.render())?.props?.innerHTML).toBe(
        '<span class="prefix__highlight">A</span>lpha'
      )

      const includeZeroStartEmpty = new LabelHighlightInclude(
        { label: 'Alpha', highlight: '   ', highlightLengthStart: 0 },
        naming
      )
      expect(includeZeroStartEmpty.isHighlight()).toBe(true)
      expect(includeZeroStartEmpty.render()[0]?.children).toEqual(['Alpha'])

      expectTypeOf(includeZeroStart.isHighlight()).toEqualTypeOf<boolean>()
      expectTypeOf(includeZeroStart.render()).toEqualTypeOf<VNode[]>()
    })

    it('should escape HTML in label text when highlighting is active and render plain text when inactive', () => {
      const naming = new DesignName('prefix')
      const props = ref<LabelHighlightProps>({
        label: '<b>Hello</b> <img src=x onerror=alert(1)> World',
        highlight: 'world'
      })
      const include = new LabelHighlightInclude(props, naming)

      expect(getFirstChild(include.render())?.props?.innerHTML).toBe(
        '&lt;b&gt;Hello&lt;/b&gt; &lt;img src=x onerror=alert(1)&gt; <span class="prefix__highlight">World</span>'
      )

      props.value = {
        label: '<script>alert(1)</script> World',
        highlight: '<script>'
      }
      expect(getFirstChild(include.render())?.props?.innerHTML).toBe(
        '<span class="prefix__highlight">&lt;script&gt;</span>alert(1)&lt;/script&gt; World'
      )

      props.value = {
        label: '<b>Hello</b> World',
        highlight: ''
      }
      expect(include.render()[0]?.children).toEqual(['<b>Hello</b> World'])
    })

    it('should isolate state and rendered markup across independent instances', () => {
      const naming = new DesignName('prefix')
      const firstInstance = new LabelHighlightInclude({ label: 'First Item', highlight: 'first' }, naming)
      const secondInstance = new LabelHighlightInclude({ label: 'Second Item', highlight: 'first' }, naming)

      expect(firstInstance.id).not.toBe(secondInstance.id)
      expect(firstInstance.isHighlight()).toBe(true)
      expect(secondInstance.isHighlight()).toBe(false)
      expect(getFirstChild(firstInstance.render())?.props?.innerHTML).toBe(
        '<span class="prefix__highlight">First</span> Item'
      )
      expect(secondInstance.render()[0]?.children).toEqual(['Second Item'])
    })

    it('should apply skeleton classes lazily via getter callback', () => {
      const skeleton = new SkeletonInclude({ isSkeleton: true }, new DesignName('d1.listItem'), ['classTextVariant'])
      const skeletonGetter = vi.fn(() => skeleton)

      const includeInactive = new LabelHighlightInclude(
        { label: 'Item' },
        new DesignName('d1.listItem'),
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      const inactiveNodes = includeInactive.render()
      expect(inactiveNodes[0]?.props?.class).not.toContain('d1-skeleton__textVariant')
      expect(skeletonGetter).not.toHaveBeenCalled()

      const include = new LabelHighlightInclude(
        { label: 'Item', isSkeleton: true },
        new DesignName('d1.listItem'),
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      const nodes = include.render()
      expect(nodes[0]?.props?.class).toContain('d1-skeleton__textVariant')
      expect(skeletonGetter).toHaveBeenCalledTimes(1)
    })
  })

  describe('Multilingual, Unicode, and SSR isomorphism', () => {
    it('should highlight Cyrillic, Vietnamese diacritics, CJK, and Emoji accurately', () => {
      const naming = new DesignName('prefix')

      const includeUnicode = new LabelHighlightInclude({ label: 'Tiếng Việt 🇻🇳', highlight: 'việt' }, naming)
      expect(getFirstChild(includeUnicode.render())?.props?.innerHTML).toBe('Tiếng <span class="prefix__highlight">Việt</span> 🇻🇳')

      const includeNational = new LabelHighlightInclude(
        {
          label: 'Russia',
          value: 'RU',
          search: 'Russia Россия RU +7 7',
          highlight: 'росс',
          highlightLengthStart: 1
        },
        naming
      )
      expect(includeNational.isHighlight()).toBe(true)
      expect(getFirstChild(includeNational.render())?.props?.innerHTML).toBe('<span class="prefix__highlight">Russia</span>')

      const includeCjk = new LabelHighlightInclude({ label: '你好 世界 🚀', highlight: '世界' }, naming)
      expect(getFirstChild(includeCjk.render())?.props?.innerHTML).toBe('你好 <span class="prefix__highlight">世界</span> 🚀')
    })

    it('should render deterministic highlighted markup via SSR renderToString', async () => {
      const SsrHighlightComponent = defineComponent({
        setup() {
          const include = new LabelHighlightInclude(
            { label: 'Hello World', highlight: 'world', labelId: 'ssr-highlight-id' },
            new DesignName('d1.listItem')
          )

          return () => h('div', { class: 'wrapper' }, include.render())
        }
      })

      const html = await renderToString(createSSRApp(SsrHighlightComponent))
      expect(html).toBe(
        '<div class="wrapper"><span id="ssr-highlight-id" class="d1-listItem__label"><span>Hello <span class="d1-listItem__highlight">World</span></span></span></div>'
      )
    })
  })
})
