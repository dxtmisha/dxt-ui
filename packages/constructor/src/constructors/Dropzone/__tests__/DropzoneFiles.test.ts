import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { ModelInclude } from '../../../classes/ModelInclude'
import { DropzoneFiles } from '../DropzoneFiles'
import type { DropzoneInput } from '../DropzoneInput'
import type { DropzoneProps } from '../props'
import type { DropzoneEmits } from '../types'

const createMockFileList = (count: number): FileList => {
  const files = Array.from({ length: count }, (_, index) => ({
    name: `file-${index}.txt`,
    size: 128 * (index + 1),
    type: 'text/plain'
  }))

  return {
    length: files.length,
    item: (index: number) => (files[index] ?? null) as unknown as File,
    [Symbol.iterator]: function* () {
      for (const file of files) {
        yield file as unknown as File
      }
    }
  } as unknown as FileList
}

describe('DropzoneFiles', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
    vi.restoreAllMocks()
  })

  describe('Static activation predicate and lazy initialization', () => {
    it('should evaluate DropzoneFiles.is() accurately for files and modelFiles props', () => {
      expect(DropzoneFiles.is()).toBe(false)
      expect(DropzoneFiles.is({})).toBe(false)
      expect(DropzoneFiles.is({ files: createMockFileList(1) })).toBe(true)
      expect(DropzoneFiles.is({ modelFiles: createMockFileList(1) })).toBe(true)
    })

    it('should initialize with undefined item and not call input or model getters eagerly', () => {
      const inputGetter = vi.fn(() => ({ setFiles: vi.fn() } as unknown as DropzoneInput))
      const modelGetter = vi.fn(() => new ModelInclude<FileList | undefined>('files'))
      const files = new DropzoneFiles({}, inputGetter, modelGetter)

      expect(files.get()).toBeUndefined()
      expect(files.item.value).toBeUndefined()
      expect(inputGetter).not.toHaveBeenCalled()
      expect(modelGetter).not.toHaveBeenCalled()
    })
  })

  describe('External v-model prop synchronization (files and modelFiles)', () => {
    it('should initialize from modelFiles ?? files, sync native input on mount, and react to external resets', async () => {
      const initialFiles = createMockFileList(1)
      const replacementFiles = createMockFileList(2)
      const setFilesSpy = vi.fn()
      const emits = vi.fn()
      const props = reactive<DropzoneProps>({
        files: createMockFileList(3),
        modelFiles: initialFiles
      })

      const scope = effectScope()
      scopes.push(scope)
      let files!: DropzoneFiles

      scope.run(() => {
        files = new DropzoneFiles(
          props,
          () => ({ setFiles: setFilesSpy } as unknown as DropzoneInput),
          undefined,
          emits as unknown as ConstrEmit<DropzoneEmits>
        )
        files.onMounted()
      })

      // modelFiles takes precedence over files
      expect(files.get()).toBe(initialFiles)
      expect(setFilesSpy).toHaveBeenCalledWith(initialFiles)
      expect(emits).not.toHaveBeenCalled()

      // External update to new FileList syncs item and native input without spurious emits
      setFilesSpy.mockClear()
      props.modelFiles = undefined
      props.files = replacementFiles
      await nextTick()

      expect(files.get()).toBe(replacementFiles)
      expect(setFilesSpy).toHaveBeenCalledWith(replacementFiles)
      expect(emits).not.toHaveBeenCalled()

      // External reset to undefined clears both DropzoneFiles and native input
      setFilesSpy.mockClear()
      props.files = undefined
      await nextTick()

      expect(files.get()).toBeUndefined()
      expect(setFilesSpy).toHaveBeenCalledWith(undefined)
      expect(emits).not.toHaveBeenCalled()

      // Cleanup on unmount stops watcher via DesignLifecycleAbstract.stopAll()
      setFilesSpy.mockClear()
      files.stopAll()
      props.files = initialFiles
      await nextTick()

      expect(files.get()).toBeUndefined()
      expect(setFilesSpy).not.toHaveBeenCalled()
    })
  })

  describe('Setting files and emitting events', () => {
    it('should store FileList, emit full and lite events when DOM event is provided, and sync model', () => {
      const emits = vi.fn()
      const model = new ModelInclude<FileList | undefined>('files', emits)
      const files = new DropzoneFiles(
        {},
        undefined,
        () => model,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )
      const fileList = createMockFileList(2)
      const domEvent = new Event('change')

      files.set(fileList, domEvent)

      expect(files.get()).toBe(fileList)
      expect(files.item.value).toBe(fileList)

      const expectedPayload = {
        status: true,
        isFull: true,
        value: fileList,
        valueInput: fileList
      }

      expect(emits).toHaveBeenCalledWith('input', domEvent, expectedPayload)
      expect(emits).toHaveBeenCalledWith('change', domEvent, expectedPayload)
      expect(emits).toHaveBeenCalledWith('inputLite', expectedPayload)
      expect(emits).toHaveBeenCalledWith('changeLite', expectedPayload)
      expect(emits).toHaveBeenCalledWith('update:files', fileList)
      expect(emits).toHaveBeenCalledWith('update:modelFiles', fileList)
    })

    it('should emit only lite and model events when no DOM event is passed', () => {
      const emits = vi.fn()
      const model = new ModelInclude<FileList | undefined>('files', emits)
      const files = new DropzoneFiles(
        {},
        undefined,
        () => model,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )
      const fileList = createMockFileList(1)

      files.set(fileList)

      expect(emits).not.toHaveBeenCalledWith('input', expect.anything(), expect.anything())
      expect(emits).not.toHaveBeenCalledWith('change', expect.anything(), expect.anything())
      expect(emits).toHaveBeenCalledWith('inputLite', {
        status: true,
        isFull: true,
        value: fileList,
        valueInput: fileList
      })
      expect(emits).toHaveBeenCalledWith('changeLite', {
        status: true,
        isFull: true,
        value: fileList,
        valueInput: fileList
      })
      expect(emits).toHaveBeenCalledWith('update:files', fileList)
      expect(emits).toHaveBeenCalledWith('update:modelFiles', fileList)
    })

    it('should report isFull as false for an empty FileList with length 0', () => {
      const emits = vi.fn()
      const files = new DropzoneFiles(
        {},
        undefined,
        undefined,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )
      const emptyFileList = createMockFileList(0)

      files.set(emptyFileList)

      expect(files.get()).toBe(emptyFileList)
      expect(emits).toHaveBeenCalledWith('inputLite', {
        status: true,
        isFull: false,
        value: emptyFileList,
        valueInput: emptyFileList
      })
    })

    it('should skip redundant model emission when setting the exact same FileList reference', () => {
      const emits = vi.fn()
      const model = new ModelInclude<FileList | undefined>('files', emits)
      const modelEmitSpy = vi.spyOn(model, 'emit')
      const files = new DropzoneFiles(
        {},
        undefined,
        () => model,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )
      const fileList = createMockFileList(1)

      files.set(fileList)
      expect(modelEmitSpy).toHaveBeenCalledTimes(1)

      files.set(fileList)
      expect(modelEmitSpy).toHaveBeenCalledTimes(1)

      const proxiedFileList = reactive(fileList as unknown as Record<string, unknown>) as unknown as FileList
      files.set(proxiedFileList)
      expect(modelEmitSpy).toHaveBeenCalledTimes(1)
      expect(files.get()).toBe(fileList)
    })
  })

  describe('Clearing files and optional collaborators', () => {
    it('should reset files to undefined and emit cleared payload and model update', () => {
      const emits = vi.fn()
      const model = new ModelInclude<FileList | undefined>('files', emits)
      const files = new DropzoneFiles(
        {},
        undefined,
        () => model,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )
      const fileList = createMockFileList(1)

      files.set(fileList)
      emits.mockClear()

      files.clear()

      expect(files.get()).toBeUndefined()
      expect(emits).toHaveBeenCalledWith('inputLite', {
        status: true,
        isFull: false,
        value: undefined,
        valueInput: undefined
      })
      expect(emits).toHaveBeenCalledWith('changeLite', {
        status: true,
        isFull: false,
        value: undefined,
        valueInput: undefined
      })
      expect(emits).toHaveBeenCalledWith('update:files', undefined)
      expect(emits).toHaveBeenCalledWith('update:modelFiles', undefined)
    })

    it('should not emit model update when clearing already empty files', () => {
      const modelEmit = vi.fn()
      const modelGetter = vi.fn(() => ({ emit: modelEmit } as unknown as ModelInclude<FileList | undefined>))
      const emits = vi.fn()
      const files = new DropzoneFiles(
        {},
        undefined,
        modelGetter,
        emits as unknown as ConstrEmit<DropzoneEmits>
      )

      files.clear()

      expect(modelGetter).not.toHaveBeenCalled()
      expect(modelEmit).not.toHaveBeenCalled()
      expect(emits).toHaveBeenCalledWith('inputLite', expect.objectContaining({ isFull: false, value: undefined }))
    })

    it('should operate safely without props, input, model, or emits callbacks', () => {
      const files = new DropzoneFiles()
      const fileList = createMockFileList(1)

      expect(() => files.onMounted()).not.toThrow()
      expect(() => files.set(fileList, new Event('change'))).not.toThrow()
      expect(files.get()).toBe(fileList)
      expect(() => files.clear()).not.toThrow()
      expect(files.get()).toBeUndefined()
    })
  })

  describe('Instance isolation', () => {
    it('should keep file lists isolated between separate instances', () => {
      const first = new DropzoneFiles()
      const second = new DropzoneFiles()
      const fileList = createMockFileList(1)

      first.set(fileList)

      expect(first.get()).toBe(fileList)
      expect(second.get()).toBeUndefined()
    })
  })
})
