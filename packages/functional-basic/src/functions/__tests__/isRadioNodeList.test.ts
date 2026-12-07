/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { isRadioNodeList } from '../isRadioNodeList'

describe('isRadioNodeList', () => {
  let originalRadioNodeList: typeof RadioNodeList

  beforeEach(() => {
    originalRadioNodeList = globalThis.RadioNodeList
  })

  afterEach(() => {
    globalThis.RadioNodeList = originalRadioNodeList
    document.body.innerHTML = ''
  })

  describe('Standard functional requirements (RadioNodeList instances & TypeScript narrowing)', () => {
    it('should return true for form.elements.namedItem RadioNodeList and narrow type to RadioNodeList', () => {
      const form = document.createElement('form')
      const radioA = document.createElement('input')
      radioA.type = 'radio'
      radioA.name = 'plan'
      radioA.value = 'free'

      const radioB = document.createElement('input')
      radioB.type = 'radio'
      radioB.name = 'plan'
      radioB.value = 'pro'

      form.append(radioA, radioB)

      const value: unknown = form.elements.namedItem('plan')

      expect(isRadioNodeList(value)).toBe(true)

      if (isRadioNodeList(value)) {
        expectTypeOf(value).toEqualTypeOf<RadioNodeList>()
        expect(value.length).toBe(2)
      }
    })
  })

  describe('Non-RadioNodeList values, NodeList, falsy traps, and missing global API', () => {
    it('should return false for single Element, NodeList, arrays, primitives, and spoofed Symbol.toStringTag', () => {
      const form = document.createElement('form')
      const singleRadio = document.createElement('input')
      singleRadio.type = 'radio'
      singleRadio.name = 'solo'
      form.append(singleRadio)
      document.body.append(form)

      const nodeList = document.querySelectorAll('input')
      const spoofed = { [Symbol.toStringTag]: 'RadioNodeList', length: 0 }

      expect(isRadioNodeList(form.elements.namedItem('solo'))).toBe(false)
      expect(isRadioNodeList(singleRadio)).toBe(false)
      expect(isRadioNodeList(nodeList)).toBe(false)
      expect(isRadioNodeList(spoofed)).toBe(false)
      expect(isRadioNodeList()).toBe(false)
      expect(isRadioNodeList(undefined)).toBe(false)
      expect(isRadioNodeList(null)).toBe(false)
      expect(isRadioNodeList('')).toBe(false)
      expect(isRadioNodeList(0)).toBe(false)
      expect(isRadioNodeList(false)).toBe(false)
      expect(isRadioNodeList([])).toBe(false)
      expect(isRadioNodeList({})).toBe(false)
    })

    it('should return false safely when global RadioNodeList constructor is unavailable or non-callable', () => {
      const form = document.createElement('form')
      const radioA = document.createElement('input')
      radioA.type = 'radio'
      radioA.name = 'group'
      const radioB = document.createElement('input')
      radioB.type = 'radio'
      radioB.name = 'group'
      form.append(radioA, radioB)

      const radioList = form.elements.namedItem('group')

      globalThis.RadioNodeList = undefined as unknown as typeof RadioNodeList
      expect(isRadioNodeList(radioList)).toBe(false)
      expect(isRadioNodeList(null)).toBe(false)

      globalThis.RadioNodeList = {} as unknown as typeof RadioNodeList
      expect(isRadioNodeList(radioList)).toBe(false)
    })
  })
})
