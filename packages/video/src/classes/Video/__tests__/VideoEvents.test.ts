// @vitest-environment node
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { VideoEvents } from '../VideoEvents'

describe('VideoEvents', () => {
  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('subscribes, emits, unsubscribes, and supports once()', () => {
    const events = new VideoEvents()
    const playListener = vi.fn()
    const onceListener = vi.fn()

    const unsubscribe = events.on('play', playListener)
    events.once('play', onceListener)

    expect(events.has('play')).toBe(true)
    expect(events.getCount('play')).toBe(2)

    events.emit('play', { currentTime: 5 })
    events.emit('play', { currentTime: 10 })

    expect(playListener).toHaveBeenCalledTimes(2)
    expect(onceListener).toHaveBeenCalledTimes(1)
    expect(onceListener).toHaveBeenCalledWith({ currentTime: 5 })

    unsubscribe()
    expect(events.getCount('play')).toBe(0)
    expect(events.has('play')).toBe(false)
  })

  it('isolates listener exceptions and reports them to ErrorCenter', () => {
    ErrorCenter.setIsConsole(false)
    const reported: string[] = []
    ErrorCenter.addHandler('video', (cause) => {
      reported.push(cause.code)
    })

    const events = new VideoEvents()
    const failingListener = vi.fn(() => {
      throw new Error('listener boom')
    })
    const safeListener = vi.fn()

    events.on('pause', failingListener)
    events.on('pause', safeListener)
    events.emit('pause', { currentTime: 3 })

    expect(failingListener).toHaveBeenCalledTimes(1)
    expect(safeListener).toHaveBeenCalledTimes(1)
    expect(reported).toEqual(['listenerError'])
  })

  it('removes pending once() listeners when off() is called with the original listener', () => {
    const events = new VideoEvents()
    const listener = vi.fn()

    events.once('ready', listener)
    expect(events.getCount('ready')).toBe(1)

    events.off('ready', listener)
    expect(events.getCount('ready')).toBe(0)

    events.emit('ready', {
      state: {
        status: 'ready',
        ready: true,
        currentTime: 0,
        duration: 0,
        buffered: 0,
        volume: 1,
        muted: false,
        playbackRate: 1,
        loop: false,
        fullscreen: false
      }
    })
    expect(listener).not.toHaveBeenCalled()
  })
})
