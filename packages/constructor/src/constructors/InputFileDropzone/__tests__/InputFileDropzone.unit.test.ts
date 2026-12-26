// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { InputFileDropzone } from '../InputFileDropzone'
import type { InputFileDropzoneProps } from '../props'
import type { InputFileDropzoneSlots } from '../types'

describe('InputFileDropzone (Unit)', () => {
  it('should lazily skip label and message when label/message props and slot are absent', () => {
    const props = reactive<InputFileDropzoneProps>({
      accept: '.pdf'
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    expect(instance.hasInstance('label')).toBe(false)
    expect(instance.hasInstance('message')).toBe(false)
    expect(instance.aria).toEqual({ role: 'group' })
    expect(instance.hasInstance('label')).toBe(false)
    expect(instance.hasInstance('message')).toBe(false)

    scope.stop()
  })

  it('should ignore empty fieldMessageAttrs without message content', () => {
    const props = reactive<InputFileDropzoneProps>({
      fieldMessageAttrs: {}
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    expect(instance.aria).toEqual({ role: 'group' })
    expect(instance.hasInstance('message')).toBe(false)

    scope.stop()
  })

  it('should instantiate label with labelId, message, aria-labelledby, aria-describedby, and expose open()', () => {
    const openSpy = vi.fn()
    const emitSpy = vi.fn()

    class StubDropzoneInclude {
      getElement = () => ({ open: openSpy })
      render = () => []
    }

    const props = reactive<InputFileDropzoneProps>({
      label: 'Documents',
      validationMessage: 'File required',
      maxFileSize: 500
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone'),
        undefined,
        { label: () => [] } satisfies InputFileDropzoneSlots,
        emitSpy as never,
        {
          dropzone: StubDropzoneInclude as never
        }
      )
    })

    const aria = instance.aria
    expect(instance.hasInstance('label')).toBe(true)
    expect(instance.hasInstance('message')).toBe(true)
    expect(aria.role).toBe('group')
    expect(aria['aria-labelledby']).toBe(instance.i('label').labelId)
    expect(aria['aria-labelledby']).toBeTruthy()
    expect(aria['aria-describedby']).toBe(instance.i('message').id)
    expect(aria['aria-describedby']).toBeTruthy()

    instance.expose.open()
    expect(openSpy).toHaveBeenCalledTimes(1)

    const validFile = new File(['abc'], 'small.txt', { type: 'text/plain' })
    const largeFile = new File(['x'.repeat(600)], 'big.txt', { type: 'text/plain' })
    instance.i('files').setFiles([validFile, largeFile])
    expect(emitSpy).toHaveBeenCalledWith('add', [validFile])
    expect(emitSpy).toHaveBeenCalledWith('reject', [largeFile])

    scope.stop()
  })

  it('should treat numeric label 0 and string message "0" as present and clear aria-labelledby when removed', () => {
    const props = reactive<InputFileDropzoneProps>({
      label: 0,
      helperMessage: '0'
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    expect(instance.aria['aria-labelledby']).toBe(instance.i('label').labelId)
    expect(instance.aria['aria-describedby']).toBe(instance.i('message').id)

    props.label = undefined
    props.helperMessage = undefined
    expect(instance.aria).toEqual({ role: 'group' })

    scope.stop()
  })

  it('should link label for and dropzone inputAttrs id, aria-describedby, and aria-invalid', () => {
    const props = reactive<InputFileDropzoneProps>({
      label: 'Attachments',
      validationMessage: 'Invalid file'
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    const labelBinds = instance.i('label').binds.value
    const dropzoneBinds = instance.i('dropzone').binds.value
    const messageId = instance.i('message').id

    expect(labelBinds.for).toBeTruthy()
    expect(dropzoneBinds.inputAttrs?.id).toBe(labelBinds.for)
    expect(dropzoneBinds.inputAttrs?.['aria-describedby']).toBe(messageId)
    expect(dropzoneBinds.inputAttrs?.['aria-invalid']).toBe('true')

    props.disabled = true
    expect(instance.i('dropzone').binds.value.inputAttrs?.['aria-describedby']).toBeUndefined()
    expect(instance.i('dropzone').binds.value.inputAttrs?.['aria-invalid']).toBeUndefined()

    props.forceShowMessage = true
    expect(instance.i('dropzone').binds.value.inputAttrs?.['aria-describedby']).toBe(messageId)
    expect(instance.i('dropzone').binds.value.inputAttrs?.['aria-invalid']).toBe('true')

    scope.stop()
  })

  it('should reuse custom dropzoneAttrs.inputAttrs.id and omit label for when custom inputAttrs has no id', () => {
    const propsWithId = reactive<InputFileDropzoneProps>({
      label: 'Files',
      dropzoneAttrs: {
        inputAttrs: {
          id: 'custom-file-input'
        }
      }
    })

    const propsWithoutId = reactive<InputFileDropzoneProps>({
      label: 'Files',
      dropzoneAttrs: {
        inputAttrs: {
          name: 'attachments'
        }
      }
    })

    const scope = effectScope()
    let withId!: InputFileDropzone
    let withoutId!: InputFileDropzone

    scope.run(() => {
      withId = new InputFileDropzone(
        propsWithId,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
      withoutId = new InputFileDropzone(
        propsWithoutId,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    expect(withId.i('label').binds.value.for).toBe('custom-file-input')
    expect(withoutId.i('label').binds.value.for).toBeUndefined()

    scope.stop()
  })

  it('should support fieldMessageAttrs.validationMessage and omit aria-labelledby when only label slot is absent', () => {
    const props = reactive<InputFileDropzoneProps>({
      fieldMessageAttrs: {
        validationMessage: 'Required via attrs'
      }
    })

    const scope = effectScope()
    let instance!: InputFileDropzone

    scope.run(() => {
      instance = new InputFileDropzone(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.inputFileDropzone')
      )
    })

    expect(instance.aria['aria-labelledby']).toBeUndefined()
    expect(instance.aria['aria-describedby']).toBeTruthy()
    expect(instance.i('dropzone').binds.value.inputAttrs?.['aria-invalid']).toBe('true')

    scope.stop()
  })
})
