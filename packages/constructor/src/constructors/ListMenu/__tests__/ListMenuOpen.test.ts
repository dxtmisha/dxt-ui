// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'

import { ListMenuOpen } from '../ListMenuOpen'

describe('ListMenuOpen', () => {
  it('should initialize from props.open across undefined, false, and true', () => {
    const undefinedState = new ListMenuOpen({})
    expect(undefinedState.open.value).toBe(false)
    expect(undefinedState.is()).toBe(false)

    const closedState = new ListMenuOpen({ open: false })
    expect(closedState.open.value).toBe(false)
    expect(closedState.is()).toBe(false)

    const openState = new ListMenuOpen({ open: true })
    expect(openState.open.value).toBe(true)
    expect(openState.is()).toBe(true)
  })

  it('should update internal state via set and allow closing when props.open is initially true', () => {
    const state = new ListMenuOpen({ open: true })

    expect(state.is()).toBe(true)

    state.set({ open: true })
    expect(state.is()).toBe(true)

    state.set({ open: false })
    expect(state.open.value).toBe(false)
    expect(state.is()).toBe(false)

    state.set({ open: true })
    expect(state.open.value).toBe(true)
    expect(state.is()).toBe(true)
  })

  it('should synchronize props.open changes after onMounted including closing after user open', async () => {
    const scope = effectScope()
    const props = reactive<{ open?: boolean }>({ open: false })

    await scope.run(async () => {
      const state = new ListMenuOpen(props)
      state.setScope(scope)
      state.onMounted()

      expect(state.is()).toBe(false)

      // User opens the menu while props.open is still false
      state.set({ open: true })
      expect(state.is()).toBe(true)

      // Parent sets open=true then closes via open=false
      props.open = true
      await nextTick()
      expect(state.is()).toBe(true)

      props.open = false
      await nextTick()
      expect(state.is()).toBe(false)

      // Parent opens then resets to undefined
      props.open = true
      await nextTick()
      expect(state.is()).toBe(true)

      props.open = undefined
      await nextTick()
      expect(state.is()).toBe(false)

      // Cleanup stops watcher
      state.stopAll()
      props.open = true
      await nextTick()
      expect(state.is()).toBe(false)
    })

    scope.stop()
  })

  it('should sync pre-mount props.open updates without overwriting explicit state when undefined', () => {
    const scope = effectScope()
    const controlledProps = reactive<{ open?: boolean }>({ open: false })
    const uncontrolledProps = reactive<{ open?: boolean }>({})

    scope.run(() => {
      const controlled = new ListMenuOpen(controlledProps)
      controlled.setScope(scope)
      controlledProps.open = true
      controlled.onMounted()
      expect(controlled.is()).toBe(true)
      controlled.stopAll()

      const uncontrolled = new ListMenuOpen(uncontrolledProps)
      uncontrolled.setScope(scope)
      uncontrolled.set({ open: true })
      uncontrolled.onMounted()
      expect(uncontrolled.is()).toBe(true)
      uncontrolled.stopAll()
    })

    scope.stop()
  })

  it('should keep state isolated between separate instances', () => {
    const first = new ListMenuOpen({ open: false })
    const second = new ListMenuOpen({ open: false })

    first.set({ open: true })

    expect(first.is()).toBe(true)
    expect(second.is()).toBe(false)
  })
})
