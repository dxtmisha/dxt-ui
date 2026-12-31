// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref, type EffectScope } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputFile, type InputFileConstructors } from '../InputFile'
import { InputFileFiles } from '../InputFileFiles'
import type { InputFileProps } from '../props'

describe('InputFile (Unit)', () => {
  const scopes: EffectScope[] = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
    document.body.innerHTML = ''
  })

  const create = (
    initial: InputFileProps = {},
    element?: HTMLDivElement,
    constructors?: Partial<InputFileConstructors>
  ) => {
    const props = reactive<InputFileProps>(initial)
    const emits = vi.fn()
    const scope = effectScope()

    scopes.push(scope)

    const instance = scope.run(() => new InputFile(
      props,
      ref(element),
      new DesignName('d1.inputFile'),
      undefined,
      undefined,
      emits,
      constructors
    ))!

    return { instance, props, emits }
  }

  it('creates only the dependencies needed at setup', () => {
    const { instance } = create()

    expect(instance.hasInstance('event')).toBe(true)
    expect(instance.hasInstance('validation')).toBe(true)

    expect(instance.hasInstance('dropzone')).toBe(false)
    expect(instance.hasInstance('eventItem')).toBe(false)
    expect(instance.hasInstance('list')).toBe(false)
    expect(instance.hasInstance('label')).toBe(false)
  })

  it('gives every instance its own input identifier', () => {
    expect(create().instance.inputId).not.toBe(create().instance.inputId)
  })

  it('links the group to the label only when there is one', () => {
    expect(create().instance.aria).not.toHaveProperty('aria-labelledby')

    const { instance } = create({ label: 'Documents' })

    expect(instance.aria.role).toBe('group')
    expect(instance.aria['aria-labelledby']).toBe(instance.i('label').labelId)
  })

  it('focuses the file input of the drop zone', () => {
    const element = document.createElement('div')
    element.innerHTML = '<button></button><input type="file">'
    document.body.appendChild(element)
    const { instance } = create({}, element)

    instance.focus()

    expect(document.activeElement).toBe(element.querySelector('input'))
  })

  it.each(['disabled', 'readonly'] as const)('does not clear a %s field', (state) => {
    const { instance, emits } = create({ [state]: true, modelValue: [{ id: 1 }] })

    instance.clear()

    expect(instance.i('value').get()).toEqual([{ id: 1 }])
    expect(emits).not.toHaveBeenCalled()
  })

  it('emits the model update when cleared', () => {
    const { instance, emits } = create({ modelValue: [{ id: 1 }] })

    instance.clear()

    expect(emits).toHaveBeenCalledWith('update:modelValue', [])
  })

  it('uses a replaced dependency constructor', () => {
    class Files extends InputFileFiles {
      override hasFiles(): boolean {
        return true
      }
    }
    const { instance } = create({}, undefined, { files: Files })

    expect(instance.i('files')).toBeInstanceOf(Files)
    expect(instance.i('list').is).toBe(true)
  })
})
