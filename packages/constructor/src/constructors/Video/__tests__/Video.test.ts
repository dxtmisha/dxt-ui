// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { VideoDesign } from '../VideoDesign'
import type { VideoClasses, VideoComponents, VideoExpose, VideoSlots } from '../types'
import type { VideoPropsBasic } from '../props'

const createMockComponents = () => ({
  button: defineComponent({
    name: 'MockButton',
    props: ['label', 'icon', 'selected', 'disabled'],
    emits: ['click'],
    setup(props, { emit, attrs }) {
      return () => h('button', { ...attrs, disabled: props.disabled, onClick: (event: MouseEvent) => emit('click', event) }, props.label ?? props.icon ?? '')
    }
  }),
  icon: defineComponent({
    name: 'MockIcon',
    props: ['icon'],
    setup(props) {
      return () => h('span', { class: 'mock-icon' }, props.icon ?? '')
    }
  }),
  image: defineComponent({
    name: 'MockImage',
    props: ['value', 'image'],
    setup(props) {
      return () => h('img', { class: 'mock-image', src: String(props.value ?? props.image ?? '') })
    }
  }),
  progress: defineComponent({
    name: 'MockProgress',
    props: ['circular', 'visible'],
    setup() {
      return () => h('span', { class: 'mock-progress' }, 'loading')
    }
  })
})

let activeApp: ReturnType<typeof createApp> | undefined
let container: HTMLDivElement | undefined

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
})

afterEach(() => {
  activeApp?.unmount()
  container?.remove()
  activeApp = undefined
  container = undefined
  vi.restoreAllMocks()
})

const mountVideo = async (props: VideoPropsBasic, slots?: VideoSlots) => {
  container = document.createElement('div')
  document.body.appendChild(container)

  let exposed: VideoExpose | undefined
  const App = defineComponent({
    setup() {
      const design = new VideoDesign<VideoComponents, VideoExpose, VideoClasses, VideoPropsBasic>(
        'test.video',
        props,
        {
          components: createMockComponents()
        }
      )
      exposed = design.expose()
      return design.render()
    }
  })

  activeApp = createApp({
    render: () => h(App, null, slots as Record<string, () => unknown>)
  })
  activeApp.mount(container)
  await nextTick()
  await nextTick()

  return { container, exposed }
}

describe('Video (integration)', () => {
  it('renders custom controls, badge, timeline, and HTML5 player for direct source', async () => {
    const { container: root, exposed } = await mountVideo({
      src: 'https://example.com/sample.mp4',
      title: 'Direct video',
      controlsMode: 'custom',
      showProviderBadge: true,
      showStop: true,
      showPlaybackRate: true,
      showLoop: true,
      showPictureInPicture: true,
      iconPlay: 'play_arrow',
      iconPause: 'pause',
      iconStop: 'stop',
      iconVolume: 'volume_up',
      iconMute: 'volume_off',
      iconFullscreen: 'fullscreen',
      iconLoop: 'repeat',
      iconPictureInPicture: 'picture_in_picture_alt'
    })

    expect(root.querySelector('.test-video__player video')).toBeTruthy()
    expect(root.querySelector('.test-video__controls')).toBeTruthy()
    expect(root.querySelector('.test-video__timeline')).toBeTruthy()
    const controlsChildren = Array.from(root.querySelector('.test-video__controls')?.children ?? [])
    expect(controlsChildren[0]?.classList.contains('test-video__controlsEnd')).toBe(true)
    expect(controlsChildren[0]?.getAttribute('data-video-interface')).toBe('top')
    expect(controlsChildren[1]?.classList.contains('test-video__controlsBar')).toBe(true)
    expect(controlsChildren[2]?.classList.contains('test-video__timeline')).toBe(true)
    expect(root.querySelector('.test-video__badge')?.textContent).toBe('direct')
    expect(exposed?.isControl.value).toBe(true)
  })

  it('renders preview poster facade with central play button and dismisses on click', async () => {
    const { container: root } = await mountVideo({
      src: 'https://example.com/sample.mp4',
      preview: true,
      poster: 'https://example.com/poster.jpg',
      iconPlay: 'play_arrow'
    })

    expect(root.querySelector('.test-video__poster img')).toBeTruthy()
    expect(root.querySelector('.test-video__playOverlay button')).toBeTruthy()

    ;(root.querySelector('.test-video__poster') as HTMLElement).click()
    await nextTick()
    await nextTick()

    expect(root.querySelector('.test-video__poster')).toBeNull()
  })

  it('auto-renders direct video frame or provider thumbnail in preview mode without explicit poster', async () => {
    const directPreview = await mountVideo({
      src: 'https://example.com/sample.mp4',
      preview: true,
      iconPlay: 'play_arrow'
    })
    expect(directPreview.container.querySelector('.test-video__poster video')).toBeTruthy()
    activeApp?.unmount()
    container?.remove()

    const youtubePreview = await mountVideo({
      src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      preview: true,
      iconPlay: 'play_arrow'
    })
    expect(youtubePreview.container.querySelector('.test-video__poster img')?.getAttribute('src'))
      .toBe('https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg')
  })

  it('allows hiding every individual control and the entire controls container', async () => {
    const noControls = await mountVideo({
      src: 'https://example.com/sample.mp4',
      controlsMode: 'custom',
      showControls: false
    })
    expect(noControls.container.querySelector('.test-video__controls')).toBeNull()
    activeApp?.unmount()
    container?.remove()

    const timelineOnly = await mountVideo({
      src: 'https://example.com/sample.mp4',
      controlsMode: 'custom',
      showPlay: false,
      showStop: false,
      showVolume: false,
      showTime: false,
      showPlaybackRate: false,
      showLoop: false,
      showPictureInPicture: false,
      showFullscreen: false,
      showTimeline: true
    })
    expect(timelineOnly.container.querySelector('.test-video__controlsBar')).toBeNull()
    expect(timelineOnly.container.querySelector('.test-video__timeline')).toBeTruthy()
    activeApp?.unmount()
    container?.remove()

    const allHidden = await mountVideo({
      src: 'https://example.com/sample.mp4',
      controlsMode: 'custom',
      showPlay: false,
      showVolume: false,
      showTime: false,
      showFullscreen: false,
      showTimeline: false
    })
    expect(allHidden.container.querySelector('.test-video__controls')).toBeNull()
    activeApp?.unmount()
    container?.remove()

    const muteOnly = await mountVideo({
      src: 'https://example.com/sample.mp4',
      controlsMode: 'custom',
      showMute: true,
      showVolumeSlider: false,
      iconVolume: 'volume_up'
    })
    expect(muteOnly.container.querySelector('.test-video__volume button')).toBeTruthy()
    expect(muteOnly.container.querySelector('.test-video__volumeSlider')).toBeNull()
    activeApp?.unmount()
    container?.remove()

    const sliderOnly = await mountVideo({
      src: 'https://example.com/sample.mp4',
      controlsMode: 'custom',
      showMute: false,
      showVolumeSlider: true
    })
    expect(sliderOnly.container.querySelector('.test-video__volume button')).toBeNull()
    expect(sliderOnly.container.querySelector('.test-video__volumeSlider')).toBeTruthy()
  })

  it('renders empty, error, loading, and custom slots cleanly', async () => {
    const empty = await mountVideo({ src: '' })
    expect(empty.container.querySelector('.test-video__empty')).toBeTruthy()
    activeApp?.unmount()
    container?.remove()

    const error = await mountVideo({
      src: 'https://example.com/broken.mp4',
      error: true,
      errorMessage: 'Stream unavailable',
      iconError: 'error_outline',
      iconRetry: 'refresh'
    })
    expect(error.container.querySelector('.test-video__error')?.textContent).toContain('Stream unavailable')
    activeApp?.unmount()
    container?.remove()

    const slotted = await mountVideo(
      {
        src: 'https://example.com/sample.mp4',
        controlsMode: 'custom',
        loading: true
      },
      {
        default: () => h('div', { class: 'slot-default' }, 'Default'),
        overlay: () => h('div', { class: 'slot-overlay' }, 'Overlay'),
        loading: () => h('div', { class: 'slot-loading' }, 'Custom Loading'),
        controls: () => h('div', { class: 'slot-controls' }, 'Custom Controls')
      }
    )

    expect(slotted.container.querySelector('.slot-default')?.textContent).toBe('Default')
    expect(slotted.container.querySelector('.slot-overlay')?.textContent).toBe('Overlay')
    expect(slotted.container.querySelector('.slot-loading')?.textContent).toBe('Custom Loading')
    expect(slotted.container.querySelector('.slot-controls')?.textContent).toBe('Custom Controls')
  })

  it('uses standard native controls for all third-party video hostings by default unless an explicit controls slot is provided', async () => {
    const youtubeDefault = await mountVideo({
      src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      controlsMode: 'custom',
      showProviderBadge: true
    })
    expect(youtubeDefault.exposed?.isControl.value).toBe(true)
    expect(youtubeDefault.exposed?.getEmbedDescriptor()?.url).toContain('controls=1')
    expect(youtubeDefault.container.querySelector('.test-video__controls')).toBeNull()
    expect(youtubeDefault.container.querySelector('.test-video__badge')?.textContent).toBe('youtube')
    activeApp?.unmount()
    container?.remove()

    const vimeoDefault = await mountVideo({
      src: 'https://vimeo.com/22439234',
      controlsMode: 'custom'
    })
    expect(vimeoDefault.exposed?.isControl.value).toBe(true)
    expect(vimeoDefault.exposed?.getEmbedDescriptor()?.url).toContain('controls=1')
    expect(vimeoDefault.container.querySelector('.test-video__controls')).toBeNull()
    activeApp?.unmount()
    container?.remove()

    const vkDefault = await mountVideo({
      src: 'https://vkvideo.ru/video-227034863_456239527',
      controlsMode: 'custom',
      showProviderBadge: true
    })
    expect(vkDefault.exposed?.isControl.value).toBe(true)
    expect(vkDefault.container.querySelector('.test-video__controls')).toBeNull()
    expect(vkDefault.container.querySelector('.test-video__badge')?.textContent).toBe('vk')
    activeApp?.unmount()
    container?.remove()

    const youtubeWithSlot = await mountVideo(
      {
        src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        controlsMode: 'custom'
      },
      {
        controls: () => h('div', { class: 'slot-youtube-controls' }, 'Explicit Slot Controls')
      }
    )
    expect(youtubeWithSlot.exposed?.getEmbedDescriptor()?.url).toContain('controls=0')
    expect(youtubeWithSlot.container.querySelector('.slot-youtube-controls')?.textContent).toBe('Explicit Slot Controls')
  })
})
