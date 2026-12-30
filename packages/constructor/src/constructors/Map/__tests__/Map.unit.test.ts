// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Map } from '../Map'
import type { MapProps } from '../props'

describe('Map (Unit)', () => {
  it('keeps optional controls, scaleControl, and skeleton unallocated when disabled and exposes accessible region attributes', () => {
    const scope = effectScope()
    const props = reactive<MapProps>({
      center: { latitude: 16.0544, longitude: 108.2022 },
      zoom: 13,
      showControls: false,
      showScale: false,
      isSkeleton: false
    })
    const element = ref<HTMLDivElement | undefined>()

    let instance!: Map

    scope.run(() => {
      instance = new Map(props, element, new DesignName('d1.map'))
    })

    expect(instance.hasInstance('controls')).toBe(false)
    expect(instance.hasInstance('scaleControl')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.aria.role).toBe('region')
    expect(instance.aria['aria-label']).toBe('Map')
    expect(instance.isEmpty()).toBe(false)

    scope.stop()
  })

  it('reports empty state when neither center, markers, nor mapView are provided', () => {
    const scope = effectScope()
    const props = reactive<MapProps>({})
    const element = ref<HTMLDivElement | undefined>()

    let instance!: Map

    scope.run(() => {
      instance = new Map(props, element, new DesignName('d1.map'))
    })

    expect(instance.isEmpty()).toBe(true)
    expect(instance.getEmptyText()).toBe('Map coordinates are not specified')

    scope.stop()
  })

  it('safely tears down on unmount even if markers and overlays were never instantiated before scope disposal', () => {
    const scope = effectScope()
    const props = reactive<MapProps>({
      center: { latitude: 16.0544, longitude: 108.2022 }
    })
    const element = ref<HTMLDivElement | undefined>()

    let instance!: Map

    scope.run(() => {
      instance = new Map(props, element, new DesignName('d1.map'))
    })

    const engine = instance.i('engine')
    expect(instance.hasInstance('overlays')).toBe(false)

    scope.stop()

    expect(() => {
      engine.onUnmounted()
    }).not.toThrow()
    expect(instance.hasInstance('overlays')).toBe(false)
  })

  it('falls back to localized error and region aria-label when empty strings are passed and disables retry button when disabled', () => {
    const scope = effectScope()
    const props = reactive<MapProps>({
      center: { latitude: 16.0544, longitude: 108.2022 },
      ariaLabel: '',
      error: true,
      errorMessage: '',
      disabled: true
    })
    const element = ref<HTMLDivElement | undefined>()

    let instance!: Map

    scope.run(() => {
      instance = new Map(props, element, new DesignName('d1.map'))
    })

    expect(instance.aria['aria-label']).toBe('Map')
    expect(instance.aria['aria-disabled']).toBe('true')
    expect(instance.binds.tabindex).toBe(-1)
    expect(instance.getErrorText()).toBe('Failed to load map')
    expect(instance.retryButtonBinds.disabled).toBe(true)

    scope.stop()
  })
})
