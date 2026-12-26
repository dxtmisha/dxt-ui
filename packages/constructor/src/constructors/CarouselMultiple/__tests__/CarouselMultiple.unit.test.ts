// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { CarouselAbstract } from '../../Carousel'
import { CarouselMultiple } from '../CarouselMultiple'
import type { CarouselMultipleProps } from '../props'
import type { CarouselMultipleEmits } from '../types'

describe('CarouselMultiple (orchestrator unit)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    vi.restoreAllMocks()
  })

  const makeList = (count: number) => Array.from({ length: count }, (_item, index) => ({
    value: index + 1
  }))

  const createInstance = (customProps: Partial<CarouselMultipleProps> = {}) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<CarouselMultipleProps>({
      list: makeList(10),
      columns: 4,
      ...customProps
    })
    const element = ref<HTMLDivElement>()
    const emits = vi.fn()

    let instance!: CarouselMultiple
    scope.run(() => {
      instance = new CarouselMultiple(
        props,
        element,
        new DesignName('test.carouselMultiple'),
        undefined,
        undefined,
        emits as unknown as ConstrEmit<CarouselMultipleEmits>
      )
    })

    return { instance, props, element, emits, scope }
  }

  it('inherits from CarouselAbstract and exposes dynamic columns, gap, and peek CSS variables', () => {
    const { instance, props } = createInstance({ columns: 4, gap: 16, peek: 32 })

    expect(instance).toBeInstanceOf(CarouselAbstract)
    expect(instance.styles).toMatchObject({
      '--test-carouselMultiple-sys-columns': '4',
      '--test-carouselMultiple-sys-gap': '16px',
      '--test-carouselMultiple-sys-peek': '32px'
    })

    props.gap = '1rem'
    props.peek = '10%'
    expect(instance.styles).toMatchObject({
      '--test-carouselMultiple-sys-gap': '1rem',
      '--test-carouselMultiple-sys-peek': '10%'
    })
  })

  it('activates conditional peek ONLY when total slides exceed visible columns', () => {
    const { instance, props } = createInstance({ columns: 4, peek: true, list: makeList(4) })

    expect(instance.classes['test-carouselMultiple--peek']).toBe(false)

    props.list = makeList(3)
    expect(instance.classes['test-carouselMultiple--peek']).toBe(false)

    props.list = makeList(5)
    expect(instance.classes['test-carouselMultiple--peek']).toBe(true)

    props.itemAuto = true
    expect(instance.classes['test-carouselMultiple--peek']).toBe(false)
  })

  it('caps numeric step automatically to the visible slide count', () => {
    const { instance } = createInstance({ columns: 4, step: 99, list: makeList(10) })

    expect(instance.i('layout').getStep()).toBe(4)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(5)
  })

  it('supports page step mode advancing by full visible batch (4 visible: 1 -> 5 -> 7)', () => {
    const { instance } = createInstance({ columns: 4, step: 'page', list: makeList(10) })

    expect(instance.i('layout').getStops()).toEqual([1, 5, 7])
    expect(instance.getPaginationCount()).toBe(3)
    expect(instance.expose.getSelected()).toBe(1)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(5)
    expect(instance.getPaginationSelected()).toBe(2)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(7)
    expect(instance.getPaginationSelected()).toBe(3)

    instance.onPaginationSelect(2)
    expect(instance.expose.getSelected()).toBe(5)
  })

  it('supports overlap step mode so last visible slide becomes first (4 visible: 1 -> 4 -> 7)', () => {
    const { instance } = createInstance({ columns: 4, step: 'overlap', list: makeList(10) })

    expect(instance.i('layout').getStep()).toBe(3)
    expect(instance.i('layout').getStops()).toEqual([1, 4, 7])
    expect(instance.getPaginationCount()).toBe(3)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(4)

    instance.expose.next()
    expect(instance.expose.getSelected()).toBe(7)

    instance.expose.previous()
    expect(instance.expose.getSelected()).toBe(4)
  })

  it('computes dynamic columns from itemWidth and measured viewport size', () => {
    const { instance } = createInstance({
      columns: undefined,
      itemWidth: 200,
      list: makeList(10)
    })
    const layout = instance.i('layout')

    layout.viewportSize.value = 650
    layout.measuredGap.value = 16
    // floor((650 + 16) / (200 + 16)) = floor(666 / 216) = 3
    expect(layout.getColumns()).toBe(3)

    layout.viewportSize.value = 900
    // floor((900 + 16) / (200 + 16)) = floor(916 / 216) = 4
    expect(layout.getColumns()).toBe(4)
  })
})
