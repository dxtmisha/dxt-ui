// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { nextTick, reactive } from 'vue'
import { AccordionGroup } from '../AccordionGroup'
import { AccordionOpen } from '../AccordionOpen'
import type { AccordionProps } from '../props'

describe('AccordionGroup', () => {
  it('should detect non-empty group names via static is()', () => {
    expect(AccordionGroup.is({})).toBe(false)
    expect(AccordionGroup.is({ group: '' })).toBe(false)
    expect(AccordionGroup.is({ group: '   ' })).toBe(false)
    expect(AccordionGroup.is({ group: 'alpha' })).toBe(true)
  })

  it('should auto-close other open accordions in the same group without affecting other groups', async () => {
    const propsA = reactive<AccordionProps>({ group: 'alpha', open: false })
    const propsB = reactive<AccordionProps>({ group: 'alpha', open: false })
    const propsC = reactive<AccordionProps>({ group: 'beta', open: false })

    const openA = new AccordionOpen(propsA)
    const openB = new AccordionOpen(propsB)
    const openC = new AccordionOpen(propsC)

    const groupA = new AccordionGroup(propsA, () => openA)
    const groupB = new AccordionGroup(propsB, () => openB)
    const groupC = new AccordionGroup(propsC, () => openC)

    groupA.onMounted()
    groupB.onMounted()
    groupC.onMounted()

    openA.sync(true)
    openC.sync(true)
    await nextTick()

    expect(openA.open.value).toBe(true)
    expect(openB.open.value).toBe(false)
    expect(openC.open.value).toBe(true)

    openB.sync(true)
    await nextTick()

    expect(openA.open.value).toBe(false)
    expect(openB.open.value).toBe(true)
    expect(openC.open.value).toBe(true)

    // Switch groupC into group alpha and open it
    propsC.group = 'alpha'
    await nextTick()
    openC.sync(false)
    await nextTick()
    openC.sync(true)
    await nextTick()

    expect(openB.open.value).toBe(false)
    expect(openC.open.value).toBe(true)

    groupA.onUnmounted()
    groupB.onUnmounted()
    groupC.onUnmounted()
  })

  it('should close the open neighbour as soon as an open accordion moves into its group', async () => {
    const propsA = reactive<AccordionProps>({ group: 'epsilon' })
    const propsB = reactive<AccordionProps>({ group: 'zeta' })

    const openA = new AccordionOpen(propsA)
    const openB = new AccordionOpen(propsB)

    const groupA = new AccordionGroup(propsA, () => openA)
    const groupB = new AccordionGroup(propsB, () => openB)

    groupA.onMounted()
    groupB.onMounted()
    openA.sync(true)
    openB.sync(true)
    await nextTick()

    propsB.group = 'epsilon'
    await nextTick()

    expect(openA.open.value).toBe(false)
    expect(openB.open.value).toBe(true)

    groupA.onUnmounted()
    groupB.onUnmounted()
  })

  it('should close other open accordions when mounting already open', () => {
    const propsA = reactive<AccordionProps>({ group: 'gamma', open: true })
    const propsB = reactive<AccordionProps>({ group: 'gamma', open: true })

    const openA = new AccordionOpen(propsA)
    const openB = new AccordionOpen(propsB)

    const groupA = new AccordionGroup(propsA, () => openA)
    const groupB = new AccordionGroup(propsB, () => openB)

    groupA.onMounted()
    expect(openA.open.value).toBe(true)

    groupB.onMounted()
    expect(openA.open.value).toBe(false)
    expect(openB.open.value).toBe(true)

    groupA.onUnmounted()
    groupB.onUnmounted()
  })

  it('should stop watching and unregister on unmount', async () => {
    const propsA = reactive<AccordionProps>({ group: 'delta', open: false })
    const propsB = reactive<AccordionProps>({ group: 'delta', open: false })

    const openA = new AccordionOpen(propsA)
    const openB = new AccordionOpen(propsB)

    const groupA = new AccordionGroup(propsA, () => openA)
    const groupB = new AccordionGroup(propsB, () => openB)

    groupA.onMounted()
    groupB.onMounted()

    openA.sync(true)
    await nextTick()
    expect(openA.open.value).toBe(true)

    groupB.onUnmounted()
    openB.sync(true)
    await nextTick()

    expect(openA.open.value).toBe(true)
    expect(openB.open.value).toBe(true)

    groupA.onUnmounted()
  })
})
