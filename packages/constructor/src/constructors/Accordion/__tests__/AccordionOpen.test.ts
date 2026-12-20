// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { nextTick, reactive } from 'vue'
import { AccordionOpen } from '../AccordionOpen'
import type { AccordionProps } from '../props'

describe('AccordionOpen', () => {
  it('should resolve getProp across undefined, open, and modelOpen', () => {
    expect(new AccordionOpen({}).getProp()).toBeUndefined()
    expect(new AccordionOpen({ open: false }).getProp()).toBe(false)
    expect(new AccordionOpen({ open: true }).getProp()).toBe(true)
    expect(new AccordionOpen({ open: false, modelOpen: true }).getProp()).toBe(true)
    expect(new AccordionOpen({ modelOpen: false }).getProp()).toBe(false)
  })

  it('should initialize open ref from props and sync only boolean values', () => {
    const instance = new AccordionOpen({ open: true })

    expect(instance.open.value).toBe(true)

    instance.sync('invalid')
    expect(instance.open.value).toBe(true)

    instance.sync(false)
    expect(instance.open.value).toBe(false)

    instance.sync(true)
    expect(instance.open.value).toBe(true)
  })

  it('should watch incoming open props after onMounted and stop on onUnmounted', async () => {
    const props = reactive<AccordionProps>({ open: false })
    const instance = new AccordionOpen(props)

    instance.onMounted()
    expect(instance.open.value).toBe(false)

    props.open = true
    await nextTick()
    expect(instance.open.value).toBe(true)

    props.open = false
    await nextTick()
    expect(instance.open.value).toBe(false)

    instance.onUnmounted()
    props.open = true
    await nextTick()
    expect(instance.open.value).toBe(false)
  })

  it('should update open state directly via update()', () => {
    const props = reactive<AccordionProps>({ open: false })
    const instance = new AccordionOpen(props)

    props.open = true
    instance.update()
    expect(instance.open.value).toBe(true)

    props.open = false
    instance.update()
    expect(instance.open.value).toBe(false)
  })
})
