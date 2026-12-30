// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import type { VideoEngine } from '../VideoEngine'
import { formatVideoTime, VideoTimeline } from '../VideoTimeline'
import type { VideoPropsBasic } from '../props'

const createMockEngine = () => {
  const currentTime = ref(30)
  const duration = ref(120)
  const buffered = ref(60)
  const volume = ref(0.5)
  const muted = ref(false)

  return {
    currentTime,
    duration,
    buffered,
    volume,
    muted,
    seek: vi.fn(async (seconds: number) => {
      currentTime.value = seconds
    }),
    setVolume: vi.fn(async (value: number) => {
      volume.value = value
    }),
    setMuted: vi.fn(async (value: boolean) => {
      muted.value = value
    }),
    hasCapability: vi.fn(() => true)
  } as unknown as VideoEngine
}

describe('VideoTimeline', () => {
  it('formats durations into MM:SS and HH:MM:SS', () => {
    expect(formatVideoTime(-5)).toBe('0:00')
    expect(formatVideoTime(Number.NaN)).toBe('0:00')
    expect(formatVideoTime(0)).toBe('0:00')
    expect(formatVideoTime(9)).toBe('0:09')
    expect(formatVideoTime(125)).toBe('2:05')
    expect(formatVideoTime(3661)).toBe('1:01:01')
  })

  it('computes clamped percentages and respects scrubbing state', () => {
    const props = reactive<VideoPropsBasic>({})
    const engine = createMockEngine()
    const text = new TextInclude(props)
    const timeline = new VideoTimeline(props, () => engine, () => text)

    expect(timeline.progressPercent).toBe(25)
    expect(timeline.bufferedPercent).toBe(50)
    expect(timeline.currentTimeFormatted).toBe('0:30')
    expect(timeline.durationFormatted).toBe('2:00')

    timeline.onScrubStart()
    timeline.onTimelineInput({ target: { value: '90' } } as unknown as Event)
    expect(timeline.displayTime).toBe(90)
    expect(timeline.progressPercent).toBe(75)
    expect(engine.seek).not.toHaveBeenCalled()

    timeline.onScrubEnd()
    expect(engine.seek).toHaveBeenCalledWith(90)
    expect(timeline.isScrubbing.value).toBe(false)

    // Ending scrub without moving does not emit a duplicate seek
    vi.mocked(engine.seek).mockClear()
    timeline.onScrubStart()
    timeline.onScrubEnd()
    expect(engine.seek).not.toHaveBeenCalled()
  })

  it('clamps out-of-range duration and volume inputs', () => {
    const props = reactive<VideoPropsBasic>({})
    const engine = createMockEngine()
    engine.duration.value = 0
    const text = new TextInclude(props)
    const timeline = new VideoTimeline(props, () => engine, () => text)

    expect(timeline.progressPercent).toBe(0)
    expect(timeline.bufferedPercent).toBe(0)
    expect(timeline.timelineInputBinds.disabled).toBe(true)

    engine.muted.value = true
    timeline.onVolumeInput({ target: { value: '1.5' } } as unknown as Event)
    expect(engine.setMuted).toHaveBeenCalledWith(false)
    expect(engine.setVolume).toHaveBeenCalledWith(1)
  })

  it('builds accessible ARIA range bindings and handles Slider volume changes', () => {
    const props = reactive<VideoPropsBasic>({})
    const engine = createMockEngine()
    const text = new TextInclude(props)
    const timeline = new VideoTimeline(props, () => engine, () => text)

    expect(timeline.timelineInputBinds['aria-label']).toBe('Seek video')
    expect(timeline.timelineInputBinds['aria-valuenow']).toBe(30)
    expect(timeline.timelineInputBinds['aria-valuemax']).toBe(120)
    expect(timeline.volumeInputBinds['aria-label']).toBe('Volume')
    expect(timeline.volumeInputBinds['aria-valuenow']).toBe(50)
    expect(timeline.volumeSliderBinds.ariaLabel).toBe('Volume')
    expect(timeline.volumeSliderBinds.value).toBe(50)

    engine.muted.value = true
    timeline.onVolumeSliderChange(80)
    expect(engine.setMuted).toHaveBeenCalledWith(false)
    expect(engine.setVolume).toHaveBeenCalledWith(0.8)
  })
})
