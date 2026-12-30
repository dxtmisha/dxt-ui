// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { TextInclude } from '../../../classes/TextInclude'
import { VideoControls } from '../VideoControls'
import { VideoDesign } from '../VideoDesign'
import { VideoOverflow } from '../VideoOverflow'
import { defaultsVideo, type VideoPropsBasic } from '../props'
import type { VideoEngine } from '../VideoEngine'
import type { VideoClasses, VideoComponents, VideoExpose } from '../types'

const createMockEngine = () => {
  const isPlaying = ref(true)
  const muted = ref(false)
  const volume = ref(1)
  const loop = ref(false)
  const fullscreen = ref(false)
  const playbackRate = ref(1)

  const engine = {
    isPlaying,
    muted,
    volume,
    loop,
    fullscreen,
    playbackRate,
    hasCapability: vi.fn(() => true),
    toggle: vi.fn(async () => {}),
    stop: vi.fn(async () => {}),
    toggleMute: vi.fn(async () => {
      muted.value = !muted.value
    }),
    toggleLoop: vi.fn(async () => {
      loop.value = !loop.value
    }),
    toggleFullscreen: vi.fn(async () => {
      fullscreen.value = !fullscreen.value
    }),
    requestPictureInPicture: vi.fn(async () => {}),
    togglePictureInPicture: vi.fn(async () => {}),
    setPlaybackRate: vi.fn(async (rate: number) => {
      playbackRate.value = rate
    }),
    dismissPreviewAndPlay: vi.fn(async () => {}),
    reload: vi.fn(async () => {})
  } as unknown as VideoEngine

  return {
    engine,
    isPlaying,
    muted,
    loop,
    fullscreen,
    playbackRate
  }
}

let activeApp: ReturnType<typeof createApp> | undefined
let container: HTMLDivElement | undefined

afterEach(() => {
  activeApp?.unmount()
  container?.remove()
  activeApp = undefined
  container = undefined
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('VideoOverflow', () => {
  it('keeps all controls inline when unmeasured (SSR) or wide enough', () => {
    const props = reactive<VideoPropsBasic>({
      ...defaultsVideo,
      showStop: true,
      showPlaybackRate: true,
      showLoop: true,
      showPictureInPicture: true
    })
    const { engine } = createMockEngine()
    const text = new TextInclude(props)
    const element = ref<HTMLDivElement | undefined>(undefined)
    const controls = new VideoControls(props, () => engine, () => text, element)
    const overflow = new VideoOverflow(props, element, () => engine, () => controls, () => text)

    // Unmeasured width (SSR / jsdom initial): deterministic inline defaults
    expect(overflow.isVolumeSliderShown()).toBe(true)
    expect(overflow.isTimeShown()).toBe(true)
    expect(overflow.hasOverflowMenu()).toBe(false)
    expect(overflow.isInline('pictureInPicture')).toBe(true)
    expect(overflow.isInline('loop')).toBe(true)
    expect(overflow.isInline('playbackRate')).toBe(true)
    expect(overflow.isInline('stop')).toBe(true)

    // Wide container: everything stays inline
    overflow.setWidth(640)
    expect(overflow.isVolumeSliderShown()).toBe(true)
    expect(overflow.isTimeShown()).toBe(true)
    expect(overflow.hasOverflowMenu()).toBe(false)
    expect(overflow.menuItems.value).toHaveLength(0)
  })

  it('progressively collapses bottom and top rows into the overflow menu as width shrinks', () => {
    const props = reactive<VideoPropsBasic>({
      ...defaultsVideo,
      showProviderBadge: true,
      showStop: true,
      showPlaybackRate: true,
      showLoop: true,
      showPictureInPicture: true
    })
    const { engine } = createMockEngine()
    const text = new TextInclude(props)
    const element = ref<HTMLDivElement | undefined>(undefined)
    const controls = new VideoControls(props, () => engine, () => text, element)
    const overflow = new VideoOverflow(props, element, () => engine, () => controls, () => text)

    // Medium width (~360px): both bottom row (including volumeSlider) and top-right row fit inline
    overflow.setWidth(360)
    expect(overflow.isVolumeSliderShown()).toBe(true)
    expect(overflow.isTimeShown()).toBe(true)
    expect(overflow.hasOverflowMenu()).toBe(false)

    // Narrow card (~270px): collapses volumeSlider on bottom row and moves top-right secondary buttons to menu
    overflow.setWidth(270)
    expect(overflow.isVolumeSliderShown()).toBe(false)
    expect(overflow.isTimeShown()).toBe(true)
    expect(overflow.hasOverflowMenu()).toBe(true)
    expect(overflow.isInline('pictureInPicture')).toBe(false)
    expect(overflow.isInline('loop')).toBe(false)
    expect(overflow.isInline('fullscreen')).toBe(true)
    expect((overflow.menuItems.value as Record<string, unknown>[]).map(item => item.value)).toEqual([
      'loop',
      'pictureInPicture'
    ])

    // Compact card (~220px): moves stop (bottom) and playbackRate (top) into overflow menu too
    overflow.setWidth(220)
    expect(overflow.isInline('stop')).toBe(false)
    expect(overflow.isInline('playbackRate')).toBe(false)
    expect(overflow.isInline('mute')).toBe(true)
    expect(overflow.isInline('fullscreen')).toBe(true)
    expect((overflow.menuItems.value as Record<string, unknown>[]).map(item => item.value)).toEqual([
      'stop',
      'playbackRate',
      'loop',
      'pictureInPicture'
    ])

    // Ultra-narrow (~170px): hides time on bottom row and moves fullscreen into menu on top row
    overflow.setWidth(170)
    expect(overflow.isTimeShown()).toBe(false)
    expect(overflow.isInline('mute')).toBe(true)
    expect(overflow.isInline('fullscreen')).toBe(false)
    expect((overflow.menuItems.value as Record<string, unknown>[]).map(item => item.value)).toContain('fullscreen')

    // Tiny (~90px): moves mute into menu too
    overflow.setWidth(90)
    expect(overflow.isInline('mute')).toBe(false)
    expect((overflow.menuItems.value as Record<string, unknown>[]).map(item => item.value)).toContain('mute')
  })

  it('executes every overflow menu action via onMenuSelect and keeps controls open while menu is open', async () => {
    vi.useFakeTimers()
    const props = reactive<VideoPropsBasic>({
      ...defaultsVideo,
      autoHideControls: true,
      controlsHideDelay: 400,
      showStop: true,
      showPlaybackRate: true,
      showLoop: true,
      showPictureInPicture: true
    })
    const { engine, loop, muted, playbackRate, fullscreen } = createMockEngine()
    const text = new TextInclude(props)
    const root = document.createElement('div')
    const element = ref<HTMLDivElement | undefined>(root)
    const controls = new VideoControls(props, () => engine, () => text, element)
    const overflow = new VideoOverflow(props, element, () => engine, () => controls, () => text)

    overflow.setWidth(90)

    overflow.onMenuSelect('stop')
    expect(engine.stop).toHaveBeenCalledTimes(1)

    overflow.onMenuSelect('mute')
    expect(engine.toggleMute).toHaveBeenCalledTimes(1)
    expect(muted.value).toBe(true)

    overflow.onMenuSelect('playbackRate')
    expect(engine.setPlaybackRate).toHaveBeenCalledTimes(1)
    expect(playbackRate.value).toBe(1.25)

    overflow.onMenuSelect('loop')
    expect(engine.toggleLoop).toHaveBeenCalledTimes(1)
    expect(loop.value).toBe(true)

    overflow.onMenuSelect('pictureInPicture')
    expect(engine.togglePictureInPicture).toHaveBeenCalledTimes(1)

    overflow.onMenuSelect('fullscreen')
    expect(engine.toggleFullscreen).toHaveBeenCalledTimes(1)
    expect(fullscreen.value).toBe(true)

    expect(overflow.selectedMenuValues.value).toEqual(['mute', 'loop', 'fullscreen'])

    // Menu open locks controls visible even after autoHide delay
    controls.setMenuOpen(true)
    vi.advanceTimersByTime(1000)
    expect(controls.isControlsShown()).toBe(true)

    // Closing menu resumes auto-hide countdown
    controls.setMenuOpen(false)
    vi.advanceTimersByTime(400)
    expect(controls.isControlsShown()).toBe(false)
  })

  it('measures DOM element width via measure/apply and renders menu component in VideoDesign on narrow containers', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})

    container = document.createElement('div')
    document.body.appendChild(container)

    const clickedActions: unknown[] = []
    let capturedList: Array<Record<string, unknown>> = []

    const MockMenu = defineComponent({
      name: 'MockMenu',
      props: ['list', 'embedded', 'roleList', 'roleItem', 'autoClose'],
      emits: ['clickLite', 'window'],
      setup(props, { slots, emit }) {
        return () => {
          capturedList = (props.list ?? []) as Array<Record<string, unknown>>
          return h('div', { class: 'mock-overflow-menu' }, [
            slots.control?.({
              binds: { 'data-menu-trigger': 'true', 'aria-haspopup': 'menu' },
              open: ref(false)
            }),
            h('div', { class: 'mock-menu-items' }, capturedList.map(item => h(
              'button',
              {
                'type': 'button',
                'data-overflow-action': String(item.value),
                'onClick': () => {
                  clickedActions.push(item.value)
                  emit('clickLite', { type: 'click', value: item.value, detail: undefined })
                }
              },
              String(item.label ?? '')
            )))
          ])
        }
      }
    })

    const MockButton = defineComponent({
      name: 'MockButton',
      props: ['label', 'icon', 'selected', 'disabled'],
      emits: ['click'],
      setup(props, { emit, attrs }) {
        return () => h('button', { ...attrs, disabled: props.disabled, onClick: (event: MouseEvent) => emit('click', event) }, props.label ?? props.icon ?? '')
      }
    })

    const App = defineComponent({
      setup() {
        const design = new VideoDesign<VideoComponents, VideoExpose, VideoClasses, VideoPropsBasic>(
          'test.video',
          {
            ...defaultsVideo,
            src: 'https://example.com/sample.mp4',
            showProviderBadge: true,
            showStop: true,
            showPlaybackRate: true,
            showLoop: true,
            showPictureInPicture: true
          },
          {
            components: {
              button: MockButton,
              menu: MockMenu
            }
          }
        )
        return design.render()
      }
    })

    // Mock clientWidth before mount so VideoOverflow reads narrow 170px immediately on mount
    const clientWidthSpy = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(170)

    activeApp = createApp(App)
    activeApp.mount(container)
    await nextTick()

    expect(container.querySelector('.mock-overflow-menu')).not.toBeNull()
    expect(container.querySelector('[data-menu-trigger="true"]')).not.toBeNull()
    expect(capturedList.map(item => item.value)).toEqual([
      'stop',
      'playbackRate',
      'loop',
      'pictureInPicture',
      'fullscreen'
    ])

    // Volume slider and time should be unmounted cleanly at 170px
    expect(container.querySelector('.test-video__volumeSlider')).toBeNull()
    expect(container.querySelector('.test-video__time')).toBeNull()

    // Clicking an overflow item triggers the action
    const loopMenuItem = container.querySelector('[data-overflow-action="loop"]') as HTMLButtonElement
    expect(loopMenuItem).not.toBeNull()
    loopMenuItem.click()
    await nextTick()
    expect(clickedActions).toContain('loop')

    clientWidthSpy.mockRestore()
  })
})
