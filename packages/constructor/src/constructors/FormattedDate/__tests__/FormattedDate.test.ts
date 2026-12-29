// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, nextTick, reactive } from 'vue'
import { GeoRef } from '@dxtmisha/functional'

import { FormattedDateDesign } from '../FormattedDateDesign'
import { defaultsFormattedDate, type FormattedDatePropsBasic } from '../props'

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 0, 10, 12, 0, 0))
  GeoRef.set('en-US')
})

afterEach(() => {
  vi.useRealTimers()
})

const mount = (props: FormattedDatePropsBasic) => {
  const element = document.createElement('div')

  createApp(defineComponent({
    setup: () => new FormattedDateDesign('d1.formattedDate', props).render()
  })).mount(element)

  return () => element.querySelector('time') as HTMLTimeElement
}

const create = async (props: FormattedDatePropsBasic) => {
  const time = mount({ ...defaultsFormattedDate, ...props })

  await nextTick()

  return time()
}

describe('FormattedDate', () => {
  it('formats a date and keeps the local day in datetime', async () => {
    const time = await create({ value: '2026-01-05' })

    expect(time.textContent).toBe('Jan 05, 2026')
    expect(time.getAttribute('datetime')).toBe('2026-01-05')
  })

  it('supports types, format options and a Date object', async () => {
    expect((await create({ value: new Date(2026, 0, 5, 15, 7), type: 'hour-minute', hour24: true })).textContent).toBe('15:07')
    expect((await create({ value: '2026-01-05', format: 'long' })).textContent).toBe('January 05, 2026')
    expect((await create({ value: '2026-01-05', type: 'year-month' })).getAttribute('datetime')).toBe('2026-01')
  })

  it('shows relative time, falling back to the date outside the limit', async () => {
    expect((await create({ value: new Date(2026, 0, 8, 12), relative: true })).textContent).toBe('2 days ago')
    expect((await create({ value: '2026-01-09', relative: true, relativeLimit: 7 })).textContent).toContain('day')
    expect((await create({ value: '2025-03-01', relative: true, relativeLimit: 7 })).textContent).toBe('Mar 01, 2025')
  })

  it('does not treat an empty or wrong value as today', async () => {
    for (const value of [undefined, '', 'abc']) {
      const time = await create({ value })

      expect(time.textContent).toBe('--')
      expect(time.hasAttribute('datetime')).toBe(false)
    }
  })

  it('returns the raw value without formatting', async () => {
    expect((await create({ value: '2026-01-05', formatting: false })).textContent).toBe('2026-01-05')
  })

  it('reacts to value and language changes', async () => {
    const props = reactive<FormattedDatePropsBasic>({ ...defaultsFormattedDate, value: '2026-01-05' })
    const time = mount(props)

    props.value = '2026-02-06'
    props.language = 'en-GB'
    await nextTick()

    expect(time().textContent).toBe('06 Feb 2026')
  })

  it('adds the skeleton class only in the skeleton state', async () => {
    expect((await create({ value: '2026-01-05' })).className).not.toContain('skeleton')
    expect((await create({ value: '2026-01-05', isSkeleton: true })).className).toContain('skeleton')
  })

  it('updates relative time while mounted', async () => {
    const time = await create({ value: new Date(), relative: true })
    const start = time.textContent

    await vi.advanceTimersByTimeAsync(5000)
    expect(time.textContent).not.toBe(start)
    expect(time.textContent).toBe('5 seconds ago')

    await vi.advanceTimersByTimeAsync(180000)
    expect(time.textContent).toBe('3 minutes ago')
  })
})
