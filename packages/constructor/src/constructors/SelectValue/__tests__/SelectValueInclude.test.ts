// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { SelectValueInclude } from '../SelectValueInclude'
import type { SelectValueComponentInclude, SelectValuePropsInclude } from '../basicTypes'

describe('SelectValueInclude', () => {
  it('evaluates is based on disabled prop and components presence', () => {
    const naming = new DesignName('d1.select')
    const components = new DesignComponents<SelectValueComponentInclude, SelectValuePropsInclude>({
      selectValue: () => null
    } as never)

    const enabledInstance = new SelectValueInclude({}, naming, components)
    expect(enabledInstance.is).toBe(true)

    const disabledInstance = new SelectValueInclude({ disabled: true }, naming, components)
    expect(disabledInstance.is).toBe(false)

    const explicitlyEnabledInstance = new SelectValueInclude({ disabled: false }, naming, components)
    expect(explicitlyEnabledInstance.is).toBe(true)

    const withoutComponents = new SelectValueInclude({}, naming)
    expect(withoutComponents.is).toBe(false)
  })

  it('preserves selectValueAttrs.disabled when props.disabled is undefined and overrides when explicit', () => {
    const naming = new DesignName('d1.select')
    const components = new DesignComponents<SelectValueComponentInclude, SelectValuePropsInclude>({
      selectValue: () => null
    } as never)

    const props = reactive<SelectValuePropsInclude>({
      selectValueAttrs: {
        placeholder: 'Pick one',
        disabled: true
      }
    })

    const scope = effectScope()
    let instance!: SelectValueInclude

    scope.run(() => {
      instance = new SelectValueInclude(() => props, naming, components)
    })

    expect(instance.binds.value).toMatchObject({
      placeholder: 'Pick one',
      disabled: true
    })

    props.disabled = false
    expect(instance.binds.value).toMatchObject({
      placeholder: 'Pick one',
      disabled: false
    })

    props.disabled = true
    expect(instance.binds.value).toMatchObject({
      placeholder: 'Pick one',
      disabled: true
    })

    scope.stop()
  })
})
