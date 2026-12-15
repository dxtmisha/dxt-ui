// @vitest-environment node
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldAttributesInclude } from '../FieldAttributesInclude'
import { FieldTypeInclude } from '../FieldTypeInclude'
import { FieldPatternInclude } from '../FieldPatternInclude'
import { FieldInputModeInclude } from '../FieldInputModeInclude'
import type { FieldAllProps, FieldType } from '../../../types/fieldTypes'

describe('FieldAttributesInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should compile basic validation attributes list even without explicit undefined keys in props', () => {
      const type = new FieldTypeInclude({ type: 'email' })
      const pattern = new FieldPatternInclude({ pattern: '[a-z]+' })
      const attributes = new FieldAttributesInclude(
        { name: 'my-input', required: true },
        () => type,
        () => pattern
      )

      expect(attributes.list.type).toBe('email')
      expect(attributes.list.name).toBe('my-input')
      expect(attributes.list.required).toBe(true)
      expect(attributes.list.pattern).toBe('[a-z]+')
      expectTypeOf(attributes.list).toEqualTypeOf<Record<string, any>>()
      expectTypeOf(attributes.listForCheck).toEqualTypeOf<Record<string, any>>()
      expectTypeOf(attributes.listForInput).toEqualTypeOf<Record<string, any>>()
      expectTypeOf(attributes.listForCheckbox).toEqualTypeOf<Record<string, any>>()
      expectTypeOf(attributes.listForTextarea).toEqualTypeOf<Record<string, any>>()
    })

    it('should fallback to raw props and typeDefault when helper callbacks are omitted or return undefined', () => {
      const attributes = new FieldAttributesInclude({
        type: 'tel',
        pattern: '\\d+',
        inputMode: 'numeric',
        autocomplete: 'tel',
        capture: 'environment'
      })

      expect(attributes.listForInput.type).toBe('tel')
      expect(attributes.listForInput.pattern).toBe('\\d+')
      expect(attributes.listForInput.inputMode).toBe('numeric')
      expect(attributes.listForInput.autocomplete).toBe('tel')
      expect(attributes.listForInput.capture).toBe('environment')

      const attributesDefaultType = new FieldAttributesInclude({}, undefined, undefined, undefined, 'file')
      expect(attributesDefaultType.listForInput.type).toBe('file')

      const attributesUndefinedHelpers = new FieldAttributesInclude(
        {
          type: '' as FieldType,
          pattern: '[0-9]+',
          inputMode: 'decimal',
          autocomplete: 'off'
        },
        () => undefined,
        () => undefined,
        () => undefined,
        'checkbox'
      )
      expect(attributesUndefinedHelpers.listForInput.type).toBe('checkbox')
      expect(attributesUndefinedHelpers.listForInput.pattern).toBe('[0-9]+')
      expect(attributesUndefinedHelpers.listForInput.inputMode).toBe('decimal')
      expect(attributesUndefinedHelpers.listForInput.autocomplete).toBe('off')
    })

    it('should extract extra input attributes and merge inputAttrs in listForInput', () => {
      const type = new FieldTypeInclude({ type: 'password' })
      const inputMode = new FieldInputModeInclude({ type: 'password', inputMode: 'text' })
      const attributes = new FieldAttributesInclude(
        {
          readonly: true,
          disabled: false,
          placeholder: 'Enter password',
          tabindex: 0,
          inputAttrs: { 'data-testid': 'pwd-input' }
        },
        () => type,
        undefined,
        () => inputMode
      )

      const list = attributes.listForInput
      expect(list.type).toBe('password')
      expect(list.readonly).toBe(true)
      expect(list.disabled).toBe(false)
      expect(list.placeholder).toBe('Enter password')
      expect(list.tabindex).toBe(0)
      expect(list.inputMode).toBe('text')
      expect(list.autocomplete).toBe('new-password')
      expect(list['data-testid']).toBe('pwd-input')
    })

    it('should append valueVariant to checkbox attributes only when defined (including falsy 0, false, and empty string)', () => {
      const attributesString = new FieldAttributesInclude({ valueVariant: 'checked-state' })
      expect(attributesString.listForCheckbox.value).toBe('checked-state')

      const attributesZero = new FieldAttributesInclude({ valueVariant: 0 })
      expect(attributesZero.listForCheckbox.value).toBe(0)

      const attributesFalse = new FieldAttributesInclude({ valueVariant: false })
      expect(attributesFalse.listForCheckbox.value).toBe(false)

      const attributesEmptyString = new FieldAttributesInclude({ valueVariant: '' })
      expect(attributesEmptyString.listForCheckbox.value).toBe('')

      const attributesOverride = new FieldAttributesInclude({
        valueVariant: 'variant-wins',
        inputAttrs: { value: 'custom-value' }
      })
      expect(attributesOverride.listForCheckbox.value).toBe('variant-wins')

      const attributesFromInputAttrs = new FieldAttributesInclude({ inputAttrs: { value: 'custom-value' } })
      expect(attributesFromInputAttrs.listForCheckbox.value).toBe('custom-value')
    })

    it('should invoke the inputMode helper callback at most once per listForInput resolution', () => {
      const inputMode = new FieldInputModeInclude({ type: 'email' })
      const inputModeGetter = vi.fn(() => inputMode)
      const attributes = new FieldAttributesInclude({ type: 'email' }, undefined, undefined, inputModeGetter)

      const result = attributes.listForInput

      expect(result.inputMode).toBe('email')
      expect(result.autocomplete).toBe('email')
      expect(inputModeGetter).toHaveBeenCalledTimes(1)
    })

    it('should support subclass customization hooks and keep separate instances isolated', () => {
      class CustomFieldAttributes extends FieldAttributesInclude {
        protected override getAttributes(): readonly (keyof FieldAllProps)[] {
          return ['type', 'name']
        }
      }

      const customAttributes = new CustomFieldAttributes({
        type: 'email',
        name: 'custom-name',
        required: true
      })
      const standardAttributes = new FieldAttributesInclude(
        { name: 'standard-name', required: true },
        undefined,
        undefined,
        undefined,
        'file'
      )

      expect(customAttributes.list).toEqual({ type: 'email', name: 'custom-name' })
      expect(standardAttributes.list).toEqual({ type: 'file', name: 'standard-name', required: true })
    })

    it('should omit type attribute in listForTextarea while preserving other attributes and listForCheck type', () => {
      const type = new FieldTypeInclude({ type: 'text' })
      const attributes = new FieldAttributesInclude(
        {
          name: 'comment',
          required: true,
          placeholder: 'Write comment',
          maxlength: 500,
          readonly: false,
          disabled: false,
          inputAttrs: { 'data-testid': 'comment-textarea' }
        },
        () => type
      )

      const textareaList = attributes.listForTextarea
      expect('type' in textareaList).toBe(false)
      expect(textareaList.name).toBe('comment')
      expect(textareaList.required).toBe(true)
      expect(textareaList.placeholder).toBe('Write comment')
      expect(textareaList.maxlength).toBe(500)
      expect(textareaList.readonly).toBe(false)
      expect(textareaList.disabled).toBe(false)
      expect(textareaList['data-testid']).toBe('comment-textarea')

      expect(attributes.list.type).toBe('text')
      expect(attributes.listForCheck.type).toBe('text')
    })
  })

  describe('Constraint check resolution (listForCheck) and numeric boundary guards', () => {
    it.each<FieldType>(['text', 'number', 'number-format', 'currency'])(
      'should force type to number in listForCheck for type="%s" when min, max, or step is filled (including 0)',
      (fieldType) => {
        const type = new FieldTypeInclude({ type: fieldType })
        const attributesMinZero = new FieldAttributesInclude({ min: 0 }, () => type)
        const attributesMax = new FieldAttributesInclude({ max: 10 }, () => type)
        const attributesStep = new FieldAttributesInclude({ step: 2 }, () => type)

        expect(attributesMinZero.list.type).toBe(fieldType)
        expect(attributesMinZero.listForCheck.type).toBe('number')
        expect(attributesMax.listForCheck.type).toBe('number')
        expect(attributesStep.listForCheck.type).toBe('number')
      }
    )

    it.each<FieldType>(['date', 'time', 'datetime', 'year-month', 'hour-minute', 'email', 'tel', 'url'])(
      'should preserve type="%s" in listForCheck even when min, max, or step is provided',
      (fieldType) => {
        const type = new FieldTypeInclude({ type: fieldType })
        const attributes = new FieldAttributesInclude(
          { type: fieldType, min: '2026-01-01', max: '2026-12-31', step: 1 },
          () => type
        )

        expect(attributes.listForCheck.type).toBe(fieldType)
      }
    )

    it('should preserve checkbox and file typeDefault in listForCheck even when min/max is provided', () => {
      const fileAttributes = new FieldAttributesInclude({ max: 5 }, undefined, undefined, undefined, 'file')
      expect(fileAttributes.listForCheck.type).toBe('file')

      const checkboxAttributes = new FieldAttributesInclude({ min: 0 }, undefined, undefined, undefined, 'checkbox')
      expect(checkboxAttributes.listForCheck.type).toBe('checkbox')
    })

    it('should not force type to number in listForCheck when min, max, or step is empty, whitespace, or NaN', () => {
      const type = new FieldTypeInclude({ type: 'text' })
      const emptyBounds = new FieldAttributesInclude({ min: '', max: '   ', step: Number.NaN }, () => type)

      expect(emptyBounds.listForCheck.type).toBe('text')
    })

    it('should evaluate resolved inputAttrs bounds and type overrides in listForCheck', () => {
      const attributesFromInputAttrs = new FieldAttributesInclude({
        type: 'text',
        inputAttrs: { min: 0 }
      })
      expect(attributesFromInputAttrs.listForCheck.type).toBe('number')
      expect(attributesFromInputAttrs.listForCheck.min).toBe(0)

      const attributesClearedByInputAttrs = new FieldAttributesInclude({
        type: 'text',
        min: 5,
        inputAttrs: { min: '' }
      })
      expect(attributesClearedByInputAttrs.listForCheck.type).toBe('text')

      const attributesTypeOverridden = new FieldAttributesInclude({
        type: 'text',
        min: 5,
        inputAttrs: { type: 'email' }
      })
      expect(attributesTypeOverridden.listForCheck.type).toBe('email')
    })
  })

  describe('Non-destructive merging, security, reactivity, and SSR isomorphism', () => {
    it('should not overwrite resolved attributes with undefined from inputAttrs and filter prototype keys', () => {
      const pollutedAttrs = JSON.parse('{"__proto__":{"polluted":true},"data-safe":"ok"}') as Record<string, unknown>
      const attributes = new FieldAttributesInclude({
        type: 'email',
        required: true,
        inputAttrs: {
          ...pollutedAttrs,
          type: undefined,
          required: undefined
        }
      })

      const result = attributes.listForInput
      expect(result.type).toBe('email')
      expect(result.required).toBe(true)
      expect(result['data-safe']).toBe('ok')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('should react to function props, Vue ref props, and reactive objects without mutating caller input', () => {
      const frozenProps = Object.freeze({ name: 'frozen', required: true } as const)
      const frozenAttributes = new FieldAttributesInclude(frozenProps)
      expect(frozenAttributes.list.name).toBe('frozen')
      expect(frozenProps).toEqual({ name: 'frozen', required: true })

      let required = false
      const functionAttributes = new FieldAttributesInclude(() => ({
        name: 'dynamic-input',
        required
      }))
      expect(functionAttributes.list.required).toBe(false)
      required = true
      expect(functionAttributes.list.required).toBe(true)

      const propsRef = ref<FieldAllProps>({ name: 'ref-input', placeholder: 'Initial' })
      const refAttributes = new FieldAttributesInclude(propsRef)
      expect(refAttributes.listForInput.placeholder).toBe('Initial')
      propsRef.value = { name: 'ref-input', placeholder: 'Updated' }
      expect(refAttributes.listForInput.placeholder).toBe('Updated')

      const reactiveProps = reactive<FieldAllProps>({ name: 'reactive-input', disabled: false })
      const reactiveAttributes = new FieldAttributesInclude(reactiveProps)
      expect(reactiveAttributes.listForInput.disabled).toBe(false)
      reactiveProps.disabled = true
      expect(reactiveAttributes.listForInput.disabled).toBe(true)
    })

    it('should preserve multilingual Unicode strings and merge custom class/event attrs via inputAttrs', () => {
      const onFocus = vi.fn()
      const attributes = new FieldAttributesInclude({
        name: 'user-greeting',
        placeholder: 'Привет • Học tiếng Việt • 你好 🚀',
        inputAttrs: {
          'class': 'custom-input',
          'aria-label': 'Nguyễn Văn A',
          onFocus
        }
      })

      const result = attributes.listForInput
      expect(result.placeholder).toBe('Привет • Học tiếng Việt • 你好 🚀')
      expect(result.class).toBe('custom-input')
      expect(result['aria-label']).toBe('Nguyễn Văn A')
      expect(result.onFocus).toBe(onFocus)
    })

    it('should render deterministically during SSR without browser DOM globals', async () => {
      const SsrFieldAttributesComponent = defineComponent({
        setup() {
          const props: FieldAllProps = {
            type: 'email',
            name: 'user-email',
            required: true,
            placeholder: 'name@example.com'
          }
          const type = new FieldTypeInclude(props)
          const inputMode = new FieldInputModeInclude(props)
          const attributes = new FieldAttributesInclude(props, () => type, undefined, () => inputMode)

          return () => h('input', attributes.listForInput)
        }
      })

      const html = await renderToString(createSSRApp(SsrFieldAttributesComponent))
      expect(html).toBe('<input type="email" name="user-email" required placeholder="name@example.com" autocomplete="email" inputmode="email">')
    })
  })
})
