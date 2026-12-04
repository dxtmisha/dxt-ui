// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Bleed } from '../Bleed'
import type { BleedProps } from '../props'

describe('Bleed (isolated class)', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should default tag to div when tag prop is omitted and preserve string return type', () => {
      const props = reactive<BleedProps>({})
      const element = ref<HTMLDivElement | undefined>(undefined)
      const naming = new DesignName('d1.bleed')
      const instance = new Bleed(props, element, naming)

      expectTypeOf(instance.tag).toEqualTypeOf<string>()
      expect(instance.tag).toBe('div')
    })

    it('should return custom tag prop reactively', () => {
      const props = reactive<BleedProps>({ tag: 'section' })
      const element = ref<HTMLDivElement | undefined>(undefined)
      const naming = new DesignName('d1.bleed')
      const instance = new Bleed(props, element, naming)

      expect(instance.tag).toBe('section')

      props.tag = 'article'
      expect(instance.tag).toBe('article')

      props.tag = undefined
      expect(instance.tag).toBe('div')
    })
  })

  describe('Boundary values, whitespace handling, and instance isolation', () => {
    it('should fall back to div when tag is empty or whitespace-only and trim valid tag names', () => {
      const props = reactive<BleedProps>({ tag: '' })
      const instance = new Bleed(props, ref<HTMLDivElement | undefined>(undefined), new DesignName('d1.bleed'))

      expect(instance.tag).toBe('div')

      props.tag = '   \t\n '
      expect(instance.tag).toBe('div')

      props.tag = '  aside  '
      expect(instance.tag).toBe('aside')
    })

    it('should isolate state across separate Bleed instances', () => {
      const firstProps = reactive<BleedProps>({ tag: 'section' })
      const secondProps = reactive<BleedProps>({ tag: 'figure' })
      const firstInstance = new Bleed(firstProps, ref<HTMLDivElement | undefined>(undefined), new DesignName('d1.bleed'))
      const secondInstance = new Bleed(secondProps, ref<HTMLDivElement | undefined>(undefined), new DesignName('d1.bleed'))

      expect(firstInstance.tag).toBe('section')
      expect(secondInstance.tag).toBe('figure')

      firstProps.tag = 'header'
      expect(firstInstance.tag).toBe('header')
      expect(secondInstance.tag).toBe('figure')
    })
  })
})
