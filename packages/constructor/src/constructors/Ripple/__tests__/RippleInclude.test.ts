import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { defineComponent, reactive, type VNode } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { RippleInclude } from '../RippleInclude'
import type { RippleComponentInclude, RipplePropsInclude } from '../basicTypes'
import type { RipplePropsBasic } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('RippleInclude', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it.each<[RipplePropsInclude | undefined, boolean]>([
      [undefined, true],
      [{}, true],
      [{ disabled: false, readonly: false, loading: false }, true],
      [{ disabled: true }, false],
      [{ readonly: true }, false],
      [{ loading: true }, false],
      [{ disabled: true, readonly: true, loading: true }, false]
    ])('should check whether the effect is available for %o', (props, expected) => {
      expect(RippleInclude.is(props)).toBe(expected)
    })

    it('should preserve exact public API types', () => {
      const include = new RippleInclude(new DesignName('d1.button'))

      expectTypeOf(RippleInclude.is).parameters.toEqualTypeOf<[RipplePropsInclude?]>()
      expectTypeOf(RippleInclude.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(include.render).returns.toEqualTypeOf<VNode[]>()
    })

    it('should render the registered ripple with the parent subclass when enabled', () => {
      const RippleComponent = defineComponent({ name: 'TestRipple' })
      const components = new DesignComponents<RippleComponentInclude, RipplePropsBasic>({
        ripple: RippleComponent
      })
      const state = reactive({ disabled: false, readonly: false })
      const enabled = new EnabledInclude(state)
      const include = new RippleInclude(new DesignName('d1.button'), () => enabled, components)

      const nodes = include.render()
      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe(RippleComponent)
      expect(nodes[0]?.props?.class).toContain('d1-button__ripple')

      state.disabled = true
      expect(include.render()).toEqual([])

      state.disabled = false
      state.readonly = true
      expect(include.render()).toEqual([])

      state.readonly = false
      expect(include.render()).toHaveLength(1)
    })
  })

  describe('Edge cases, optional dependencies, and instance isolation', () => {
    it('should render when enabled callback is omitted or returns undefined, and skip absent components', () => {
      const naming = new DesignName('d1.button')
      const components = new DesignComponents<RippleComponentInclude, RipplePropsBasic>({
        ripple: defineComponent({ name: 'TestRipple' })
      })

      expect(new RippleInclude(naming, undefined, components).render()).toHaveLength(1)
      expect(new RippleInclude(naming, () => undefined, components).render()).toHaveLength(1)
      expect(new RippleInclude(naming).render()).toEqual([])
      expect(new RippleInclude(naming, undefined, new DesignComponents({})).render()).toEqual([])
    })

    it('should isolate subclass names and enabled state across independent instances', () => {
      const RippleComponent = defineComponent({ name: 'TestRipple' })
      const components = new DesignComponents<RippleComponentInclude, RipplePropsBasic>({
        ripple: RippleComponent
      })
      const firstEnabled = new EnabledInclude({ disabled: false })
      const secondEnabled = new EnabledInclude({ disabled: true })

      const first = new RippleInclude(new DesignName('d1.button'), () => firstEnabled, components)
      const second = new RippleInclude(new DesignName('d1.chip'), () => secondEnabled, components)

      const firstNodes = first.render()
      const secondNodes = second.render()

      expect(firstNodes).toHaveLength(1)
      expect(firstNodes[0]?.props?.class).toBe('d1-button__ripple')
      expect(secondNodes).toEqual([])
    })
  })
})
