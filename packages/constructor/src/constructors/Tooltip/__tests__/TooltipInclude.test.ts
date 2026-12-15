// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import type { VNode } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'
import { TooltipInclude } from '../TooltipInclude'
import type { TooltipComponentInclude, TooltipPropsInclude } from '../basicTypes'
import type { TooltipProps } from '../props'

describe('TooltipInclude', () => {
  let mockTooltipElement: { toggle: ReturnType<typeof vi.fn> }
  let mockProps: Partial<TooltipPropsInclude>
  let mockExtra: Partial<TooltipProps>
  let mockRender: ReturnType<typeof vi.fn>
  let components: DesignComponents<TooltipComponentInclude, TooltipPropsInclude>
  let tooltipInclude: TooltipInclude

  beforeEach(() => {
    mockTooltipElement = {
      toggle: vi.fn()
    }
    mockProps = {
      tooltipLabel: 'prop label',
      tooltipDescription: 'prop description'
    }
    mockExtra = {
      label: 'extra label',
      description: 'extra description'
    }
    components = new DesignComponents({ tooltip: {} })
    mockRender = vi.spyOn(components, 'render').mockReturnValue([])

    tooltipInclude = new TooltipInclude(
      () => mockProps as TooltipPropsInclude,
      new DesignName('d1.button'),
      components,
      undefined,
      () => mockExtra
    )

    ;(tooltipInclude as unknown as { element: { value: unknown } }).element.value = mockTooltipElement
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Lifecycle controls)', () => {
    it('should evaluate static is() across props, slots, and extra', () => {
      expect(TooltipInclude.is()).toBe(false)
      expect(TooltipInclude.is({ tooltipLabel: 'Tip' })).toBe(true)
      expect(TooltipInclude.is({ tooltipDescription: 'Desc' })).toBe(true)
      expect(TooltipInclude.is({}, { tooltip: () => [] })).toBe(true)
      expect(TooltipInclude.is({}, undefined, { label: 'Extra' })).toBe(true)
      expect(TooltipInclude.is({}, undefined, { description: 'Extra desc' })).toBe(true)
      expect(TooltipInclude.is({}, undefined, { label: 0 })).toBe(true)
      expect(TooltipInclude.is({}, undefined, { description: 0 })).toBe(true)
    })

    it('should delegate open(), close(), and toggle(open, flash)', () => {
      tooltipInclude.open()
      expect(mockTooltipElement.toggle).toHaveBeenCalledWith(true, undefined)

      tooltipInclude.close()
      expect(mockTooltipElement.toggle).toHaveBeenCalledWith(false, undefined)

      tooltipInclude.toggle(true, true)
      expect(mockTooltipElement.toggle).toHaveBeenCalledWith(true, true)
    })

    it('should preserve exact return types', () => {
      expectTypeOf(TooltipInclude.is()).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipInclude.is).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipInclude.open()).toEqualTypeOf<void>()
      expectTypeOf(tooltipInclude.close()).toEqualTypeOf<void>()
      expectTypeOf(tooltipInclude.toggle(true)).toEqualTypeOf<void>()
      expectTypeOf(tooltipInclude.render()).toEqualTypeOf<VNode[]>()
    })
  })

  describe('Bindings, fallback priority, and slot mapping', () => {
    it('should retrieve label and description from props with fallback to extra', () => {
      expect(tooltipInclude.binds.value.label).toBe('prop label')
      expect(tooltipInclude.binds.value.description).toBe('prop description')

      mockProps.tooltipLabel = undefined
      mockProps.tooltipDescription = undefined

      const fallbackInclude = new TooltipInclude(
        () => mockProps as TooltipPropsInclude,
        new DesignName('d1.button'),
        components,
        undefined,
        () => mockExtra
      )

      expect(fallbackInclude.binds.value.label).toBe('extra label')
      expect(fallbackInclude.binds.value.description).toBe('extra description')
    })

    it('should preserve tooltipAttrs label and description when tooltipLabel/tooltipDescription are omitted', () => {
      const attrsInclude = new TooltipInclude(
        () => ({
          tooltipAttrs: {
            label: 'attrs label',
            description: 'attrs description'
          }
        }),
        new DesignName('d1.button'),
        components
      )

      expect(attrsInclude.binds.value.label).toBe('attrs label')
      expect(attrsInclude.binds.value.description).toBe('attrs description')
    })

    it('should not inject undefined body key into rendered slots and should not mutate slotsChildren', () => {
      const controlSlot = () => []
      const slotsChildren = { control: controlSlot }
      tooltipInclude.render(slotsChildren)

      expect(mockRender).toHaveBeenCalledTimes(1)
      const passedSlots = mockRender.mock.calls[0]?.[2] as Record<string, unknown>
      expect(passedSlots.control).toBe(controlSlot)
      expect('body' in passedSlots).toBe(false)
      expect('body' in slotsChildren).toBe(false)
    })

    it('should map parent tooltip slot to body slot and prioritize explicit slotsChildren.body', () => {
      const tooltipSlot = () => []
      const explicitBodySlot = () => []
      const withSlot = new TooltipInclude(
        () => ({}),
        new DesignName('d1.button'),
        components,
        { tooltip: tooltipSlot }
      )

      expect(withSlot.is).toBe(true)
      withSlot.render({ control: () => [] })

      const passedSlots = mockRender.mock.calls[0]?.[2] as Record<string, unknown>
      expect(passedSlots.body).toBe(tooltipSlot)

      withSlot.render({ body: explicitBodySlot })
      const overrideSlots = mockRender.mock.calls[1]?.[2] as Record<string, unknown>
      expect(overrideSlots.body).toBe(explicitBodySlot)
    })
  })

  describe('Boundary values, empty inputs, and missing dependencies', () => {
    it('should treat empty strings in props and extra as absent', () => {
      expect(TooltipInclude.is({ tooltipLabel: '', tooltipDescription: '' })).toBe(false)
      expect(TooltipInclude.is({}, undefined, { label: '', description: '' })).toBe(false)
    })

    it('should return false for is getter when components registry is missing or lacks tooltip', () => {
      const withoutComponents = new TooltipInclude(
        () => ({ tooltipLabel: 'Tip' }),
        new DesignName('d1.button')
      )
      expect(withoutComponents.is).toBe(false)

      const emptyComponents = new DesignComponents<TooltipComponentInclude, TooltipPropsInclude>({})
      const withoutTooltipComponent = new TooltipInclude(
        () => ({ tooltipLabel: 'Tip' }),
        new DesignName('d1.button'),
        emptyComponents
      )
      expect(withoutTooltipComponent.is).toBe(false)
    })

    it('should safely no-op open(), close(), and toggle() when element ref is undefined', () => {
      ;(tooltipInclude as unknown as { element: { value: undefined } }).element.value = undefined

      expect(() => {
        tooltipInclude.open()
        tooltipInclude.close()
        tooltipInclude.toggle(true, true)
      }).not.toThrow()
    })
  })
})
