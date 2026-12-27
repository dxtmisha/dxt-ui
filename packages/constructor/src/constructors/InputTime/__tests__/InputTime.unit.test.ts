// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputTime } from '../InputTime'
import type { InputTimeProps } from '../props'

class InputTimeInspectable extends InputTime {
  hasCreated(name: 'event' | 'form' | 'timePicker' | 'validation' | 'window'): boolean {
    return this.hasInstance(name)
  }
}

describe('InputTime unit', () => {
  it('should initialize event and validation immediately and skip form when name is omitted', () => {
    const scope = effectScope()
    const instance = scope.run(() => new InputTimeInspectable(
      reactive<InputTimeProps>({ locale: 'en-US' }),
      ref<HTMLInputElement>(),
      new DesignName('d-input-time')
    ))!

    expect(instance.hasCreated('event')).toBe(true)
    expect(instance.hasCreated('validation')).toBe(true)
    expect(instance.hasCreated('form')).toBe(false)
    expect(instance.hasCreated('timePicker')).toBe(false)
    expect(instance.hasCreated('window')).toBe(false)
    scope.stop()
  })
})
