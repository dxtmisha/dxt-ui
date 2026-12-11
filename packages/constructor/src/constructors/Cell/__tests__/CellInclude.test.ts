import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { defineComponent, h, reactive, type VNode } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CellInclude } from '../CellInclude'
import type { CellComponentInclude, CellPropsInclude, CellSlotsInclude } from '../basicTypes'
import type { CellPropsBasic } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('CellInclude', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it.each<[CellPropsInclude | undefined, CellSlotsInclude | undefined, boolean]>([
      [undefined, undefined, false],
      [{}, {}, false],
      [{ label: 'Title' }, undefined, true],
      [{ label: 0 }, undefined, true],
      [{ description: 'Description' }, undefined, true],
      [{ caption: 'Caption' }, undefined, true],
      [{ iconTrailing: 'chevron' }, undefined, true],
      [{ cellAttrs: { class: 'custom-cell' } }, undefined, true],
      [{}, { label: () => [] }, true],
      [{}, { trailing: () => [] }, true],
      [{}, { body: () => [] }, true]
    ])('should detect cell content for %o / %o -> %s', (props, slots, expected) => {
      expect(CellInclude.is(props, slots)).toBe(expected)
    })

    it('should preserve exact public API types', () => {
      const include = new CellInclude({}, new DesignName('d1.surface'))

      expectTypeOf(CellInclude.is).parameters.toEqualTypeOf<[CellPropsInclude?, CellSlotsInclude?]>()
      expectTypeOf(CellInclude.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(include.render).returns.toEqualTypeOf<VNode[]>()
    })

    it('should render the registered cell with the parent subclass and remapped slots', () => {
      const CellComponent = defineComponent({ name: 'TestCell' })
      const components = new DesignComponents<CellComponentInclude, CellPropsBasic>({
        cell: CellComponent
      })
      const include = new CellInclude(
        { label: 'Title', description: 'Description' },
        new DesignName('d1.surface'),
        components
      )
      const nodes = include.render({
        label: () => [h('span', 'Label')],
        description: () => [h('p', 'Description')],
        body: () => [h('div', 'Body')]
      })

      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe(CellComponent)
      expect(nodes[0]?.props?.class).toBe('d1-surface__cell')
      expect(nodes[0]?.props?.label).toBe('Title')
      expect(nodes[0]?.props?.description).toBe('Description')

      const slots = nodes[0]?.children as Record<string, unknown>
      expect(typeof slots.default).toBe('function')
      expect(typeof slots.description).toBe('function')
      expect(typeof slots.body).toBe('function')
      expect(slots.label).toBeUndefined()
    })
  })

  describe('Edge cases, optional dependencies, and non-destructive merges', () => {
    it('should skip rendering without a component registry, for unknown keys, or when hidden', () => {
      const naming = new DesignName('d1.surface')
      const components = new DesignComponents<CellComponentInclude, CellPropsBasic>({
        cell: defineComponent({ name: 'TestCell' })
      })
      const emptyComponents = new DesignComponents<CellComponentInclude, CellPropsBasic>({})

      expect(new CellInclude({ label: 'Text' }, naming).render()).toEqual([])
      expect(new CellInclude({ label: 'Text' }, naming, emptyComponents).render()).toEqual([])
      expect(new CellInclude({ label: 'Text' }, naming, components).render(undefined, undefined, () => false)).toEqual([])
    })

    it('should keep cellAttrs values and never overwrite them with undefined', () => {
      const include = new CellInclude({
        cellAttrs: {
          label: 'From attributes',
          description: 'Keep description',
          descriptionId: 'description-id'
        }
      }, new DesignName('d1.surface'))

      const binds = include.binds.value
      expect(binds.label).toBe('From attributes')
      expect(binds.description).toBe('Keep description')
      expect(binds.descriptionId).toBe('description-id')
      expect(binds.class).toBe('d1-surface__cell')
    })

    it('should let explicit include properties override cellAttrs and keep labelId fallbacks', () => {
      const naming = new DesignName('d1.surface')
      const include = new CellInclude({
        label: 'From properties',
        cellAttrs: { label: 'From attributes' }
      }, naming)

      expect(include.binds.value.label).toBe('From properties')

      const extraOnly = new CellInclude({}, naming, undefined, { labelId: 'extra-id' })
      expect(extraOnly.binds.value.labelId).toBe('extra-id')

      const attrsPriority = new CellInclude(
        { cellAttrs: { labelId: 'attributes-id' } },
        naming,
        undefined,
        { labelId: 'extra-id' }
      )
      expect(attrsPriority.binds.value.labelId).toBe('attributes-id')
    })

    it('should react to property changes and forward icon trailing attributes', () => {
      const props = reactive<CellPropsInclude>({})
      const include = new CellInclude(props, new DesignName('d1.surface'))

      expect(include.is).toBe(false)

      props.label = 'Now filled'
      props.iconTrailing = 'chevron_right'
      props.iconTrailingTurnOnly = true

      expect(include.is).toBe(true)
      expect(include.binds.value.iconTrailing).toBe('chevron_right')
      expect(include.binds.value.iconTrailingTurnOnly).toBe(true)

      props.label = undefined
      props.iconTrailing = undefined
      expect(include.is).toBe(false)
    })

    it('should not mutate caller properties while resolving binds', () => {
      const props: CellPropsInclude = {
        label: 'Title',
        caption: 'Caption',
        cellAttrs: { class: 'custom-cell' }
      }
      const snapshot = structuredClone(props)
      const include = new CellInclude(props, new DesignName('d1.surface'))

      expect(include.binds.value.label).toBe('Title')
      expect(props).toEqual(snapshot)
    })
  })
})
