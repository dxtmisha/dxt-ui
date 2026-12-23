import { describe, expect, it } from 'vitest'
import { FieldIcons } from '../FieldIcons'
import type { FieldProps } from '../props'

const getArrows = (props: FieldProps): unknown[] => {
  const icons = new FieldIcons(props, { getSubClass: (name: string) => name } as never, () => ({}) as never)

  return [icons.previousBind.disabled, icons.nextBind.disabled]
}

describe('FieldIcons readonly', () => {
  it('should keep the arrows visible but disabled while readonly', () => {
    expect(FieldIcons.isArrow({ arrowStepper: true, readonly: true })).toBe(true)
    expect(getArrows({ arrowStepper: true, readonly: true })).toEqual([true, true])
    expect(getArrows({ arrowStepper: true }).some(Boolean)).toBe(false)
  })
})
