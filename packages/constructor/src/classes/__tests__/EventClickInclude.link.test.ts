// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { EnabledInclude } from '../EnabledInclude'
import { EventClickInclude } from '../EventClickInclude'
import type { EventClickProps } from '../../types/eventClickTypes'

const createEvent = (props: EventClickProps & { dynamic?: boolean, readonly?: boolean }): EventClickInclude => {
  const enabled = new EnabledInclude(props)

  return new EventClickInclude(props, () => enabled, vi.fn())
}

describe('EventClickInclude link', () => {
  it('should treat a link as enabled without the dynamic flag', () => {
    expect(new EnabledInclude({ dynamic: false, href: '#link' } as never).isEnabled).toBe(true)
    expect(new EnabledInclude({ dynamic: false } as never).isEnabled).toBe(false)
  })

  it('should not open an unavailable link', () => {
    const event = new MouseEvent('click', { cancelable: true })

    createEvent({ href: '#link', readonly: true }).onClick(event)

    expect(event.defaultPrevented).toBe(true)
  })

  it('should leave the native navigation of an available link', () => {
    const event = new MouseEvent('click', { cancelable: true })

    createEvent({ href: '#link', dynamic: false }).onClick(event)

    expect(event.defaultPrevented).toBe(false)
  })

  it('should not activate the parent from a nested control with its own role', () => {
    const emits = vi.fn()
    const root = document.createElement('div')
    root.innerHTML = '<span role="button" tabindex="0"></span><span role="button" data-event-type="next"></span>'
    const item = new EventClickInclude({}, undefined, emits)

    for (const child of root.children) {
      item.onKeydown({ key: 'Enter', target: child, currentTarget: root, preventDefault: vi.fn() } as unknown as KeyboardEvent)
    }

    expect(emits).toHaveBeenCalledTimes(2)
    expect(emits.mock.calls[0]?.[2]).toMatchObject({ type: 'next' })
  })
})
