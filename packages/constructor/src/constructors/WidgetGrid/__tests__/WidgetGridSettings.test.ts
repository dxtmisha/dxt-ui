// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ResizeObserverInstance } from '../../../classes/ResizeObserverInstance'
import type { WidgetGridGeometry } from '../WidgetGridGeometry'
import { WidgetGridSettings } from '../WidgetGridSettings'
import type { WidgetGridProps } from '../props'
import { createInScope, stopScopes } from './mocks'

describe('WidgetGridSettings', () => {
  afterEach(() => {
    stopScopes()
    ResizeObserverInstance.getInstance().disconnect()
    vi.unstubAllGlobals()
  })

  const create = (props: WidgetGridProps = {}, columns: number = 3) => {
    const geometry = {
      getLevel: () => 'base',
      getAutoColumns: () => columns
    } as unknown as WidgetGridGeometry
    const element = ref<HTMLElement>(document.createElement('div'))

    return {
      element,
      settings: createInScope(() => new WidgetGridSettings(
        props,
        element,
        new DesignName('test.widgetGrid'),
        () => geometry
      ))
    }
  }

  it('describes 12 columns without a limit of rows by default', () => {
    expect(create().settings.styles).toEqual({
      '--test-widgetGrid-sys-repeat': '12',
      '--test-widgetGrid-sys-columnMin': '0px',
      '--test-widgetGrid-sys-columns': '12',
      '--test-widgetGrid-sys-rows': 'auto',
      '--test-widgetGrid-sys-extend': '1'
    })
  })

  it('writes the values of declared breakpoints, cascading from the narrower ones', () => {
    const { settings } = create({ columns: 2, rows: 3, gap: 8, cellHeight: '5rem', adaptive: { md: { columns: 6 } } })

    expect(settings.styles).toMatchObject({
      '--test-widgetGrid-sys-columns': '2',
      '--test-widgetGrid-sys-columns-md': '6',
      '--test-widgetGrid-sys-rows-md': '3',
      '--test-widgetGrid-sys-cellHeight': '5rem',
      '--test-widgetGrid-sys-cellHeight-md': '5rem',
      '--test-widgetGrid-sys-gap': '8px'
    })
    expect(settings.getColumns('lg')).toBe(6)
    expect(settings.getRows('base')).toBe(3)
  })

  it('leaves the free row only on the breakpoints without a limit of rows', () => {
    const { settings } = create({ adaptive: { md: { rows: 4 }, xl: { rows: 'auto' } } })

    expect(settings.styles).toMatchObject({
      '--test-widgetGrid-sys-extend': '1',
      '--test-widgetGrid-sys-extend-md': '0',
      '--test-widgetGrid-sys-extend-xl': '1'
    })
  })

  it.each([
    [undefined, undefined],
    ['auto', undefined],
    [0, undefined],
    [4, 4]
  ] as const)('limits the rows by %s', (rows, expected) => {
    expect(create({ rows }).settings.getRows('base')).toBe(expected)
  })

  it('measures the automatic columns', () => {
    const { settings } = create({ columns: 'auto', cellHeight: 'square', cellWidth: 200 })

    expect(settings.isAuto()).toBe(true)
    expect(settings.getColumns('base')).toBeUndefined()
    expect(settings.styles).toMatchObject({
      '--test-widgetGrid-sys-repeat': 'auto-fill',
      '--test-widgetGrid-sys-columnMin': 'min(200px, 100%)',
      '--test-widgetGrid-sys-cellHeight': '200px'
    })

    expect(settings.measure()).toBe(true)
    settings.apply()

    expect(settings.getColumns('base')).toBe(3)
    expect(settings.styles).toMatchObject({
      '--test-widgetGrid-sys-columns': '3',
      '--test-widgetGrid-sys-cellHeight': 'var(--test-widgetGrid-sys-square)'
    })
    expect(settings.measure()).toBe(false)
  })

  it('does not measure fixed columns', () => {
    const { settings } = create({ columns: 4 })

    expect(settings.isAuto()).toBe(false)
    expect(settings.measure()).toBe(false)
  })

  it('observes the width only while the columns are automatic', async () => {
    const observe = vi.fn()
    const unobserve = vi.fn()

    vi.stubGlobal('ResizeObserver', class {
      observe = observe
      unobserve = unobserve
      disconnect = vi.fn()
    })

    const props = reactive<WidgetGridProps>({ columns: 4 })
    const { settings, element } = create(props)

    createInScope(() => settings.onMounted())
    await nextTick()
    expect(observe).not.toHaveBeenCalled()

    props.columns = 'auto'
    await nextTick()
    expect(observe).toHaveBeenCalledWith(element.value)

    settings.onUnmounted()
    expect(unobserve).toHaveBeenCalledWith(element.value)
  })
})
