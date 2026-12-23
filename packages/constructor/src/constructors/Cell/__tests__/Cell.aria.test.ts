// @vitest-environment jsdom
import { effectScope, reactive, ref } from 'vue'
import { describe, expect, it } from 'vitest'
import { DesignName } from '@dxtmisha/functional'
import { Cell } from '../Cell'
import type { CellProps } from '../props'

// Lazy helpers of the cell are created only inside an active effect scope
const getAria = (props: CellProps, name: 'aria-disabled' | 'aria-selected' | 'aria-current'): unknown => effectScope().run(() => new Cell(
  reactive(props),
  ref<HTMLDivElement>(),
  new DesignName('d1.cell')
).aria[name])

const getAriaDisabled = (props: CellProps): unknown => getAria(props, 'aria-disabled')

describe('Cell aria-disabled', () => {
  it.each([
    { disabled: true },
    { readonly: true },
    { loading: true }
  ])('should announce a dynamic cell as disabled for %o', (state) => {
    expect(getAriaDisabled({ dynamic: true, ...state })).toBe('true')
  })

  it('should not announce an enabled dynamic cell or a static cell', () => {
    expect(getAriaDisabled({ dynamic: true })).toBeUndefined()
    expect(getAriaDisabled({ disabled: true })).toBeUndefined()
    expect(getAriaDisabled({ href: '#link' })).toBeUndefined()
  })

  it('should announce a disabled link', () => {
    expect(getAriaDisabled({ href: '#link', disabled: true })).toBe('true')
  })
})

describe('Cell selection', () => {
  it('should use aria-selected for selectable roles and aria-current for the others', () => {
    expect(getAria({ role: 'option', selected: true }, 'aria-selected')).toBe('true')
    expect(getAria({ dynamic: true, selected: true }, 'aria-current')).toBe('true')
    expect(getAria({ dynamic: true }, 'aria-current')).toBeUndefined()
  })
})
