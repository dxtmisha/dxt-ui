// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import { AccordionHead } from '../AccordionHead'
import type { AccordionProps } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('AccordionHead', () => {
  describe('ARIA identifiers and initialization', () => {
    it('should generate distinct labelId and descriptionId by default', () => {
      const head = new AccordionHead({})

      expect(head.labelId).toBeTruthy()
      expect(head.descriptionId).toBeTruthy()
      expect(head.labelId).not.toBe(head.descriptionId)
      expect(head.getLabelId()).toBe(head.labelId)
      expect(head.getDescriptionId()).toBe(head.descriptionId)
    })

    it('should prefer explicit props.labelId and props.descriptionId over generated IDs', () => {
      const props = reactive<AccordionProps>({
        labelId: 'custom-label-id',
        descriptionId: 'custom-description-id'
      })
      const head = new AccordionHead(props)

      expect(head.getLabelId()).toBe('custom-label-id')
      expect(head.getDescriptionId()).toBe('custom-description-id')
      expect(head.binds.labelId).toBe('custom-label-id')
      expect(head.binds.descriptionId).toBe('custom-description-id')

      props.labelId = undefined
      props.descriptionId = undefined

      expect(head.getLabelId()).toBe(head.labelId)
      expect(head.getDescriptionId()).toBe(head.descriptionId)
    })
  })

  describe('Bindings and non-destructive merging', () => {
    it('should not bind its own click and keydown handlers to the cell', () => {
      const head = new AccordionHead({ label: 'Section' })
      const binds = head.binds

      expect(binds.onClick).toBeUndefined()
      expect(binds.onKeydown).toBeUndefined()
      expect(binds.dynamic).toBe(false)
      expect(binds.ref).toBe(head.element)
    })

    it('should expose a disabled header as a disabled button', () => {
      const props = reactive<AccordionProps>({ cellAttrs: { disabled: true } })
      const head = new AccordionHead(props)

      expect(head.binds.role).toBe('button')
      expect(head.binds['aria-disabled']).toBe('true')
      expect(head.binds['aria-labelledby']).toBeUndefined()

      props.label = 'Title'
      props.description = 'Text'

      expect(head.binds['aria-labelledby']).toBe(head.getLabelId())
      expect(head.binds['aria-describedby']).toBe(head.getDescriptionId())

      props.cellAttrs = { disabled: false }

      expect(head.binds.role).toBeUndefined()
      expect(head.binds['aria-disabled']).toBeUndefined()
    })

    it('should preserve numeric 0 and empty string boundary values for label and description', () => {
      const head = new AccordionHead(
        {
          label: 0,
          description: 0,
          icon: 'folder',
          iconArrowDown: 'chevron_down'
        }
      )

      const binds = head.binds
      expect(binds.label).toBe(0)
      expect(binds.description).toBe(0)
      expect(binds.icon).toBe('folder')
      expect(binds.iconTrailing).toBe('chevron_down')
    })

    it('should preserve cellAttrs fallbacks when top-level props are undefined', () => {
      const head = new AccordionHead(
        {
          cellAttrs: {
            label: 'Fallback Label',
            description: 'Fallback Description',
            icon: 'star',
            iconTrailing: 'arrow_drop_down',
            class: 'custom-cell'
          }
        }
      )

      const binds = head.binds
      expect(binds.label).toBe('Fallback Label')
      expect(binds.description).toBe('Fallback Description')
      expect(binds.icon).toBe('star')
      expect(binds.iconTrailing).toBe('arrow_drop_down')
      expect(binds.class).toBe('custom-cell')
    })

    it('should keep cellAttrs event handlers', () => {
      const onClick = vi.fn()
      const head = new AccordionHead({ cellAttrs: { onClick } })

      expect(head.binds.onClick).toBe(onClick)
    })
  })

  describe('getBindsSection', () => {
    it('should omit aria-labelledby when label is absent and include it when label comes from props, cellAttrs or slots', () => {
      const empty = new AccordionHead({})
      const fromProps = new AccordionHead({ label: 0 })
      const fromCellAttrs = new AccordionHead({ cellAttrs: { label: 'Title' } })
      const fromSlots = new AccordionHead({}, { label: () => 'Title' })

      expect(empty.getBindsSection(true)['aria-labelledby']).toBeUndefined()
      expect(empty.getBindsSection(true)['aria-describedby']).toBeUndefined()

      for (const head of [fromProps, fromCellAttrs, fromSlots]) {
        expect(head.getBindsSection(true)['aria-labelledby']).toBe(head.getLabelId())
      }

      const withWhitespaceDescription = new AccordionHead({ cellAttrs: { description: '   ' } })
      expect(withWhitespaceDescription.getBindsSection()['aria-describedby']).toBeUndefined()
    })

    it('should keep open undefined when the open state is not controlled', () => {
      const head = new AccordionHead({})

      expect(head.getBindsSection().open).toBeUndefined()
    })

    it('should reference description ID when description comes from props, cellAttrs or slots', () => {
      const fromProps = new AccordionHead({ description: 'Text' })
      const fromCellAttrs = new AccordionHead({ cellAttrs: { description: 'Text' } })
      const fromSlots = new AccordionHead({}, { description: () => 'Text' })

      for (const head of [fromProps, fromCellAttrs, fromSlots]) {
        expect(head.getBindsSection()['aria-describedby']).toBe(head.getDescriptionId())
      }
    })

    it('should prefer explicit labelId and descriptionId props', () => {
      const head = new AccordionHead(
        { label: 'Title', labelId: 'custom-label', descriptionId: 'custom-description', description: 'Text' }
      )
      const binds = head.getBindsSection()

      expect(binds['aria-labelledby']).toBe('custom-label')
      expect(binds['aria-describedby']).toBe('custom-description')
    })

    it('should set data-divider only when the divider prop is enabled', () => {
      expect(new AccordionHead({ divider: true }).getBindsSection()['data-divider']).toBe('divider')
      expect(new AccordionHead({ divider: false }).getBindsSection()['data-divider']).toBeUndefined()
    })
  })
})
