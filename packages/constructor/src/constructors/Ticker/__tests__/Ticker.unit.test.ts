// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Ticker } from '../Ticker'
import type { TickerProps } from '../props'

const create = (props: TickerProps, emits?: any) => new Ticker(
  props,
  ref(),
  new DesignName('d1.ticker'),
  new DesignComponents(),
  undefined,
  emits
)

describe('Ticker (Unit)', () => {
  it('takes the duration from the number of news', () => {
    expect(create({ list: [{ label: 'a' }, { label: 'b' }] }).styles).toEqual({ '--sys-duration': '16s' })
    expect(create({ duration: 5 }).styles).toEqual({ '--sys-duration': '5s' })
  })

  it('toggles the movement', () => {
    const emits = vi.fn()
    const item = create({}, emits)

    item.toggle()

    expect(item.paused.value).toBe(true)
    expect(item.classes).toEqual({ 'd1-ticker--paused': true })
    expect(emits).toHaveBeenCalledWith('update:paused', true)
  })

  it('rejects a dangerous address', () => {
    expect(create({}).getHref({ label: 'a', href: 'javascript:a()' })).toBeUndefined()
  })
})
