import './testWarnings'
import { describe, expect, it } from 'vitest'
import { DesignName } from '@dxtmisha/functional'

import { WIDGET_BREAKPOINTS, WIDGET_LEVELS, WidgetCascade } from '../WidgetCascade'
import type { WidgetPlacement } from '../basicTypes'

describe('WidgetCascade', () => {
  const adaptive = {
    md: { width: 4, x: undefined },
    xl: { width: 6, height: 2 }
  }

  it('lists the levels from the narrowest to the widest', () => {
    expect(WIDGET_BREAKPOINTS).toEqual(['sm', 'md', 'lg', 'xl', '2xl'])
    expect(WIDGET_LEVELS).toEqual(['base', 'sm', 'md', 'lg', 'xl', '2xl'])
  })

  it.each([
    ['base', { x: 1, width: 2 }],
    ['sm', { x: 1, width: 2 }],
    ['md', { x: 1, width: 4 }],
    ['lg', { x: 1, width: 4 }],
    ['xl', { x: 1, width: 6, height: 2 }],
    ['2xl', { x: 1, width: 6, height: 2 }]
  ] as const)('resolves the mobile-first values of %s', (level, expected) => {
    expect(WidgetCascade.resolve<WidgetPlacement>({ x: 1, width: 2 }, adaptive, level)).toEqual(expected)
  })

  it('does not change the base values', () => {
    const base = { width: 2 }

    WidgetCascade.resolve<WidgetPlacement>(base, adaptive, '2xl')

    expect(base).toEqual({ width: 2 })
  })

  it('writes only filled values, keeping zeros', () => {
    const styles = WidgetCascade.toStyles<WidgetPlacement>(
      new DesignName('test.widget'),
      { x: 0, y: undefined, width: '' },
      { lg: { height: 3 }, sm: { x: 2 } }
    )

    expect(styles).toEqual({
      '--test-widget-sys-x': '0',
      '--test-widget-sys-x-sm': '2',
      '--test-widget-sys-height-lg': '3'
    })
    expect(Object.keys(styles)).toEqual([
      '--test-widget-sys-x',
      '--test-widget-sys-x-sm',
      '--test-widget-sys-height-lg'
    ])
  })
})
