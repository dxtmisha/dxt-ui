// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { FieldMessageInclude } from '../FieldMessageInclude'
import type { FieldMessagePropsInclude } from '../basicTypes'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
})

/**
 * Exposes counter initialization for isolated tests.
 *
 * Открывает состояние инициализации счётчика для изолированных тестов.
 */
class InspectableFieldMessageInclude extends FieldMessageInclude {
  /**
   * Checks whether counter properties are being forwarded through a helper.
   *
   * Проверяет, создан ли помощник для передачи свойств счётчика.
   * @returns whether the helper exists / создан ли помощник
   */
  hasCounterHelper(): boolean {
    return this.fieldCounterItem !== undefined
  }
}

describe('FieldMessageInclude (isolated class)', () => {
  describe('Static and instance visibility predicates (is)', () => {
    it('should detect active messages, attrs, external validationMessage, and counter via static is()', () => {
      expect(FieldMessageInclude.is()).toBe(false)
      expect(FieldMessageInclude.is({})).toBe(false)
      expect(FieldMessageInclude.is({ disabled: true })).toBe(false)
      expect(FieldMessageInclude.is({ helperMessage: '   ' })).toBe(false)

      expect(FieldMessageInclude.is({ helperMessage: 'Hint' })).toBe(true)
      expect(FieldMessageInclude.is({ helperMessage: '0' })).toBe(true)
      expect(FieldMessageInclude.is({ warningMessage: 'Warn' })).toBe(true)
      expect(FieldMessageInclude.is({ validationMessage: 'Error' })).toBe(true)
      expect(FieldMessageInclude.is({}, () => 'Dynamic error')).toBe(true)
      expect(FieldMessageInclude.is({}, ref('Ref error'))).toBe(true)
      expect(FieldMessageInclude.is({}, () => '')).toBe(false)

      expect(FieldMessageInclude.is({ fieldMessageAttrs: { helperMessage: 'From attrs' } })).toBe(true)
      expect(FieldMessageInclude.is({ fieldMessageAttrs: { warningMessage: 'Warn attrs' } })).toBe(true)
      expect(FieldMessageInclude.is({ fieldMessageAttrs: { validationMessage: 'Err attrs' } })).toBe(true)
      expect(FieldMessageInclude.is({ fieldMessageAttrs: { counterShow: true, counter: 0 } })).toBe(true)

      expect(FieldMessageInclude.is({ counterShow: true, counter: 0 }, undefined, false)).toBe(false)
      expect(FieldMessageInclude.is({ counterShow: true, counter: 0 }, undefined, true)).toBe(true)
      expect(FieldMessageInclude.is({ counterShow: true, maxlength: 10 }, undefined, () => true)).toBe(true)
    })

    it('should evaluate instance is getter reactively across props, extra, validation callback, and counter', () => {
      const props = reactive<FieldMessagePropsInclude>({})
      const validationMessage = ref('')
      const isCounter = ref(false)
      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        undefined,
        undefined,
        undefined,
        validationMessage,
        isCounter
      )

      expect(include.is).toBe(false)

      validationMessage.value = 'Required'
      expect(include.is).toBe(true)

      validationMessage.value = ''
      expect(include.is).toBe(false)

      props.counterShow = true
      props.counter = 0
      expect(include.is).toBe(false)

      isCounter.value = true
      expect(include.is).toBe(true)
    })
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should compute id from active helper, validation, and counter parts', () => {
      const props = reactive<FieldMessagePropsInclude>({
        helperMessage: 'Enter phone',
        helperId: 'custom-helper',
        warningMessage: 'Legacy number',
        warningId: 'custom-warning',
        validationMessage: 'Invalid format',
        validationId: 'custom-validation',
        counterShow: true,
        counter: 4,
        counterId: 'custom-counter'
      })
      const isCounter = ref(true)
      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        undefined,
        undefined,
        undefined,
        undefined,
        isCounter
      )

      expect(include.id).toBe('custom-helper custom-warning custom-validation custom-counter')

      props.counter = undefined
      props.maxlength = undefined
      expect(include.id).toBe('custom-helper custom-warning custom-validation')

      props.validationMessage = ''
      expect(include.id).toBe('custom-helper custom-warning')

      props.warningMessage = ''
      expect(include.id).toBe('custom-helper')

      props.helperMessage = ''
      expect(include.id).toBe('')
    })

    it('should include callback validationId in id and omit id when disabled without forceShowMessage', () => {
      const validationCallback = ref('Async error')
      const props = reactive<FieldMessagePropsInclude>({
        helperMessage: 'Helper',
        helperId: 'h-id',
        validationId: 'v-id',
        disabled: false
      })
      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        undefined,
        undefined,
        undefined,
        validationCallback
      )

      expect(include.validation).toBe('Async error')
      expect(include.id).toBe('h-id v-id')

      props.disabled = true
      expect(include.id).toBe('')

      props.forceShowMessage = true
      expect(include.id).toBe('h-id v-id')
    })

    it('should build binds with counter intermediary and preserve fieldMessageAttrs', () => {
      const isCounter = ref(true)
      const props = reactive<FieldMessagePropsInclude>({
        helperMessage: 'Hint',
        warning: true,
        warningMessage: 'Needs confirmation',
        helperId: 'h-1',
        warningId: 'w-1',
        validationId: 'v-1',
        counterId: 'c-1',
        forceShowMessage: true,
        hasHtmlCode: true,
        counterShow: true,
        counter: 0,
        maxlength: 10,
        counterTemplate: '[c]/[m]',
        fieldMessageAttrs: {
          'data-test': 'msg',
          'validationMessage': 'From attrs'
        }
      })

      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        undefined,
        undefined,
        undefined,
        undefined,
        isCounter
      )

      expect(include.binds.value).toEqual({
        'ref': expect.anything(),
        'class': 'd1-field__fieldMessage',
        'data-test': 'msg',
        'forceShow': true,
        'hasHtmlCode': true,
        'helperMessage': 'Hint',
        'warningMessage': 'Needs confirmation',
        'validationMessage': 'From attrs',
        'helperId': 'h-1',
        'warningId': 'w-1',
        'validationId': 'v-1',
        'counterId': 'c-1',
        'counter': 0,
        'counterShow': true,
        'counterTemplate': '[c]/[m]',
        'maxlength': 10
      })
    })
  })

  describe('Fallback IDs and component rendering', () => {
    it('should expose ids from the effective message and counter attributes', () => {
      const props = reactive<FieldMessagePropsInclude>({
        disabled: true,
        fieldMessageAttrs: {
          forceShow: true,
          counterShow: true,
          counter: 0,
          counterId: 'counter-from-attrs',
          class: 'custom-message'
        }
      })
      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        undefined,
        { helperMessage: '0', helperId: 'helper-from-extra' }
      )

      expect(include.id).toBe('helper-from-extra counter-from-attrs')
      expect(include.binds.value.class).toBe('custom-message d1-field__fieldMessage')

      props.forceShowMessage = false
      expect(include.id).toBe('')

      props.disabled = false
      expect(include.id).toBe('helper-from-extra counter-from-attrs')
    })

    it('should defer initializing the counter helper until counter props are forwarded', () => {
      const showCounter = ref(false)
      const include = new InspectableFieldMessageInclude(
        { helperMessage: 'Hint', counterShow: true, counter: 0 },
        new DesignName('d1.field'),
        undefined,
        undefined,
        undefined,
        undefined,
        showCounter
      )

      expect(include.id).toBe(include.helperId)
      expect(include.hasCounterHelper()).toBe(false)

      showCounter.value = true
      expect(include.binds.value.counter).toBe(0)
      expect(include.id).toBe(`${include.helperId} ${include.counterId}`)
      expect(include.hasCounterHelper()).toBe(true)
    })

    it('should fall back to fieldMessageAttrs IDs and default IDs when direct props are omitted', () => {
      const includeWithAttrs = new FieldMessageInclude(
        {
          helperMessage: 'Hint',
          fieldMessageAttrs: {
            helperId: 'attrs-helper-id',
            warningMessage: 'Attrs warning',
            warningId: 'attrs-warning-id',
            validationId: 'attrs-validation-id',
            counterId: 'attrs-counter-id'
          }
        },
        new DesignName('d1.field')
      )

      expect(includeWithAttrs.helperId).toBe('attrs-helper-id')
      expect(includeWithAttrs.warningId).toBe('attrs-warning-id')
      expect(includeWithAttrs.validationId).toBe('attrs-validation-id')
      expect(includeWithAttrs.counterId).toBe('attrs-counter-id')
      expect(includeWithAttrs.id).toBe('attrs-helper-id attrs-warning-id')

      const includeDefaults = new FieldMessageInclude({}, new DesignName('d1.field'))
      expect(includeDefaults.helperId).toBe(includeDefaults.helperIdDefault)
      expect(includeDefaults.warningId).toBe(includeDefaults.warningIdDefault)
      expect(includeDefaults.validationId).toBe(includeDefaults.validationIdDefault)
      expect(includeDefaults.counterId).toBe(includeDefaults.counterIdDefault)
    })

    it('should render registered FieldMessage component reactively', async () => {
      const props = reactive<FieldMessagePropsInclude>({
        helperMessage: 'Initial hint'
      })

      const MockFieldMessage = defineComponent({
        props: {
          helperMessage: String,
          validationMessage: String
        },
        setup(componentProps) {
          return () => h(
            'div',
            { class: 'mock-field-message' },
            componentProps.validationMessage || componentProps.helperMessage
          )
        }
      })

      const include = new FieldMessageInclude(
        props,
        new DesignName('d1.field'),
        new DesignComponents({ fieldMessage: MockFieldMessage })
      )

      const Host = defineComponent({
        setup() {
          return () => h('div', include.render())
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      mountedCleanups.push(() => app.unmount())
      await nextTick()

      expect(container.querySelector('.mock-field-message')?.textContent).toBe('Initial hint')

      props.validationMessage = 'Error occurred'
      await nextTick()

      expect(container.querySelector('.mock-field-message')?.textContent).toBe('Error occurred')
    })
  })
})
