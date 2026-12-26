// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi } from 'vitest'

import { InputFileDropzoneEvent } from '../InputFileDropzoneEvent'
import type { InputFileDropzoneFiles } from '../InputFileDropzoneFiles'
import type { DropzoneInclude } from '../../Dropzone'
import type { FieldValidationItem } from '../../../types/fieldTypes'

describe('InputFileDropzoneEvent', () => {
  it('should call dropzone element open on open()', () => {
    const mockOpen = vi.fn()
    const mockGetElement = vi.fn(() => ({ open: mockOpen }))
    const mockFiles = {
      setFiles: vi.fn()
    } as unknown as InputFileDropzoneFiles

    const mockDropzone = {
      getElement: mockGetElement
    } as unknown as DropzoneInclude

    const eventHandler = new InputFileDropzoneEvent(() => mockDropzone, () => mockFiles)

    eventHandler.open()

    expect(mockGetElement).toHaveBeenCalledTimes(1)
    expect(mockOpen).toHaveBeenCalledTimes(1)
  })

  it('should not throw on open() if dropzone element or open method is undefined', () => {
    const mockFiles = {
      setFiles: vi.fn()
    } as unknown as InputFileDropzoneFiles

    const dropzoneWithoutElement = {
      getElement: () => undefined
    } as unknown as DropzoneInclude
    const dropzoneWithoutOpen = {
      getElement: () => ({})
    } as unknown as DropzoneInclude

    const handlerNoElement = new InputFileDropzoneEvent(() => dropzoneWithoutElement, () => mockFiles)
    const handlerNoOpen = new InputFileDropzoneEvent(() => dropzoneWithoutOpen, () => mockFiles)

    expect(() => handlerNoElement.open()).not.toThrow()
    expect(() => handlerNoOpen.open()).not.toThrow()
  })

  it('should call files.setFiles with validation value on onDropzoneInput()', () => {
    const mockSetFiles = vi.fn()
    const mockFiles = {
      setFiles: mockSetFiles
    } as unknown as InputFileDropzoneFiles

    const mockDropzone = {
      getElement: () => ({ open: vi.fn() })
    } as unknown as DropzoneInclude

    const eventHandler = new InputFileDropzoneEvent(() => mockDropzone, () => mockFiles)

    const mockFileList = [new File(['content'], 'test.txt')] as unknown as FileList
    const validationData: FieldValidationItem<FileList | undefined> = {
      value: mockFileList
    }

    const event = new Event('input')

    eventHandler.onDropzoneInput(event, validationData)

    expect(mockSetFiles).toHaveBeenCalledTimes(1)
    expect(mockSetFiles).toHaveBeenCalledWith(mockFileList)
  })
})
