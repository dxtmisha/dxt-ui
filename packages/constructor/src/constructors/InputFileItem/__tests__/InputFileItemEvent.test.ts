// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import { InputFileItemCrop } from '../InputFileItemCrop'
import { InputFileItemEvent } from '../InputFileItemEvent'
import { InputFileItemFile } from '../InputFileItemFile'
import type { CropAreaCoordinator } from '../../CropArea'
import type { InputFileItemPropsBasic } from '../props'

describe('InputFileItemEvent', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createHelper = (
    props: Partial<InputFileItemPropsBasic> = {},
    withEmits: boolean = true
  ) => {
    const fullProps = reactive(props) as InputFileItemPropsBasic
    const text = new TextInclude(fullProps)
    const crop = new InputFileItemCrop(fullProps, () => text)
    const file = new InputFileItemFile(fullProps, () => crop)
    const emits = withEmits ? vi.fn() : undefined
    const eventHandler = new InputFileItemEvent(fullProps, () => file, emits)

    return { crop, emits, eventHandler, file, fullProps }
  }

  describe('onCrop', () => {
    it('emits crop with resolved FieldFileValue from props.file and crop coordinator', () => {
      const mockFile = new File(['image-bytes'], 'photo.png', { type: 'image/png', lastModified: 1500 })
      const coordinator: CropAreaCoordinator = [10, 20, 30, 40]
      const { emits, eventHandler, file } = createHelper({
        file: mockFile,
        value: { name: 'photo.png', crop: coordinator }
      })

      eventHandler.onCrop()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('crop', file.get())
      expect(emits).toHaveBeenCalledWith('crop', expect.objectContaining({
        file: mockFile,
        name: 'photo.png',
        crop: coordinator
      }))
    })

    it('emits crop with props.value when props.file is not provided', () => {
      const mockValue = { id: 'img-1', name: 'banner.webp', crop: [5, 10, 15, 20] as CropAreaCoordinator }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })

      eventHandler.onCrop()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('crop', file.get())
    })

    it('emits crop with undefined when neither file nor value is provided', () => {
      const { emits, eventHandler } = createHelper()

      eventHandler.onCrop()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('crop', undefined)
    })

    it('preserves this binding when invoked as an unbound callback', () => {
      const mockValue = { id: 'img-2', name: 'avatar.png' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })
      const { onCrop } = eventHandler

      onCrop()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('crop', file.get())
    })
  })

  describe('onDelete', () => {
    it('stops event propagation and emits delete with resolved FieldFileValue from props.file', () => {
      const mockFile = new File([''], 'avatar.jpg', { type: 'image/jpeg', lastModified: 1000 })
      const { emits, eventHandler, file } = createHelper({ file: mockFile })
      const mockEvent = new MouseEvent('click')
      const stopSpy = vi.spyOn(mockEvent, 'stopPropagation')

      eventHandler.onDelete(mockEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('delete', file.get())
    })

    it('stops event propagation for generic DOM Event instances', () => {
      const mockValue = { id: 'file-ev', name: 'notes.txt' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })
      const keyboardEvent = new KeyboardEvent('keydown', { key: 'Enter' })
      const stopSpy = vi.spyOn(keyboardEvent, 'stopPropagation')

      eventHandler.onDelete(keyboardEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('delete', file.get())
    })

    it('emits delete with props.value when file is not provided', () => {
      const mockValue = { id: 'file-123', name: 'report.pdf' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })

      eventHandler.onDelete()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('delete', file.get())
    })

    it('emits delete with undefined when neither file nor value is provided', () => {
      const { emits, eventHandler } = createHelper()

      eventHandler.onDelete()

      expect(emits).toHaveBeenCalledWith('delete', undefined)
    })

    it('preserves this binding when passed as an unbound callback', () => {
      const mockValue = { id: 'file-unbound', name: 'doc.docx' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })
      const mockEvent = new MouseEvent('click')
      const stopSpy = vi.spyOn(mockEvent, 'stopPropagation')
      const { onDelete } = eventHandler

      onDelete(mockEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('delete', file.get())
    })
  })

  describe('onRetry', () => {
    it('stops event propagation and emits retry with resolved FieldFileValue from props.file', () => {
      const mockFile = new File([''], 'data.csv', { type: 'text/csv', lastModified: 2000 })
      const { emits, eventHandler, file } = createHelper({ file: mockFile })
      const mockEvent = new MouseEvent('click')
      const stopSpy = vi.spyOn(mockEvent, 'stopPropagation')

      eventHandler.onRetry(mockEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('retry', file.get())
    })

    it('stops event propagation for generic DOM Event instances', () => {
      const mockValue = { id: 'item-ev', name: 'archive.zip' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })
      const customEvent = new Event('click')
      const stopSpy = vi.spyOn(customEvent, 'stopPropagation')

      eventHandler.onRetry(customEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('retry', file.get())
    })

    it('emits retry with props.value when file is not provided', () => {
      const mockValue = { id: 'item-999', name: 'presentation.key' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })

      eventHandler.onRetry()

      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('retry', file.get())
    })

    it('emits retry with undefined when neither file nor value is provided', () => {
      const { emits, eventHandler } = createHelper()

      eventHandler.onRetry()

      expect(emits).toHaveBeenCalledWith('retry', undefined)
    })

    it('preserves this binding when passed as an unbound callback', () => {
      const mockValue = { id: 'item-unbound', name: 'backup.tar' }
      const { emits, eventHandler, file } = createHelper({ value: mockValue })
      const mockEvent = new MouseEvent('click')
      const stopSpy = vi.spyOn(mockEvent, 'stopPropagation')
      const { onRetry } = eventHandler

      onRetry(mockEvent)

      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('retry', file.get())
    })
  })

  describe('Edge cases, optional emits, reactivity, and instance isolation', () => {
    it('does not throw when emits callback is omitted and still stops event propagation', () => {
      const { eventHandler } = createHelper({ value: { name: 'safe.txt' } }, false)
      const deleteEvent = new MouseEvent('click')
      const retryEvent = new MouseEvent('click')
      const stopDeleteSpy = vi.spyOn(deleteEvent, 'stopPropagation')
      const stopRetrySpy = vi.spyOn(retryEvent, 'stopPropagation')

      expect(() => eventHandler.onCrop()).not.toThrow()
      expect(() => eventHandler.onDelete(deleteEvent)).not.toThrow()
      expect(() => eventHandler.onRetry(retryEvent)).not.toThrow()

      expect(stopDeleteSpy).toHaveBeenCalledTimes(1)
      expect(stopRetrySpy).toHaveBeenCalledTimes(1)
    })

    it('resolves updated file data dynamically when reactive props change between events', () => {
      const firstFile = new File(['a'], 'first.txt', { type: 'text/plain', lastModified: 100 })
      const secondFile = new File(['bb'], 'second.txt', { type: 'text/plain', lastModified: 200 })
      const { emits, eventHandler, fullProps } = createHelper({ file: firstFile })

      eventHandler.onRetry()
      expect(emits).toHaveBeenLastCalledWith('retry', expect.objectContaining({
        file: firstFile,
        name: 'first.txt',
        size: 1
      }))

      fullProps.file = secondFile
      eventHandler.onDelete()
      expect(emits).toHaveBeenLastCalledWith('delete', expect.objectContaining({
        file: secondFile,
        name: 'second.txt',
        size: 2
      }))
    })

    it('keeps separate InputFileItemEvent instances completely isolated', () => {
      const first = createHelper({ value: { id: '1', name: 'one.png' } })
      const second = createHelper({ value: { id: '2', name: 'two.png' } })

      first.eventHandler.onDelete()
      second.eventHandler.onCrop()

      expect(first.emits).toHaveBeenCalledTimes(1)
      expect(first.emits).toHaveBeenCalledWith('delete', expect.objectContaining({ id: '1', name: 'one.png' }))
      expect(second.emits).toHaveBeenCalledTimes(1)
      expect(second.emits).toHaveBeenCalledWith('crop', expect.objectContaining({ id: '2', name: 'two.png' }))
    })
  })
})
