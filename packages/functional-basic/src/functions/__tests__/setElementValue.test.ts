/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { setElementValue } from '../setElementValue'

describe('setElementValue', () => {
  let originalWindow: typeof window

  beforeEach(() => {
    originalWindow = globalThis.window
  })

  afterEach(() => {
    globalThis.window = originalWindow
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  describe('Standard form controls (input, textarea, select, selectors)', () => {
    it('should set text, whitespace, boolean, number (including 0), Unicode, and clear on nullish values', () => {
      const textInput = document.createElement('input')
      const numberInput = document.createElement('input')
      numberInput.type = 'number'

      expect(setElementValue(textInput, 'Nguyễn — Привет 🚀')).toBe(true)
      expect(textInput.value).toBe('Nguyễn — Привет 🚀')

      expect(setElementValue(textInput, '  keep spaces  ')).toBe(true)
      expect(textInput.value).toBe('  keep spaces  ')

      expect(setElementValue(textInput, false)).toBe(true)
      expect(textInput.value).toBe('false')

      expect(setElementValue(textInput, null)).toBe(true)
      expect(textInput.value).toBe('')

      expect(setElementValue(numberInput, 0)).toBe(true)
      expect(numberInput.value).toBe('0')

      expect(setElementValue(numberInput, undefined)).toBe(true)
      expect(numberInput.value).toBe('')

      expectTypeOf(setElementValue(textInput, 'abc')).toEqualTypeOf<boolean>()
    })

    it('should resolve CSS selector strings via getElement', () => {
      const input = document.createElement('input')
      input.id = 'target-input'
      document.body.appendChild(input)

      expect(setElementValue('#target-input', 'selected')).toBe(true)
      expect(input.value).toBe('selected')
      expect(setElementValue('#missing-input', 'selected')).toBe(false)
    })

    it('should set values on textarea and select elements', () => {
      const textarea = document.createElement('textarea')
      const select = document.createElement('select')
      const optionA = document.createElement('option')
      optionA.value = 'a'
      const optionB = document.createElement('option')
      optionB.value = 'b'
      select.append(optionA, optionB)

      expect(setElementValue(textarea, 'multiline\ntext')).toBe(true)
      expect(textarea.value).toBe('multiline\ntext')

      expect(setElementValue(select, 'b')).toBe(true)
      expect(select.value).toBe('b')
    })

    it('should set checkbox and single radio checked states', () => {
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'

      expect(setElementValue(checkbox, true)).toBe(true)
      expect(checkbox.checked).toBe(true)

      expect(setElementValue(checkbox, 0)).toBe(true)
      expect(checkbox.checked).toBe(false)

      const radio = document.createElement('input')
      radio.type = 'radio'
      radio.value = 'pro'

      expect(setElementValue(radio, 'pro')).toBe(true)
      expect(radio.checked).toBe(true)

      expect(setElementValue(radio, 'free')).toBe(true)
      expect(radio.checked).toBe(false)

      const emptyValueRadio = document.createElement('input')
      emptyValueRadio.type = 'radio'
      emptyValueRadio.value = ''

      expect(setElementValue(emptyValueRadio, '')).toBe(true)
      expect(emptyValueRadio.checked).toBe(true)

      expect(setElementValue(emptyValueRadio, undefined)).toBe(true)
      expect(emptyValueRadio.checked).toBe(false)
    })
  })

  describe('RadioNodeList and grouped controls', () => {
    it('should update radio groups and non-radio grouped inputs in a RadioNodeList', () => {
      const form = document.createElement('form')

      const radio1 = document.createElement('input')
      radio1.type = 'radio'
      radio1.name = 'tier'
      radio1.value = 'free'

      const radio2 = document.createElement('input')
      radio2.type = 'radio'
      radio2.name = 'tier'
      radio2.value = 'gold'

      const hidden = document.createElement('input')
      hidden.type = 'hidden'
      hidden.name = 'subscribe'
      hidden.value = '0'

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.name = 'subscribe'

      const btn1 = document.createElement('button')
      btn1.name = 'actions'
      const btn2 = document.createElement('button')
      btn2.name = 'actions'

      form.append(radio1, radio2, hidden, checkbox, btn1, btn2)

      const radioList = form.elements.namedItem('tier')
      const mixedList = form.elements.namedItem('subscribe')
      const buttonList = form.elements.namedItem('actions')

      expect(setElementValue(radioList, 'gold')).toBe(true)
      expect(radio1.checked).toBe(false)
      expect(radio2.checked).toBe(true)

      expect(setElementValue(radioList, undefined)).toBe(true)
      expect(radio1.checked).toBe(false)
      expect(radio2.checked).toBe(false)

      expect(setElementValue(mixedList, true)).toBe(true)
      expect(checkbox.checked).toBe(true)
      expect(hidden.value).toBe('true')

      expect(setElementValue(buttonList, 'ignored')).toBe(false)
    })
  })

  describe('Ignored controls, file inputs, boundary values, and SSR safety', () => {
    it('should ignore button/submit/reset/image inputs, HTMLButtonElement, and non-control elements', () => {
      for (const type of ['button', 'submit', 'reset', 'image'] as const) {
        const input = document.createElement('input')
        input.type = type
        input.value = 'keep'

        expect(setElementValue(input, 'changed')).toBe(false)
        expect(input.value).toBe('keep')
      }

      const button = document.createElement('button')
      button.value = 'btn'
      expect(setElementValue(button, 'changed')).toBe(false)
      expect(button.value).toBe('btn')

      const div = document.createElement('div')
      expect(setElementValue(div, 'text')).toBe(false)
    })

    it('should clear file inputs on empty/nullish/empty-array values, assign File/File[]/FileList, and ignore strings', () => {
      const fileInput = document.createElement('input')
      fileInput.type = 'file'

      expect(setElementValue(fileInput, 'fake-path.png')).toBe(false)
      expect(setElementValue(fileInput, ['fake-path.png'])).toBe(false)
      expect(setElementValue(fileInput, '')).toBe(true)
      expect(setElementValue(fileInput, undefined)).toBe(true)
      expect(setElementValue(fileInput, [])).toBe(true)
      expect(fileInput.value).toBe('')

      const fileA = new File(['hello'], 'a.txt', { type: 'text/plain' })
      const fileB = new File(['world'], 'b.txt', { type: 'text/plain' })

      // Assign FileList directly
      const nativeFiles = fileInput.files
      if (nativeFiles) {
        expect(setElementValue(fileInput, nativeFiles)).toBe(true)
      }

      // Stub DataTransfer to verify File / File[] assignment deterministically in jsdom
      const originalDataTransfer = globalThis.DataTransfer
      const assignedBatches: File[][] = []

      class MockDataTransfer {
        private readonly list: File[] = []
        readonly items = {
          add: (file: File) => {
            this.list.push(file)
          }
        }

        get files(): FileList {
          assignedBatches.push([...this.list])
          return nativeFiles as FileList
        }
      }

      globalThis.DataTransfer = MockDataTransfer as unknown as typeof DataTransfer

      try {
        expect(setElementValue(fileInput, fileA)).toBe(true)
        expect(assignedBatches.at(-1)).toEqual([fileA])

        // Single file input takes only the first file from array
        expect(setElementValue(fileInput, [fileA, fileB])).toBe(true)
        expect(assignedBatches.at(-1)).toEqual([fileA])

        // Multiple file input assigns all File entries
        fileInput.multiple = true
        expect(setElementValue(fileInput, [fileA, fileB])).toBe(true)
        expect(assignedBatches.at(-1)).toEqual([fileA, fileB])

        // Graceful fallback when DataTransfer is unavailable
        globalThis.DataTransfer = undefined as unknown as typeof DataTransfer
        expect(setElementValue(fileInput, fileA)).toBe(false)
      } finally {
        globalThis.DataTransfer = originalDataTransfer
      }
    })

    it('should safely handle null-prototype objects and nullish elements without throwing', () => {
      const input = document.createElement('input')
      const nullProtoObject = Object.create(null) as Record<string, unknown>
      nullProtoObject.key = 'val'

      expect(setElementValue(input, nullProtoObject)).toBe(true)
      expect(input.value).toBe('{"key":"val"}')

      expect(setElementValue(undefined, 'value')).toBe(false)
      expect(setElementValue(null, 'value')).toBe(false)
    })

    it('should return false safely in non-DOM (SSR) environments', () => {
      const input = document.createElement('input')
      // @ts-expect-error simulating SSR without window
      globalThis.window = undefined

      expect(setElementValue(input, 'ssr-value')).toBe(false)
      expect(setElementValue('#target', 'ssr-value')).toBe(false)
      expect(input.value).toBe('')
    })
  })
})
