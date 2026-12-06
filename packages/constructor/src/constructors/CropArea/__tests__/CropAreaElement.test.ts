// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import * as functionalBasic from '@dxtmisha/functional-basic'

import { CropAreaElement } from '../CropAreaElement'

describe('CropAreaElement', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.className = ''
  })

  describe('Standard functional requirements (Bounding rectangle & selection locking)', () => {
    it('should return bounding client rect of the mounted element and reflect ref transitions', () => {
      const element = document.createElement('div')
      const rectMock = {
        top: 10,
        left: 20,
        width: 400,
        height: 300,
        bottom: 310,
        right: 420,
        x: 20,
        y: 10,
        toJSON: () => ({})
      } as DOMRect

      element.getBoundingClientRect = vi.fn().mockReturnValue(rectMock)

      const elementRef = ref<HTMLElement | undefined>(undefined)
      const elementItem = new CropAreaElement(elementRef, new DesignName('d1.crop-area'))

      expectTypeOf(elementItem.rect).toEqualTypeOf<DOMRect | undefined>()
      expect(elementItem.rect).toBeUndefined()

      elementRef.value = element
      expect(elementItem.rect).toBe(rectMock)
      expect(element.getBoundingClientRect).toHaveBeenCalledTimes(1)

      elementRef.value = undefined
      expect(elementItem.rect).toBeUndefined()
    })

    it('should add and remove blockSelection class on document.body', () => {
      const elementRef = ref<HTMLElement | undefined>(document.createElement('div'))
      const elementItem = new CropAreaElement(elementRef, new DesignName('d1.crop-area'))

      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(false)

      elementItem.setBlockSelection(true)
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(true)

      // Calling with default argument (false) removes class
      elementItem.setBlockSelection()
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(false)

      // Idempotent removal does not throw
      elementItem.setBlockSelection(false)
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(false)
    })
  })

  describe('Boundary cases, SSR safety, and instance isolation', () => {
    it('should safely no-op when not running in DOM runtime (SSR guard)', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(false)

      const elementRef = ref<HTMLElement | undefined>(undefined)
      const elementItem = new CropAreaElement(elementRef, new DesignName('d1.crop-area'))

      expect(elementItem.rect).toBeUndefined()
      expect(() => elementItem.setBlockSelection(true)).not.toThrow()
      expect(() => elementItem.setBlockSelection(false)).not.toThrow()
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(false)
    })

    it('should safely no-op when document.body is unavailable', () => {
      vi.spyOn(document, 'body', 'get').mockReturnValue(null as unknown as HTMLElement)

      const elementRef = ref<HTMLElement | undefined>(undefined)
      const elementItem = new CropAreaElement(elementRef, new DesignName('d1.crop-area'))

      expect(() => elementItem.setBlockSelection(true)).not.toThrow()
      expect(() => elementItem.setBlockSelection(false)).not.toThrow()
    })

    it('should isolate blockSelection class names across independent DesignName namespaces', () => {
      const elementRef = ref<HTMLElement | undefined>(document.createElement('div'))
      const primary = new CropAreaElement(elementRef, new DesignName('d1.crop-area'))
      const secondary = new CropAreaElement(elementRef, new DesignName('m2.crop-area'))

      primary.setBlockSelection(true)
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(true)
      expect(document.body.classList.contains('m2-cropArea__blockSelection')).toBe(false)

      secondary.setBlockSelection(true)
      expect(document.body.classList.contains('m2-cropArea__blockSelection')).toBe(true)

      primary.setBlockSelection(false)
      expect(document.body.classList.contains('d1-cropArea__blockSelection')).toBe(false)
      expect(document.body.classList.contains('m2-cropArea__blockSelection')).toBe(true)

      secondary.setBlockSelection(false)
      expect(document.body.classList.contains('m2-cropArea__blockSelection')).toBe(false)
    })
  })
})
