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

  it('shares reactive state refs via executeUseLocal so selected, compact, and open can be mutated externally', () => {
    const first = useCmsNavigation()
    const second = useCmsNavigation()

    expect(first).toBe(second)
    expect(first.navigationSelected.value).toBeUndefined()
    expect(first.navigationCompact.value).toBe(false)
    expect(first.navigationOpen.value).toBe(false)

    first.navigationSelected.value = 'dashboard'
    expect(second.navigationSelected.value).toBe('dashboard')

    first.navigationCompact.value = true
    expect(second.navigationCompact.value).toBe(true)

    second.toggleNavigationCompact()
    expect(first.navigationCompact.value).toBe(false)

    first.navigationOpen.value = true
    expect(second.navigationOpen.value).toBe(true)

    second.toggleNavigationOpen()
    expect(first.navigationOpen.value).toBe(false)

    first.toggleNavigationOpen(true)
    expect(second.navigationOpen.value).toBe(true)

    first.toggleNavigationOpen(new MouseEvent('click'))
    expect(second.navigationOpen.value).toBe(false)

    first.toggleNavigationCompact(true)
    expect(second.navigationCompact.value).toBe(true)

    first.toggleNavigationCompact(new MouseEvent('click'))
    expect(second.navigationCompact.value).toBe(false)
  })

  it('resets all navigation state refs to defaults on resetNavigation', () => {
    const navigation = useCmsNavigation()

    navigation.navigationSelected.value = 'dashboard'
    navigation.navigationCompact.value = true
    navigation.navigationOpen.value = true

    navigation.resetNavigation()

    expect(navigation.navigationSelected.value).toBeUndefined()
    expect(navigation.navigationCompact.value).toBe(false)
    expect(navigation.navigationOpen.value).toBe(false)
  })
})
