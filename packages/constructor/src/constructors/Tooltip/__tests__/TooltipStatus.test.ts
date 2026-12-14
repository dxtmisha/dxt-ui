// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf } from 'vitest'
import type { Ref } from 'vue'
import { TooltipStatus } from '../TooltipStatus'
import type { TooltipProps } from '../props'
import type { TooltipSlots } from '../types'

function createTooltipStatus(
  properties: Partial<TooltipProps>,
  slots?: TooltipSlots
): TooltipStatus {
  return new TooltipStatus(
    properties as Readonly<TooltipProps>,
    slots
  )
}

describe('TooltipStatus', () => {
  describe('Initialization, types, and state setters', () => {
    it('should initialize reactive states to false and expose expected types', () => {
      const tooltipStatus = createTooltipStatus({})

      expect(tooltipStatus.open.value).toBe(false)
      expect(tooltipStatus.show.value).toBe(false)
      expect(tooltipStatus.preparation.value).toBe(false)

      expectTypeOf(tooltipStatus.open).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(tooltipStatus.show).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(tooltipStatus.preparation).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(tooltipStatus.isArrow()).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipStatus.isMatch(true)).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipStatus.isShow()).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipStatus.isText()).toEqualTypeOf<boolean>()
      expectTypeOf(tooltipStatus.setOpen(true)).toEqualTypeOf<void>()
      expectTypeOf(tooltipStatus.setPreparation(true)).toEqualTypeOf<void>()
      expectTypeOf(tooltipStatus.setShow(true)).toEqualTypeOf<void>()
    })

    it('should toggle open, show, and preparation states back and forth', () => {
      const tooltipStatus = createTooltipStatus({ label: 'Info' })

      tooltipStatus.setOpen(true)
      tooltipStatus.setShow(true)
      tooltipStatus.setPreparation(true)

      expect(tooltipStatus.open.value).toBe(true)
      expect(tooltipStatus.show.value).toBe(true)
      expect(tooltipStatus.preparation.value).toBe(true)

      tooltipStatus.setOpen(false)
      tooltipStatus.setShow(false)
      tooltipStatus.setPreparation(false)

      expect(tooltipStatus.open.value).toBe(false)
      expect(tooltipStatus.show.value).toBe(false)
      expect(tooltipStatus.preparation.value).toBe(false)
    })

    it('should isolate reactive state between separate instances', () => {
      const firstStatus = createTooltipStatus({ label: 'First' })
      const secondStatus = createTooltipStatus({ label: 'Second' })

      firstStatus.setOpen(true)
      firstStatus.setShow(true)
      firstStatus.setPreparation(true)

      expect(secondStatus.open.value).toBe(false)
      expect(secondStatus.show.value).toBe(false)
      expect(secondStatus.preparation.value).toBe(false)
    })
  })

  describe('isText', () => {
    it('should return false if disabled is true even with label, description, or slots', () => {
      expect(createTooltipStatus({ disabled: true, label: 'hello' }).isText()).toBe(false)
      expect(createTooltipStatus({ disabled: true, description: 'details' }).isText()).toBe(false)
      expect(createTooltipStatus({ disabled: true }, { default: () => [] }).isText()).toBe(false)
      expect(createTooltipStatus({ disabled: true }, { description: () => [] }).isText()).toBe(false)
      expect(createTooltipStatus({ disabled: true }, { body: () => [] }).isText()).toBe(false)
    })

    it('should return true for non-empty, Unicode, and numeric 0 label/description', () => {
      expect(createTooltipStatus({ label: 'hello' }).isText()).toBe(true)
      expect(createTooltipStatus({ label: 'Привет 🚀 Tiếng Việt' }).isText()).toBe(true)
      expect(createTooltipStatus({ label: 0 }).isText()).toBe(true)
      expect(createTooltipStatus({ description: 'desc' }).isText()).toBe(true)
      expect(createTooltipStatus({ description: 0 }).isText()).toBe(true)
    })

    it('should return true if slots contain default, description, or body', () => {
      expect(createTooltipStatus({}, { default: () => [] }).isText()).toBe(true)
      expect(createTooltipStatus({}, { description: () => [] }).isText()).toBe(true)
      expect(createTooltipStatus({}, { body: () => [] }).isText()).toBe(true)
    })

    it('should return false if no label, description, or valid content slots exist', () => {
      expect(createTooltipStatus({}).isText()).toBe(false)
      expect(createTooltipStatus({ label: undefined, description: undefined }).isText()).toBe(false)
      expect(createTooltipStatus({ label: '' }).isText()).toBe(false)
      expect(createTooltipStatus({ description: '' }).isText()).toBe(false)
      expect(createTooltipStatus({}, { control: () => [] }).isText()).toBe(false)
      expect(createTooltipStatus({}, { default: undefined, description: undefined, body: undefined }).isText()).toBe(false)
    })
  })

  describe('isShow', () => {
    it('should return false if isText() returns false or disabled is true', () => {
      const tooltipStatus = createTooltipStatus({ inDom: true })
      expect(tooltipStatus.isShow()).toBe(false)

      const disabledStatus = createTooltipStatus({
        disabled: true,
        label: 'text',
        inDom: true
      })
      disabledStatus.setOpen(true)
      disabledStatus.setShow(true)
      expect(disabledStatus.isShow()).toBe(false)
    })

    it('should return true if isText() is true and open, show, or inDom is true', () => {
      const statusOpen = createTooltipStatus({ label: 'text' })
      expect(statusOpen.isShow()).toBe(false)
      statusOpen.setOpen(true)
      expect(statusOpen.isShow()).toBe(true)

      const statusShow = createTooltipStatus({ label: 'text' })
      statusShow.setShow(true)
      expect(statusShow.isShow()).toBe(true)

      const statusInDom = createTooltipStatus({ label: 'text', inDom: true })
      expect(statusInDom.isShow()).toBe(true)
    })
  })

  describe('isArrow', () => {
    it('should return true only when both arrowShow and preparation are true', () => {
      const tooltipStatus = createTooltipStatus({ arrowShow: true })
      expect(tooltipStatus.isArrow()).toBe(false)

      tooltipStatus.setPreparation(true)
      expect(tooltipStatus.isArrow()).toBe(true)

      tooltipStatus.setPreparation(false)
      expect(tooltipStatus.isArrow()).toBe(false)

      const disabledArrow = createTooltipStatus({ arrowShow: false })
      disabledArrow.setPreparation(true)
      expect(disabledArrow.isArrow()).toBe(false)

      const omittedArrow = createTooltipStatus({})
      omittedArrow.setPreparation(true)
      expect(omittedArrow.isArrow()).toBe(false)
    })
  })

  describe('isMatch', () => {
    it('should check if current open matches passed boolean', () => {
      const tooltipStatus = createTooltipStatus({})
      expect(tooltipStatus.isMatch(false)).toBe(true)
      expect(tooltipStatus.isMatch(true)).toBe(false)

      tooltipStatus.setOpen(true)
      expect(tooltipStatus.isMatch(true)).toBe(true)
      expect(tooltipStatus.isMatch(false)).toBe(false)

      tooltipStatus.setOpen(false)
      expect(tooltipStatus.isMatch(false)).toBe(true)
      expect(tooltipStatus.isMatch(true)).toBe(false)
    })
  })
})
