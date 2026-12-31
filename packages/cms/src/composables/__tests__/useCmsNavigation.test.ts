// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useCmsNavigation } from '../useCmsNavigation'

describe('useCmsNavigation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useCmsNavigation().destroyExecute?.()
  })

  afterEach(() => {
    useCmsNavigation().destroyExecute?.()
    vi.restoreAllMocks()
  })

  it('shares reactive state refs via executeUseLocal so compact and menu can be mutated externally', () => {
    const first = useCmsNavigation()
    const second = useCmsNavigation()

    expect(first).toBe(second)
    expect(first.navigationCompact.value).toBe(false)
    expect(first.navigationMenu.value).toBeUndefined()

    first.navigationCompact.value = true
    expect(second.navigationCompact.value).toBe(true)

    second.toggleNavigationCompact()
    expect(first.navigationCompact.value).toBe(false)

    first.openNavigationMenu('profile')
    expect(second.navigationMenu.value).toBe('profile')

    second.closeNavigationMenu()
    expect(first.navigationMenu.value).toBeUndefined()
  })

  it('resets all navigation state refs to defaults on resetNavigation', () => {
    const navigation = useCmsNavigation()

    navigation.navigationSelected.value = 'dashboard'
    navigation.navigationCompact.value = true
    navigation.navigationMenu.value = 'settings'
    navigation.navigationDisabled.value = true

    navigation.resetNavigation()

    expect(navigation.navigationSelected.value).toBeUndefined()
    expect(navigation.navigationCompact.value).toBe(false)
    expect(navigation.navigationMenu.value).toBeUndefined()
    expect(navigation.navigationDisabled.value).toBe(false)
  })
})
