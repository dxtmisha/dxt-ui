import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { InputPassword } from '../InputPassword'
import type { TextInclude } from '../../../classes/TextInclude'
import type { FieldVisibilityInclude } from '../../../classes/Field/FieldVisibilityInclude'
import type { InputProps } from '../props'

describe('InputPassword', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createDependencies = () => {
    const visibilityRef = ref(false)
    const mockText = {
      show: 'Show Password',
      hide: 'Hide Password'
    } as unknown as TextInclude
    const mockVisibility = {
      item: visibilityRef,
      toggle: vi.fn(() => {
        visibilityRef.value = !visibilityRef.value
      })
    } as unknown as FieldVisibilityInclude
    const getText = vi.fn(() => mockText)
    const getVisibility = vi.fn(() => mockVisibility)

    return {
      visibilityRef,
      mockText,
      mockVisibility,
      getText,
      getVisibility
    }
  }

  describe('Static predicate and type detection', () => {
    it('should evaluate InputPassword.is accurately for password, non-password, and omitted props', () => {
      expect(InputPassword.is(undefined)).toBe(false)
      expect(InputPassword.is({})).toBe(false)
      expect(InputPassword.is({ type: 'text' })).toBe(false)
      expect(InputPassword.is({ type: 'email' })).toBe(false)
      expect(InputPassword.is({ type: 'number' })).toBe(false)
      expect(InputPassword.is({ type: 'password' })).toBe(true)
    })

    it('should keep text and visibility getters lazy until needed on password type', () => {
      const props = reactive<InputProps>({ type: 'text' })
      const { getText, getVisibility, mockVisibility } = createDependencies()
      const inputPassword = new InputPassword(props, getText, getVisibility)

      expect(getText).not.toHaveBeenCalled()
      expect(getVisibility).not.toHaveBeenCalled()
      expect(inputPassword.is()).toBe(false)
      expect(inputPassword.icon).toBeUndefined()

      inputPassword.toggle()
      expect(getText).not.toHaveBeenCalled()
      expect(getVisibility).not.toHaveBeenCalled()
      expect(mockVisibility.toggle).not.toHaveBeenCalled()
    })
  })

  describe('Password visibility toggle and icon configuration', () => {
    it('should return interactive icon properties and toggle visibility state back and forth', () => {
      const props = reactive<InputProps>({
        type: 'password',
        iconVisibility: 'eye-open',
        iconVisibilityOff: 'eye-closed'
      })
      const { visibilityRef, mockVisibility, getText, getVisibility } = createDependencies()
      const inputPassword = new InputPassword(props, getText, getVisibility)

      expect(inputPassword.is()).toBe(true)
      expect(inputPassword.icon).toEqual({
        active: false,
        icon: 'eye-open',
        iconActive: 'eye-closed',
        dynamic: true,
        ariaLabel: 'Show Password'
      })

      inputPassword.toggle()
      expect(mockVisibility.toggle).toHaveBeenCalledTimes(1)
      expect(visibilityRef.value).toBe(true)
      expect(inputPassword.icon).toEqual({
        active: true,
        icon: 'eye-open',
        iconActive: 'eye-closed',
        dynamic: true,
        ariaLabel: 'Hide Password'
      })

      inputPassword.toggle()
      expect(mockVisibility.toggle).toHaveBeenCalledTimes(2)
      expect(visibilityRef.value).toBe(false)
      expect(inputPassword.icon?.active).toBe(false)
      expect(inputPassword.icon?.ariaLabel).toBe('Show Password')
    })

    it('should react to dynamic props.type transitions and handle omitted icon names', () => {
      const props = reactive<InputProps>({ type: 'text' })
      const { mockVisibility, getText, getVisibility } = createDependencies()
      const inputPassword = new InputPassword(props, getText, getVisibility)

      expect(inputPassword.is()).toBe(false)
      expect(inputPassword.icon).toBeUndefined()

      props.type = 'password'
      expect(inputPassword.is()).toBe(true)
      expect(inputPassword.icon).toEqual({
        active: false,
        icon: undefined,
        iconActive: undefined,
        dynamic: true,
        ariaLabel: 'Show Password'
      })

      inputPassword.toggle()
      expect(mockVisibility.toggle).toHaveBeenCalledTimes(1)

      props.type = 'text'
      expect(inputPassword.is()).toBe(false)
      expect(inputPassword.icon).toBeUndefined()

      inputPassword.toggle()
      expect(mockVisibility.toggle).toHaveBeenCalledTimes(1)
    })
  })
})
