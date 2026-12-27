// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputDate } from '../InputDate'
import type { InputDateProps } from '../props'

class InputDateInspectable extends InputDate {
  hasCreated(name: 'datePicker' | 'display' | 'event' | 'field' | 'form' | 'validation' | 'value' | 'window'): boolean {
    return this.hasInstance(name)
  }
}

describe('InputDate unit', () => {
  it('should initialize event and validation immediately and skip form when name is omitted', () => {
    const scope = effectScope()
    const props = reactive<InputDateProps>({
      locale: 'en-US'
    })
    const element = ref<HTMLInputElement>()
    const naming = new DesignName('d-input-date')

    const instance = scope.run(() => new InputDateInspectable(props, element, naming))!

    expect(instance.hasCreated('event')).toBe(true)
    expect(instance.hasCreated('validation')).toBe(true)
    expect(instance.hasCreated('form')).toBe(false)
    expect(instance.hasCreated('datePicker')).toBe(false)
    expect(instance.hasCreated('window')).toBe(false)
    expect(instance.aria).toEqual({ 'aria-haspopup': 'dialog' })

    const windowBinds = instance.i('window').binds.value
    expect(windowBinds.adaptive).toBe('menuWindow')
    expect(windowBinds.width).toBe('auto')
    expect(windowBinds.autoClose).toBe(false)
    expect(windowBinds.disabled).toBe(false)

    props.disabled = false
    props.readonly = true
    expect(instance.i('window').binds.value.disabled).toBe(true)

    scope.stop()
  })
})
