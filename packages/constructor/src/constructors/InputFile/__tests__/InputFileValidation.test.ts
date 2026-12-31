// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { FieldAttributesInclude } from '../../../classes/Field/FieldAttributesInclude'
import { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import { InputFileValidation } from '../InputFileValidation'
import type { InputFileValue } from '../basicTypes'
import type { InputFileProps } from '../props'

describe('InputFileValidation', () => {
  const create = (initial: InputFileProps) => {
    const props = reactive<InputFileProps>(initial)
    const scope = effectScope()
    const validation = scope.run(() => {
      const attributes = new FieldAttributesInclude(props, undefined, undefined, undefined, 'file')
      const value = new FieldValueInclude<InputFileValue>(props, undefined, undefined, false)

      return new InputFileValidation(
        props,
        () => attributes,
        () => value,
        undefined,
        undefined,
        undefined,
        ref(true)
      )
    })!

    return { validation, scope }
  }

  it.each([
    ['a missing value', undefined],
    ['an empty list', []]
  ])('fails a required field with %s', (_, modelValue) => {
    const { validation, scope } = create({ required: true, modelValue })

    expect(validation.checkValidity()).toBe(false)
    expect(validation.message).not.toBe('')
    scope.stop()
  })

  it('accepts a saved file that is known only by its name', () => {
    const { validation, scope } = create({ required: true, modelValue: [{ name: 'saved.txt' }] })

    expect(validation.checkValidity()).toBe(true)
    expect(validation.message).toBe('')
    scope.stop()
  })

  it('accepts an empty list when the field is not required', () => {
    const { validation, scope } = create({ modelValue: [] })

    expect(validation.checkValidity()).toBe(true)
    scope.stop()
  })

  it('keeps the message passed by the parent even when files are listed', () => {
    const { validation, scope } = create({ validationMessage: 'Upload failed', modelValue: [{ id: 1 }] })

    expect(validation.checkValidity()).toBe(false)
    expect(validation.message).toBe('Upload failed')
    scope.stop()
  })
})
