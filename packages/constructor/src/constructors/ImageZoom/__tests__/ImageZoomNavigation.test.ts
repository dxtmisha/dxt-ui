import './testWarnings'
import { describe, expect, it, vi } from 'vitest'

import type { TextInclude } from '../../../classes/TextInclude'
import { ImageZoomNavigation } from '../ImageZoomNavigation'
import type { ImageZoomState } from '../ImageZoomState'
import type { ImageZoomProps } from '../props'

describe('ImageZoomNavigation', () => {
  const createNavigation = (props: ImageZoomProps = {}, zoomed = false, max = false) => {
    const state = {
      isZoomed: () => zoomed,
      isMax: () => max,
      zoomIn: vi.fn(),
      zoomOut: vi.fn(),
      reset: vi.fn()
    }
    const text = { zoomIn: 'In', zoomOut: 'Out', zoomReset: 'Reset' }

    return {
      state,
      navigation: new ImageZoomNavigation(
        props,
        () => state as unknown as ImageZoomState,
        () => text as unknown as TextInclude,
        'viewport-1'
      )
    }
  }

  it('builds labelled buttons that control the viewport', () => {
    const { navigation, state } = createNavigation({ iconZoomIn: 'plus' })

    expect(navigation.getZoomInBinds()).toMatchObject({
      'icon': 'plus',
      'title': 'In',
      'aria-label': 'In',
      'aria-controls': 'viewport-1',
      'disabled': false,
      'onClick': state.zoomIn
    })
  })

  it('marks unavailable actions with aria-disabled, keeping the buttons focusable', () => {
    const { navigation } = createNavigation()

    expect(navigation.getZoomOutBinds()).toMatchObject({ 'aria-disabled': 'true', 'disabled': false })
    expect(navigation.getZoomResetBinds()).toMatchObject({ 'aria-disabled': 'true', 'disabled': false })
    expect(navigation.getZoomInBinds()).not.toHaveProperty('aria-disabled')
    expect(createNavigation({}, true, true).navigation.getZoomInBinds()).toMatchObject({ 'aria-disabled': 'true' })
  })

  it('disables the buttons of a disabled component and merges button attributes', () => {
    const { navigation } = createNavigation({ disabled: true, buttonZoomResetAttrs: { title: 'Custom' } })

    expect(navigation.getZoomResetBinds()).toMatchObject({ disabled: true, title: 'Custom' })
  })
})
