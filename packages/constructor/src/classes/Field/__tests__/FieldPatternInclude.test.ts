// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldPatternInclude } from '../FieldPatternInclude'
import type { FieldAllProps, FieldType } from '../../../types/fieldTypes'

describe('FieldPatternInclude', () => {
  describe('Standard functional requirements (Happy path & Exhaustive FieldType mapping)', () => {
    it('should preserve getter return type', () => {
      const patternInclude = new FieldPatternInclude({ type: 'email' })

      expectTypeOf(patternInclude.item).toEqualTypeOf<string | undefined>()
    })

    it.each<[FieldType, string | undefined]>([
      ['text', undefined],
      ['search', undefined],
      ['number', undefined],
      ['number-format', undefined],
      ['currency', undefined],
      ['email', '[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'],
      ['password', '[^\\x00-\\x1F\\x7F]+'],
      ['datetime', undefined],
      ['date', undefined],
      ['year-month', undefined],
      ['time', undefined],
      ['hour-minute', undefined],
      ['tel', undefined],
      ['url', undefined],
      ['checkbox', undefined],
      ['radio', undefined]
    ])('should resolve default pattern for type="%s"', (type, expectedPattern) => {
      const patternInclude = new FieldPatternInclude({ type })

      expect(patternInclude.item).toBe(expectedPattern)
    })

    it('should prioritize explicit props.pattern over type defaults', () => {
      const patternInclude = new FieldPatternInclude({
        type: 'email',
        pattern: '[a-z]+'
      })

      expect(patternInclude.item).toBe('[a-z]+')
    })

    it('should react to dynamic prop changes', () => {
      const props = reactive<FieldAllProps>({ type: 'text' })
      const patternInclude = new FieldPatternInclude(props)

      expect(patternInclude.item).toBeUndefined()

      props.type = 'email'
      expect(patternInclude.item).toBe('[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}')

      props.pattern = '^custom$'
      expect(patternInclude.item).toBe('^custom$')

      props.pattern = undefined
      props.type = 'password'
      expect(patternInclude.item).toBe('[^\\x00-\\x1F\\x7F]+')
    })

    it('should compile default email and password patterns cleanly with HTML5 v-flag semantics', () => {
      const emailPattern = new FieldPatternInclude({ type: 'email' }).item ?? ''
      const emailRegExp = new RegExp(`^(?:${emailPattern})$`, 'v')

      expect(emailRegExp.test('user.name+1@example.com')).toBe(true)
      expect(emailRegExp.test('a@b@c.com')).toBe(false)
      expect(emailRegExp.test('user@a.c')).toBe(false)

      const passwordPattern = new FieldPatternInclude({ type: 'password' }).item ?? ''
      const passwordRegExp = new RegExp(`^(?:${passwordPattern})$`, 'v')

      expect(passwordRegExp.test('Pass_123+=.(abc)!@#')).toBe(true)
      expect(passwordRegExp.test('correct horse battery')).toBe(true)
      expect(passwordRegExp.test('Пароль_2026!')).toBe(true)
      expect(passwordRegExp.test('Mật khẩu 2026')).toBe(true)
      expect(passwordRegExp.test('\n')).toBe(false)
    })
  })

  describe('Boundary values and prototype safety', () => {
    it('should handle empty props and fall back to type default on empty pattern string', () => {
      expect(new FieldPatternInclude({}).item).toBeUndefined()

      const emptyPattern = new FieldPatternInclude({
        type: 'email',
        pattern: ''
      })
      expect(emptyPattern.item).toBe('[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}')

      const zeroPattern = new FieldPatternInclude({ pattern: '0' })
      expect(zeroPattern.item).toBe('0')
    })

    it('should ignore Object.prototype keys when type is an arbitrary runtime string', () => {
      for (const unsafeType of ['toString', 'constructor', '__proto__', 'valueOf']) {
        const patternInclude = new FieldPatternInclude({
          type: unsafeType as unknown as FieldType
        })

        expect(patternInclude.item).toBeUndefined()
      }
    })
  })

  describe('SSR isomorphism', () => {
    it('should resolve pattern deterministically during SSR', async () => {
      const TestComponent = defineComponent({
        setup() {
          const patternInclude = new FieldPatternInclude({ type: 'email' })
          return () => h('input', { pattern: patternInclude.item })
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<input pattern="[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}">')
    })
  })
})
