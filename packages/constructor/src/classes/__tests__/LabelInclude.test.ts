// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignName } from '@dxtmisha/functional'

import { LabelInclude } from '../LabelInclude'
import { SkeletonInclude } from '../../constructors/Skeleton'
import type { LabelAlternativeSlots, LabelProps, LabelSlots } from '../../types/labelTypes'

describe('LabelInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Static predicate and presence checks (is)', () => {
    it('should evaluate static LabelInclude.is across props, numeric zero, whitespace, and slots', () => {
      expect(LabelInclude.is()).toBe(false)
      expect(LabelInclude.is({})).toBe(false)
      expect(LabelInclude.is({ label: undefined })).toBe(false)
      expect(LabelInclude.is({ label: '' })).toBe(false)
      expect(LabelInclude.is({ label: '   \t\n' })).toBe(false)

      expect(LabelInclude.is({ label: 'Hello' })).toBe(true)
      expect(LabelInclude.is({ label: 0 })).toBe(true)
      expect(LabelInclude.is({ label: '0' })).toBe(true)

      expect(LabelInclude.is({}, {})).toBe(false)
      expect(LabelInclude.is({}, { default: undefined })).toBe(false)
      expect(LabelInclude.is({}, { label: undefined })).toBe(false)
      expect(LabelInclude.is({}, { default: () => 'slot' })).toBe(true)
      expect(LabelInclude.is({}, { label: () => 'alt-slot' })).toBe(true)
    })

    it('should resolve instance is getter across plain objects, refs, getters, slots, alternativeSlots, and labelReplacing', () => {
      const naming = new DesignName('my.class')

      expect(new LabelInclude({ label: 'Hello' }, naming).is).toBe(true)
      expect(new LabelInclude({}, naming).is).toBe(false)
      expect(new LabelInclude({}, naming, undefined, { default: undefined }).is).toBe(false)
      expect(new LabelInclude({}, naming, undefined, { default: () => 'slot' }).is).toBe(true)
      expect(new LabelInclude({}, naming, undefined, { default: () => 'slot' }, undefined, undefined, true).is).toBe(false)
      expect(new LabelInclude({}, naming, undefined, { label: () => 'alt' }, undefined, undefined, true).is).toBe(true)
      expect(new LabelInclude({}, naming, undefined, { label: undefined }, undefined, undefined, true).is).toBe(false)

      const replacingRef = ref<string | number | undefined>(undefined)
      const includeReplacing = new LabelInclude({}, naming, undefined, undefined, undefined, replacingRef)
      expect(includeReplacing.is).toBe(false)
      replacingRef.value = 0
      expect(includeReplacing.is).toBe(true)
      replacingRef.value = 'Replaced'
      expect(includeReplacing.is).toBe(true)

      const propsRef = ref<LabelProps>({ label: undefined })
      const includeRef = new LabelInclude(propsRef, naming)
      expect(includeRef.is).toBe(false)
      propsRef.value = { label: 'Reactive label' }
      expect(includeRef.is).toBe(true)

      const state = reactive({ active: false })
      const includeGetter = new LabelInclude(() => ({ label: state.active ? 'From getter' : undefined }), naming)
      expect(includeGetter.is).toBe(false)
      state.active = true
      expect(includeGetter.is).toBe(true)
    })
  })

  describe('Element identifier resolution (id)', () => {
    it('should return labelId when provided or fall back to a stable unique generated id per instance', () => {
      const naming = new DesignName('my.class')
      const props = reactive<LabelProps>({ label: 'Hello', labelId: 'custom-label-id' })
      const include = new LabelInclude(props, naming)

      expect(include.id).toBe('custom-label-id')

      props.labelId = ''
      const fallbackId = include.id
      expect(fallbackId).toBeTruthy()
      expect(fallbackId).not.toBe('custom-label-id')

      props.labelId = 'updated-id'
      expect(include.id).toBe('updated-id')
      props.labelId = undefined
      expect(include.id).toBe(fallbackId)

      const first = new LabelInclude({}, naming)
      const second = new LabelInclude({}, naming)
      expect(first.id).not.toBe(second.id)
    })
  })

  describe('Rendering output, slots, replacing, extra elements, classes, and tags (render)', () => {
    it('should render default span with label text, id, class, and merged external props', () => {
      const include = new LabelInclude(
        { label: 'Test Label', labelId: 'lbl-1' },
        new DesignName('d1.button'),
        'extra-class'
      )
      const nodes = include.render(
        ['trailing-child'],
        { 'class': 'merged-class', 'data-testid': 'label-node', 'aria-hidden': 'true' }
      )

      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe('span')
      expect(nodes[0]?.props).toMatchObject({
        'id': 'lbl-1',
        'class': 'd1-button__label extra-class merged-class',
        'data-testid': 'label-node',
        'aria-hidden': 'true'
      })
      expect(nodes[0]?.children).toEqual(['Test Label', 'trailing-child'])
    })

    it('should render replacing content via innerHTML and suppress static props.label when active', () => {
      const replacingRef = ref<string | number | undefined>('<strong>replacing</strong>')
      const include = new LabelInclude(
        { label: 'Static Label' },
        new DesignName('prefix'),
        undefined,
        undefined,
        undefined,
        replacingRef
      )
      const nodes = include.render()

      expect(nodes).toHaveLength(1)
      const firstChild = Array.isArray(nodes[0]?.children) ? nodes[0].children[0] as VNode : undefined
      expect(firstChild?.type).toBe('span')
      expect(firstChild?.props?.innerHTML).toBe('<strong>replacing</strong>')

      replacingRef.value = 0
      const zeroNodes = include.render()
      const zeroChild = Array.isArray(zeroNodes[0]?.children) ? zeroNodes[0].children[0] as VNode : undefined
      expect(zeroChild?.props?.innerHTML).toBe(0)

      replacingRef.value = undefined
      expect(include.render()[0]?.children).toEqual(['Static Label'])
    })

    it('should render default slot, alternative label slot, and elementsExtra in canonical order', () => {
      const defaultSlot = vi.fn(() => 'Default Slot')
      const extraElement = h('i', { class: 'icon' })
      const elementsExtra = vi.fn(() => [extraElement])

      const includeDefault = new LabelInclude(
        { label: 'Prop Label' },
        new DesignName('prefix'),
        undefined,
        { default: defaultSlot },
        elementsExtra
      )
      const defaultNodes = includeDefault.render(['Slot Child'])
      expect(defaultSlot).toHaveBeenCalledWith({})
      expect(elementsExtra).toHaveBeenCalledTimes(1)
      expect(defaultNodes[0]?.children).toEqual(['Prop Label', 'Default Slot', extraElement, 'Slot Child'])

      const altSlot = vi.fn(() => 'Alt Slot')
      const includeAlt = new LabelInclude(
        { label: 'Prop Label' },
        new DesignName('prefix'),
        undefined,
        { label: altSlot } as LabelAlternativeSlots,
        undefined,
        undefined,
        true
      )
      const altNodes = includeAlt.render()
      expect(altSlot).toHaveBeenCalledWith({})
      expect(altNodes[0]?.children).toEqual(['Prop Label', 'Alt Slot'])
    })

    it('should respect ignoreLabelIfSlot for both props.label and labelReplacing when a valid slot is present', () => {
      const slots: LabelSlots = { default: () => 'Slot Wins' }
      const replacingRef = ref<string | number | undefined>('Replaced Text')

      const includeWithLabel = new LabelInclude(
        { label: 'Ignored Label' },
        new DesignName('prefix'),
        undefined,
        slots,
        undefined,
        undefined,
        false,
        undefined,
        undefined,
        true
      )
      expect(includeWithLabel.render()[0]?.children).toEqual(['Slot Wins'])

      const includeWithReplacing = new LabelInclude(
        { label: 'Ignored Label' },
        new DesignName('prefix'),
        undefined,
        slots,
        undefined,
        replacingRef,
        false,
        undefined,
        undefined,
        true
      )
      expect(includeWithReplacing.render()[0]?.children).toEqual(['Slot Wins'])

      const includeUndefinedSlot = new LabelInclude(
        { label: 'Fallback Label' },
        new DesignName('prefix'),
        undefined,
        { default: undefined },
        undefined,
        undefined,
        false,
        undefined,
        undefined,
        true
      )
      expect(includeUndefinedSlot.render()[0]?.children).toEqual(['Fallback Label'])
    })

    it('should return empty array when inactive or when slot key is explicitly undefined', () => {
      const elementsExtra = vi.fn(() => [h('span', 'extra')])
      const skeletonGetter = vi.fn()

      const emptyInclude = new LabelInclude(
        {},
        new DesignName('prefix'),
        undefined,
        { default: undefined },
        elementsExtra,
        undefined,
        false,
        skeletonGetter
      )

      expect(emptyInclude.is).toBe(false)
      expect(emptyInclude.render(['orphan'])).toEqual([])
      expect(elementsExtra).not.toHaveBeenCalled()
      expect(skeletonGetter).not.toHaveBeenCalled()
    })

    it('should reactively resolve tag from string, ref, or getter and fall back to span on undefined or empty string', () => {
      const tagRef = ref<string | undefined>('h2')
      const include = new LabelInclude(
        { label: 'Heading' },
        new DesignName('d1.header'),
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        tagRef
      )

      expect(include.render()[0]?.type).toBe('h2')

      tagRef.value = ''
      expect(include.render()[0]?.type).toBe('span')

      tagRef.value = '   \t\n'
      expect(include.render()[0]?.type).toBe('span')

      tagRef.value = '  h3  '
      expect(include.render()[0]?.type).toBe('h3')

      tagRef.value = undefined
      expect(include.render()[0]?.type).toBe('span')

      const includeFnTag = new LabelInclude(
        { label: 'Div Label' },
        new DesignName('d1.textLabel'),
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        () => 'div'
      )
      expect(includeFnTag.render()[0]?.type).toBe('div')
    })
  })

  describe('Boundary values, zero/falsy traps, and skeleton integration', () => {
    it('should handle numeric 0 and string "0" as valid labels and reject whitespace-only strings', () => {
      const naming = new DesignName('prefix')

      const includeZero = new LabelInclude({ label: 0 }, naming)
      expect(includeZero.is).toBe(true)
      expect(includeZero.render()[0]?.children).toEqual([0])

      const includeStringZero = new LabelInclude({ label: '0' }, naming)
      expect(includeStringZero.is).toBe(true)
      expect(includeStringZero.render()[0]?.children).toEqual(['0'])

      const includeWhitespace = new LabelInclude({ label: '   \n\t ' }, naming)
      expect(includeWhitespace.is).toBe(false)
      expect(includeWhitespace.render()).toEqual([])
    })

    it('should apply skeleton classes lazily only when isSkeleton is active', () => {
      const skeleton = new SkeletonInclude({ isSkeleton: true }, new DesignName('d1.field'), ['classText'])
      const skeletonGetter = vi.fn(() => skeleton)

      const inactive = new LabelInclude(
        { label: 'Test' },
        new DesignName('prefix'),
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      expect(inactive.render()[0]?.props?.class).toBe('prefix__label')
      expect(skeletonGetter).not.toHaveBeenCalled()

      const active = new LabelInclude(
        { label: 'Test', isSkeleton: true },
        new DesignName('prefix'),
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        skeletonGetter
      )
      expect(active.render()[0]?.props?.class).toBe('prefix__label d1-skeleton__text')
      expect(skeletonGetter).toHaveBeenCalledTimes(1)

      const activeUndefinedSkeleton = new LabelInclude(
        { label: 'Test', isSkeleton: true },
        new DesignName('prefix'),
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        () => undefined
      )
      expect(activeUndefinedSkeleton.render()[0]?.props?.class).toBe('prefix__label')
    })
  })

  describe('Multilingual, Unicode, and SSR isomorphism', () => {
    it('should preserve Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji', () => {
      const text = 'Привет Мир — Học tiếng Việt 🇻🇳 — 你好 世界 🚀'
      const include = new LabelInclude({ label: text }, new DesignName('prefix'))

      expect(include.render()[0]?.children).toEqual([text])
    })

    it('should render valid deterministic markup via SSR renderToString', async () => {
      const SsrLabelComponent = defineComponent({
        setup() {
          const include = new LabelInclude(
            { label: 'SSR Label <test>', labelId: 'ssr-label-id' },
            new DesignName('d1.textLabel'),
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            'p'
          )

          return () => h('div', { class: 'wrapper' }, include.render())
        }
      })

      const html = await renderToString(createSSRApp(SsrLabelComponent))
      expect(html).toBe('<div class="wrapper"><p id="ssr-label-id" class="d1-textLabel__label">SSR Label &lt;test&gt;</p></div>')
    })
  })
})

describe('LabelInclude.getConstrItem', () => {
  it('should create the dependency only when there is content', () => {
    const props = reactive<{ label?: string }>({})
    const naming = new DesignName('d1.test')
    const skeleton = vi.fn()
    const description = LabelInclude.getConstrItem(props, naming, undefined, skeleton)

    expect(description.item).toBe(LabelInclude)
    expect(description.canCreate()).toBe(false)

    Object.assign(props, { label: 'Name' })
    expect(description.canCreate()).toBe(true)
    expect(description.parameters()).toEqual([props, naming, undefined, undefined, undefined, undefined, undefined, skeleton])
    expect(skeleton).not.toHaveBeenCalled()
  })
})
