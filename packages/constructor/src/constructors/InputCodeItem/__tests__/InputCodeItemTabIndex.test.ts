// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import { InputCodeItemTabIndex } from '../InputCodeItemTabIndex'

describe('InputCodeItemTabIndex', () => {
  it('resets to the latest prop and releases watchers on stopAll', async () => {
    const props = reactive<{ tabindex?: number | string }>({})
    const controller = new InputCodeItemTabIndex(props)
    expect(controller.get()).toBeUndefined()
    controller.onMounted()
    controller.onMounted()
    props.tabindex = 0
    await nextTick()
    expect(controller.get()).toBe(0)
    controller.set('-1')
    expect(controller.get()).toBe('-1')
    controller.reset()
    expect(controller.get()).toBe(0)
    controller.stopAll()
    props.tabindex = '2'
    await nextTick()
    expect(controller.get()).toBe(0)
  })

  it('should initialize, set, reset, and sync props.tabindex on mount', async () => {
    const props = reactive<{ tabindex?: number | string }>({ tabindex: 1 })
    const scope = effectScope()
    let tabIndex!: InputCodeItemTabIndex

    scope.run(() => {
      tabIndex = new InputCodeItemTabIndex(props)
      expect(tabIndex.get()).toBe(1)

      tabIndex.onMounted()
    })

    tabIndex.set(2)
    expect(tabIndex.get()).toBe(2)

    tabIndex.reset()
    expect(tabIndex.get()).toBe(1)

    props.tabindex = -1
    await nextTick()
    expect(tabIndex.get()).toBe(-1)

    scope.stop()
  })
})
