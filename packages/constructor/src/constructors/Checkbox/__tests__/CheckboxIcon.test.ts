// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { ConstrBind } from '@dxtmisha/functional'

import { CheckboxIcon } from '../CheckboxIcon'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import type { ImagePropsBasic } from '../../Image'
import type { CheckboxProps } from '../props'

describe('CheckboxIcon', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should return iconCheckbox when checked and not loading or indeterminate and preserve return type', () => {
      const props: Readonly<CheckboxProps> = Object.freeze({
        loading: false,
        indeterminate: false,
        iconCheckbox: 'check-icon',
        iconIndeterminate: 'indeterminate-icon'
      })
      const mockValue = {
        boolean: true
      } as unknown as FieldValueInclude<boolean>

      const checkboxIcon = new CheckboxIcon(props, () => mockValue)
      const result = checkboxIcon.item

      expect(result).toEqual({ value: 'check-icon' })
      expectTypeOf(result).toEqualTypeOf<ConstrBind<ImagePropsBasic>>()
    })

    it('should return iconIndeterminate when checked, not loading, and indeterminate is true', () => {
      const props: Readonly<CheckboxProps> = {
        loading: false,
        indeterminate: true,
        iconCheckbox: 'check-icon',
        iconIndeterminate: 'indeterminate-icon'
      }
      const mockValue = {
        boolean: true
      } as unknown as FieldValueInclude<boolean>

      const checkboxIcon = new CheckboxIcon(props, () => mockValue)
      expect(checkboxIcon.item).toEqual({ value: 'indeterminate-icon' })
    })

    it('should react to lazy value getter updates and object icon definitions', () => {
      const props: Readonly<CheckboxProps> = {
        iconCheckbox: { value: 'custom-check', active: true }
      }
      const state = { boolean: false }
      const mockValue = state as unknown as FieldValueInclude<boolean>

      const checkboxIcon = new CheckboxIcon(props, () => mockValue)
      expect(checkboxIcon.item).toEqual({})

      state.boolean = true
      expect(checkboxIcon.item).toEqual({ value: 'custom-check', active: true })
    })

    it('should isolate independent CheckboxIcon instances', () => {
      const first = new CheckboxIcon(
        { iconCheckbox: 'icon-a' },
        () => ({ boolean: true }) as unknown as FieldValueInclude<boolean>
      )
      const second = new CheckboxIcon(
        { iconCheckbox: 'icon-b' },
        () => ({ boolean: false }) as unknown as FieldValueInclude<boolean>
      )

      expect(first.item).toEqual({ value: 'icon-a' })
      expect(second.item).toEqual({})
    })
  })

  describe('Boundary values, loading, indeterminate, and nullish icon inputs', () => {
    it('should return empty object when value.boolean is false even if indeterminate is true', () => {
      const props: Readonly<CheckboxProps> = {
        indeterminate: true,
        iconCheckbox: 'check-icon',
        iconIndeterminate: 'indeterminate-icon'
      }
      const mockValue = {
        boolean: false
      } as unknown as FieldValueInclude<boolean>

      const checkboxIcon = new CheckboxIcon(props, () => mockValue)
      expect(checkboxIcon.item).toEqual({})
    })

    it('should return empty object when loading is true or a truthy progress config object', () => {
      const mockValue = {
        boolean: true
      } as unknown as FieldValueInclude<boolean>

      const booleanLoading = new CheckboxIcon(
        {
          loading: true,
          iconCheckbox: 'check-icon',
          iconIndeterminate: 'indeterminate-icon'
        },
        () => mockValue
      )
      const objectLoading = new CheckboxIcon(
        {
          loading: { circular: true },
          iconCheckbox: 'check-icon',
          iconIndeterminate: 'indeterminate-icon'
        },
        () => mockValue
      )

      expect(booleanLoading.item).toEqual({})
      expect(objectLoading.item).toEqual({})

      const hiddenObjectLoading = new CheckboxIcon(
        {
          loading: { visible: false },
          iconCheckbox: 'check-icon',
          iconIndeterminate: 'indeterminate-icon'
        },
        () => mockValue
      )
      expect(hiddenObjectLoading.item).toEqual({ value: 'check-icon' })
    })

    it('should return empty object when iconCheckbox or iconIndeterminate is null or undefined', () => {
      const mockValue = {
        boolean: true
      } as unknown as FieldValueInclude<boolean>

      const nullChecked = new CheckboxIcon({ iconCheckbox: null }, () => mockValue)
      const undefinedChecked = new CheckboxIcon({}, () => mockValue)
      const nullIndeterminate = new CheckboxIcon(
        { indeterminate: true, iconIndeterminate: null, iconCheckbox: 'check-icon' },
        () => mockValue
      )

      expect(nullChecked.item).toEqual({})
      expect(undefinedChecked.item).toEqual({})
      expect(nullIndeterminate.item).toEqual({})
    })

    it('should support multilingual Unicode icon names', () => {
      const mockValue = {
        boolean: true
      } as unknown as FieldValueInclude<boolean>

      const checkboxIcon = new CheckboxIcon(
        { iconCheckbox: 'галочка-tiếng-Việt-✓' },
        () => mockValue
      )
      expect(checkboxIcon.item).toEqual({ value: 'галочка-tiếng-Việt-✓' })
    })
  })
})
