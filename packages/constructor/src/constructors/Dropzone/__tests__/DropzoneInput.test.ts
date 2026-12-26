// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { DropzoneEvents } from '../DropzoneEvents'
import { DropzoneFiles } from '../DropzoneFiles'
import { DropzoneInput } from '../DropzoneInput'
import type { DropzoneProps } from '../props'
import type { DropzoneEmits } from '../types'

function buildFileList(items: readonly File[]): FileList {
  const fileList = Object.create(FileList.prototype) as Record<number | string | symbol, unknown>

  items.forEach((file, index) => {
    fileList[index] = file
  })

  Object.defineProperty(fileList, 'length', {
    value: items.length,
    enumerable: false
  })
  fileList.item = (index: number): File | null => items[index] ?? null
  fileList[Symbol.iterator] = function* () {
    for (const file of items) {
      yield file
    }
  }

  return fileList as unknown as FileList
}

describe('DropzoneInput', () => {
  const originalDataTransfer = globalThis.DataTransfer

  beforeEach(() => {
    class MockDataTransfer {
      private readonly list: File[] = []

      readonly items = {
        add: (file: File): void => {
          this.list.push(file)
        }
      }

      get files(): FileList {
        return buildFileList(this.list)
      }
    }

    globalThis.DataTransfer = MockDataTransfer as unknown as typeof DataTransfer
  })

  afterEach(() => {
    globalThis.DataTransfer = originalDataTransfer
    vi.restoreAllMocks()
  })

  const invokeHandlers = (handler: unknown, ...args: unknown[]) => {
    if (Array.isArray(handler)) {
      handler.forEach(item => (item as (...params: unknown[]) => void)(...args))
    } else if (typeof handler === 'function') {
      ;(handler as (...params: unknown[]) => void)(...args)
    }
  }

  describe('Lazy dependency wiring and base bindings', () => {
    it('should not invoke dependency getters eagerly in constructor and should build file input binds', () => {
      const props = reactive<DropzoneProps>({
        accept: 'image/png,image/jpeg',
        multiple: true
      })
      const eventsInstance = new DropzoneEvents(props)
      const filesInstance = new DropzoneFiles()
      const eventsGetter = vi.fn(() => eventsInstance)
      const filesGetter = vi.fn(() => filesInstance)

      const input = new DropzoneInput(props, eventsGetter, filesGetter)

      expect(eventsGetter).not.toHaveBeenCalled()
      expect(filesGetter).not.toHaveBeenCalled()

      const binds = input.binds

      expect(eventsGetter).toHaveBeenCalledTimes(1)
      expect(filesGetter).not.toHaveBeenCalled()
      expect(binds.ref).toBe(input.element)
      expect(binds.key).toBe('input')
      expect(binds.type).toBe('file')
      expect(binds.accept).toBe('image/png,image/jpeg')
      expect(binds.multiple).toBe(true)
      expect(binds.disabled).toBeUndefined()
      expect(typeof binds.onDragenter).toBe('function')
      expect(typeof binds.onDragover).toBe('function')
      expect(typeof binds.onDragleave).toBe('function')
      expect(Array.isArray(binds.onDrop) || typeof binds.onDrop === 'function').toBe(true)
      expect(typeof binds.onFocus).toBe('function')
      expect(typeof binds.onBlur).toBe('function')
      expect(typeof binds.onClick).toBe('function')
      expect(typeof binds.onChange).toBe('function')
    })

    it('should mark input disabled when disabled or readonly prop is true', () => {
      const props = reactive<DropzoneProps>({ disabled: false, readonly: true })
      const eventsInstance = new DropzoneEvents(props)
      const filesInstance = new DropzoneFiles()
      const input = new DropzoneInput(props, () => eventsInstance, () => filesInstance)

      expect(input.binds.disabled).toBe(true)

      props.readonly = false
      props.disabled = true
      expect(input.binds.disabled).toBe(true)

      props.disabled = false
      expect(input.binds.disabled).toBeFalsy()
    })
  })

  describe('External inputAttrs merging via mergeProps', () => {
    it('should preserve external attributes, classes, styles, and compose event listeners without overwriting', () => {
      const externalChange = vi.fn()
      const externalFocus = vi.fn()
      const externalBlur = vi.fn()
      const externalClick = vi.fn()
      const externalDrop = vi.fn()
      const emits = vi.fn()

      const props = reactive<DropzoneProps>({
        inputAttrs: {
          'id': 'upload-field',
          'name': 'attachments',
          'class': 'custom-input',
          'style': { cursor: 'pointer' },
          'data-testid': 'file-input',
          'onChange': externalChange,
          'onFocus': externalFocus,
          'onBlur': externalBlur,
          'onClick': externalClick,
          'onDrop': externalDrop
        }
      })

      const eventsInstance = new DropzoneEvents(props)
      const filesInstance = new DropzoneFiles(props, undefined, undefined, emits as unknown as ConstrEmit<DropzoneEmits>)
      const setFilesSpy = vi.spyOn(filesInstance, 'set')
      const input = new DropzoneInput(
        props,
        () => eventsInstance,
        () => filesInstance,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )

      const binds = input.binds

      expect(binds.id).toBe('upload-field')
      expect(binds.name).toBe('attachments')
      expect(binds.class).toBe('custom-input')
      expect(binds.style).toEqual({ cursor: 'pointer' })
      expect(binds['data-testid']).toBe('file-input')

      const focusEvent = new FocusEvent('focus')
      invokeHandlers(binds.onFocus, focusEvent)
      expect(externalFocus).toHaveBeenCalledWith(focusEvent)
      expect(emits).toHaveBeenCalledWith('focus', focusEvent)

      const blurEvent = new FocusEvent('blur')
      invokeHandlers(binds.onBlur, blurEvent)
      expect(externalBlur).toHaveBeenCalledWith(blurEvent)
      expect(emits).toHaveBeenCalledWith('blur', blurEvent)

      invokeHandlers(binds.onClick)
      expect(externalClick).toHaveBeenCalledTimes(1)

      ;(eventsInstance.binds.onDragenter as () => void)()
      expect(eventsInstance.enter.value).toBe(true)
      invokeHandlers(binds.onDrop)
      expect(externalDrop).toHaveBeenCalledTimes(1)
      expect(eventsInstance.enter.value).toBe(false)

      const changeEvent = new Event('change')
      invokeHandlers(binds.onChange, changeEvent)
      expect(externalChange).toHaveBeenCalledWith(changeEvent)
      expect(setFilesSpy).toHaveBeenCalledWith(undefined, changeEvent)
    })

    it('should ignore undefined values in inputAttrs and protect disabled, ref, and type invariants', () => {
      const props = reactive<DropzoneProps>({
        accept: '.png,.jpg',
        multiple: true,
        disabled: false,
        readonly: true,
        inputAttrs: {
          accept: undefined,
          multiple: undefined,
          disabled: false,
          type: 'text',
          ref: undefined
        }
      })

      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => new DropzoneFiles()
      )

      const binds = input.binds

      expect(binds.accept).toBe('.png,.jpg')
      expect(binds.multiple).toBe(true)
      expect(binds.disabled).toBe(true)
      expect(binds.type).toBe('file')
      expect(binds.ref).toBe(input.element)

      props.readonly = false
      props.inputAttrs = { disabled: true }
      expect(input.binds.disabled).toBe(true)

      props.inputAttrs = { disabled: false }
      expect(input.binds.disabled).toBeUndefined()
    })
  })

  describe('DOM interactions: open, clear, setFiles, click, focus, blur, change, and drop', () => {
    it('should click input element on open() when enabled and block when disabled or readonly', () => {
      const props = reactive<DropzoneProps>({})
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => new DropzoneFiles()
      )

      const domInput = document.createElement('input')
      domInput.type = 'file'
      const clickSpy = vi.spyOn(domInput, 'click')
      input.element.value = domInput

      input.open()
      expect(clickSpy).toHaveBeenCalledTimes(1)

      props.disabled = true
      input.open()
      expect(clickSpy).toHaveBeenCalledTimes(1)

      props.disabled = false
      props.readonly = true
      input.open()
      expect(clickSpy).toHaveBeenCalledTimes(1)
    })

    it('should safely handle open(), clear(), and setFiles() when element ref is undefined', () => {
      const props = reactive<DropzoneProps>({})
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => new DropzoneFiles()
      )

      expect(() => input.open()).not.toThrow()
      expect(() => input.clear()).not.toThrow()
      expect(() => input.setFiles(buildFileList([new File(['a'], 'a.txt')]))).not.toThrow()
    })

    it('should clear input on clear() and onClick, while preserving uploaded files on focus', () => {
      const props = reactive<DropzoneProps>({})
      const emits = vi.fn()
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => new DropzoneFiles(),
        emits as unknown as ConstrEmit<DropzoneEmits>
      )

      const uploadedFiles = buildFileList([new File(['report'], 'report.pdf', { type: 'application/pdf' })])
      const mockElement = {
        value: 'C:\\fakepath\\report.pdf',
        files: uploadedFiles
      } as unknown as HTMLInputElement
      input.element.value = mockElement

      // Focusing input (e.g. Tab navigation in a form) MUST NOT wipe selected files!
      const focusEvent = new FocusEvent('focus')
      ;(input.binds.onFocus as (event: FocusEvent) => void)(focusEvent)
      expect(mockElement.value).toBe('C:\\fakepath\\report.pdf')
      expect(mockElement.files).toBe(uploadedFiles)
      expect(emits).toHaveBeenCalledWith('focus', focusEvent)

      // Clicking input clears value right before opening OS file picker
      ;(input.binds.onClick as () => void)()
      expect(mockElement.value).toBe('')
      expect(mockElement.files).toBeNull()

      // Imperative setFiles and clear()
      const domInput = document.createElement('input')
      domInput.type = 'file'
      let assignedFiles: FileList | null = null
      Object.defineProperty(domInput, 'files', {
        configurable: true,
        get: () => assignedFiles,
        set: (next: FileList | null) => {
          assignedFiles = next
        }
      })
      input.element.value = domInput

      input.setFiles(uploadedFiles)
      expect(domInput.files).toBe(uploadedFiles)

      input.setFiles(undefined)
      expect(domInput.files).toBeNull()

      // Resilient against WebIDL TypeError when synthetic FileList is rejected by native setter
      Object.defineProperty(domInput, 'files', {
        configurable: true,
        get: () => null,
        set: () => {
          throw new TypeError('Failed to convert value to FileList')
        }
      })
      expect(() => input.setFiles(uploadedFiles)).not.toThrow()
    })

    it('should suppress focus, blur, click-clear, change, and drop when disabled or readonly is true', () => {
      const props = reactive<DropzoneProps>({ disabled: true })
      const emits = vi.fn()
      const filesInstance = new DropzoneFiles()
      const setSpy = vi.spyOn(filesInstance, 'set')
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => filesInstance,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )

      const mockFiles = buildFileList([new File(['locked'], 'locked.pdf', { type: 'application/pdf' })])
      const mockElement = {
        value: 'C:\\fakepath\\locked.pdf',
        files: mockFiles
      } as unknown as HTMLInputElement
      input.element.value = mockElement

      const changeEvent = new Event('change')
      Object.defineProperty(changeEvent, 'target', {
        value: { files: mockFiles }
      })
      const dropEvent = {
        preventDefault: vi.fn(),
        dataTransfer: { files: mockFiles }
      } as unknown as DragEvent

      ;(input.binds.onFocus as (event: FocusEvent) => void)(new FocusEvent('focus'))
      ;(input.binds.onBlur as (event: FocusEvent) => void)(new FocusEvent('blur'))
      ;(input.binds.onClick as () => void)()
      ;(input.binds.onChange as (event: Event) => void)(changeEvent)
      invokeHandlers(input.binds.onDrop, dropEvent)

      expect(emits).not.toHaveBeenCalled()
      expect(setSpy).not.toHaveBeenCalled()
      expect(mockElement.value).toBe('C:\\fakepath\\locked.pdf')

      props.disabled = false
      props.readonly = true

      ;(input.binds.onFocus as (event: FocusEvent) => void)(new FocusEvent('focus'))
      ;(input.binds.onBlur as (event: FocusEvent) => void)(new FocusEvent('blur'))
      ;(input.binds.onClick as () => void)()
      ;(input.binds.onChange as (event: Event) => void)(changeEvent)
      invokeHandlers(input.binds.onDrop, dropEvent)

      expect(emits).not.toHaveBeenCalled()
      expect(setSpy).not.toHaveBeenCalled()
      expect(mockElement.value).toBe('C:\\fakepath\\locked.pdf')
    })

    it('should forward target.files on change and handle null target safely', () => {
      const props = reactive<DropzoneProps>({})
      const filesInstance = new DropzoneFiles()
      const setSpy = vi.spyOn(filesInstance, 'set')
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => filesInstance
      )

      const mockFiles = { length: 1 } as unknown as FileList
      const mockTarget = { files: mockFiles } as unknown as HTMLInputElement
      const changeEvent = new Event('change')
      Object.defineProperty(changeEvent, 'target', { value: mockTarget })

      ;(input.binds.onChange as (event: Event) => void)(changeEvent)
      expect(setSpy).toHaveBeenCalledWith(mockFiles, changeEvent)

      const nullTargetEvent = new Event('change')
      ;(input.binds.onChange as (event: Event) => void)(nullTargetEvent)
      expect(setSpy).toHaveBeenCalledWith(undefined, nullTargetEvent)
    })

    it('stops checking files at the first match and reuses a single accepted FileList', () => {
      const props = { accept: '.pdf', multiple: false }
      const files = new DropzoneFiles()
      const set = vi.spyOn(files, 'set')
      const input = new DropzoneInput(props, () => new DropzoneEvents(props), () => files)
      const accepted = new File([], 'first.pdf')
      const remaining = new File([], 'second.pdf')
      const readName = vi.spyOn(remaining, 'name', 'get')
      const selection = buildFileList([new File([], 'skip.txt'), accepted, remaining])

      invokeHandlers(input.binds.onChange, { target: { files: selection } })
      expect(set.mock.calls[0]?.[0]?.item(0)).toBe(accepted)
      expect(readName).not.toHaveBeenCalled()

      const single = buildFileList([accepted])
      invokeHandlers(input.binds.onChange, { target: { files: single } })
      expect(set.mock.calls[1]?.[0]).toBe(single)
    })

    it('should extract, filter by accept (extension, wildcard MIME, exact MIME), and slice by multiple on drop and change', () => {
      const props = reactive<DropzoneProps>({
        accept: '.pdf, image/*, text/plain',
        multiple: false
      })
      const filesInstance = new DropzoneFiles()
      const setSpy = vi.spyOn(filesInstance, 'set')
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => filesInstance
      )

      const domInput = document.createElement('input')
      domInput.type = 'file'
      let assignedFiles: FileList | null = null
      Object.defineProperty(domInput, 'files', {
        configurable: true,
        get: () => assignedFiles,
        set: (next: FileList | null) => {
          assignedFiles = next
        }
      })
      input.element.value = domInput

      const rejectedJson = new File(['{}'], 'config.json', { type: 'application/json' })
      const acceptedImage = new File(['png'], 'Photo.PNG', { type: 'image/png' })
      const acceptedPdf = new File(['pdf'], 'Document.PDF', { type: '' })
      const acceptedText = new File(['hi'], 'readme.md', { type: 'text/plain; charset=utf-8' })

      // 1. Dropping only unaccepted files is ignored cleanly
      const badDropEvent = {
        preventDefault: vi.fn(),
        dataTransfer: { files: buildFileList([rejectedJson]) }
      } as unknown as DragEvent
      invokeHandlers(input.binds.onDrop, badDropEvent)
      expect(badDropEvent.preventDefault).toHaveBeenCalledTimes(1)
      expect(setSpy).not.toHaveBeenCalled()

      // 2. Dropping multiple mixed files when multiple=false keeps first matching file
      const mixedDropEvent = {
        preventDefault: vi.fn(),
        dataTransfer: { files: buildFileList([rejectedJson, acceptedImage, acceptedPdf]) }
      } as unknown as DragEvent
      invokeHandlers(input.binds.onDrop, mixedDropEvent)
      expect(setSpy).toHaveBeenCalledTimes(1)
      const singleDroppedList = setSpy.mock.calls[0]?.[0]
      expect(singleDroppedList?.length).toBe(1)
      expect(singleDroppedList?.item(0)?.name).toBe('Photo.PNG')
      expect(domInput.files?.length).toBe(1)

      // 3. Enabling multiple=true keeps all matching files across extension, wildcard MIME, and exact MIME
      setSpy.mockClear()
      props.multiple = true
      domInput.multiple = true
      const multiDropEvent = {
        preventDefault: vi.fn(),
        dataTransfer: { files: buildFileList([rejectedJson, acceptedImage, acceptedPdf, acceptedText]) }
      } as unknown as DragEvent
      invokeHandlers(input.binds.onDrop, multiDropEvent)
      expect(setSpy).toHaveBeenCalledTimes(1)
      const multiDroppedList = setSpy.mock.calls[0]?.[0]
      expect(multiDroppedList?.length).toBe(3)
      expect(Array.from(multiDroppedList ?? []).map(item => item.name)).toEqual([
        'Photo.PNG',
        'Document.PDF',
        'readme.md'
      ])

      // 4. Selecting only unaccepted files via change clears input and does not accept
      setSpy.mockClear()
      const badChangeEvent = new Event('change')
      Object.defineProperty(badChangeEvent, 'target', {
        value: { files: buildFileList([rejectedJson]) }
      })
      ;(input.binds.onChange as (event: Event) => void)(badChangeEvent)
      expect(setSpy).not.toHaveBeenCalled()
      expect(domInput.files).toBeNull()
    })

    it('should accept any file when accept is */* and survive WebIDL TypeError in clear()', () => {
      const props = reactive<DropzoneProps>({
        accept: '*/*',
        multiple: true
      })
      const filesInstance = new DropzoneFiles()
      const setSpy = vi.spyOn(filesInstance, 'set')
      const input = new DropzoneInput(
        props,
        () => new DropzoneEvents(props),
        () => filesInstance,
        undefined,
        () => 'internal-desc'
      )

      const unknownFile = new File(['raw'], 'data.unknown', { type: '' })
      const pdfFile = new File(['pdf'], 'spec.pdf', { type: 'application/pdf' })
      const selection = buildFileList([unknownFile, pdfFile])

      invokeHandlers(input.binds.onChange, { target: { files: selection } })
      expect(setSpy).toHaveBeenCalledTimes(1)
      expect(setSpy.mock.calls[0]?.[0]?.length).toBe(2)

      props.inputAttrs = { 'aria-describedby': 'ext-1  internal-desc  ext-2' }
      expect(input.binds['aria-describedby']).toBe('ext-1 internal-desc ext-2')

      const strictInput = document.createElement('input')
      strictInput.type = 'file'
      Object.defineProperty(strictInput, 'files', {
        configurable: true,
        get: () => null,
        set: () => {
          throw new TypeError('Failed to set files to null')
        }
      })
      input.element.value = strictInput
      expect(() => input.clear()).not.toThrow()
    })
  })
})
