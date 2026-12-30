// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { ModelInclude } from '../../../classes/ModelInclude'
import { VideoEngine } from '../VideoEngine'
import type { VideoPropsBasic } from '../props'
import type { VideoEmits } from '../types'

describe('VideoEngine', () => {
  it('resolves direct HTML5 video metadata as controllable', () => {
    const props = reactive<VideoPropsBasic>({
      src: 'https://example.com/movie.mp4',
      title: 'Sample movie'
    })
    const rootElement = ref<HTMLDivElement | undefined>()
    const playerElement = ref<HTMLDivElement | undefined>()
    const engine = new VideoEngine(props, rootElement, playerElement)

    expect(engine.hasSource()).toBe(true)
    expect(engine.providerName.value).toBe('direct')
    expect(engine.isControl()).toBe(true)
    expect(engine.capabilitiesData.value.play).toBe(true)
    expect(engine.embedDescriptor.value?.tag).toBe('video')
    engine.onUnmounted()
  })

  it('resolves embed-only provider (Bilibili) with isControl() === false and safe descriptor', () => {
    const props = reactive<VideoPropsBasic>({
      src: 'https://www.bilibili.com/video/BV1GJ411x7h7',
      title: 'Bilibili clip'
    })
    const rootElement = ref<HTMLDivElement | undefined>()
    const playerElement = ref<HTMLDivElement | undefined>()
    const engine = new VideoEngine(props, rootElement, playerElement)

    expect(engine.providerName.value).toBe('bilibili')
    expect(engine.isControl()).toBe(false)
    expect(engine.embedDescriptor.value?.tag).toBe('iframe')
    expect(engine.getEmbedCode()).toContain('<iframe')
    engine.onUnmounted()
  })

  it('handles empty source and model updates cleanly via ModelInclude', async () => {
    const emit = vi.fn() as unknown as ConstrEmit<VideoEmits>
    const props = reactive<VideoPropsBasic>({ src: '' })
    const rootElement = ref<HTMLDivElement | undefined>()
    const playerElement = ref<HTMLDivElement | undefined>()
    const modelLoop = new ModelInclude<boolean>('loop', emit)
    const modelMuted = new ModelInclude<boolean>('muted', emit)
    const modelPlaying = new ModelInclude<boolean>('playing', emit)
    const modelTime = new ModelInclude<number>('time', emit)
    const modelVolume = new ModelInclude<number>('volume', emit)
    const engine = new VideoEngine(
      props,
      rootElement,
      playerElement,
      () => modelLoop,
      () => modelMuted,
      () => modelPlaying,
      () => modelTime,
      () => modelVolume,
      emit
    )

    expect(engine.hasSource()).toBe(false)
    expect(engine.providerName.value).toBeUndefined()
    expect(engine.isControl()).toBe(false)

    await engine.setVolume(0.4)
    expect(engine.volume.value).toBe(0.4)
    expect(emit).toHaveBeenCalledWith('update:volume', 0.4)
    expect(emit).toHaveBeenCalledWith('update:modelVolume', 0.4)

    await engine.setMuted(true)
    expect(engine.muted.value).toBe(true)
    expect(emit).toHaveBeenCalledWith('update:muted', true)
    expect(emit).toHaveBeenCalledWith('update:modelMuted', true)

    await engine.setLoop(true)
    expect(engine.loop.value).toBe(true)
    expect(emit).toHaveBeenCalledWith('update:loop', true)
    expect(emit).toHaveBeenCalledWith('update:modelLoop', true)

    engine.onUnmounted()
  })

  it('sets error state for unsupported provider URLs', () => {
    ErrorCenter.setIsConsole(false)
    try {
      const props = reactive<VideoPropsBasic>({
        src: 'https://unsupported.example.invalid/video/123'
      })
      const engine = new VideoEngine(
        props,
        ref<HTMLDivElement | undefined>(),
        ref<HTMLDivElement | undefined>()
      )

      expect(engine.status.value).toBe('error')
      expect(engine.errorData.value).toEqual({
        code: 'providerNotFound',
        source: 'https://unsupported.example.invalid/video/123'
      })
      engine.onUnmounted()
    } finally {
      ErrorCenter.setIsConsole(true)
    }
  })

  it('restores prior status after buffering ends', () => {
    const props = reactive<VideoPropsBasic>({
      src: 'https://example.com/movie.mp4'
    })
    const engine = new VideoEngine(
      props,
      ref<HTMLDivElement | undefined>(),
      ref<HTMLDivElement | undefined>()
    )
    const internal = engine as unknown as {
      controller: {
        getPlayer: () => {
          events: { emit: (event: string, payload: unknown) => void }
        }
      }
    }
    const player = internal.controller.getPlayer()

    player.events.emit('play', { currentTime: 5 })
    expect(engine.status.value).toBe('playing')

    player.events.emit('buffering', { active: true })
    expect(engine.status.value).toBe('buffering')

    player.events.emit('buffering', { active: false })
    expect(engine.status.value).toBe('playing')

    engine.onUnmounted()
  })

  it('enables standard native controls for video hostings by default and respects showControls/controlsMode', () => {
    const hostingDefault = new VideoEngine(
      reactive<VideoPropsBasic>({
        src: 'https://vimeo.com/22439234',
        controlsMode: 'custom'
      }),
      ref<HTMLDivElement | undefined>(),
      ref<HTMLDivElement | undefined>()
    )
    expect(hostingDefault.isDirect()).toBe(false)
    expect(hostingDefault.embedDescriptor.value?.url).toContain('controls=1')
    hostingDefault.onUnmounted()

    const hostingHidden = new VideoEngine(
      reactive<VideoPropsBasic>({
        src: 'https://vimeo.com/22439234',
        controlsMode: 'none'
      }),
      ref<HTMLDivElement | undefined>(),
      ref<HTMLDivElement | undefined>()
    )
    expect(hostingHidden.embedDescriptor.value?.url).toContain('controls=0')
    hostingHidden.onUnmounted()

    const hostingSlotted = new VideoEngine(
      reactive<VideoPropsBasic>({
        src: 'https://vimeo.com/22439234',
        controlsMode: 'custom'
      }),
      ref<HTMLDivElement | undefined>(),
      ref<HTMLDivElement | undefined>(),
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      () => true
    )
    expect(hostingSlotted.embedDescriptor.value?.url).toContain('controls=0')
    hostingSlotted.onUnmounted()
  })

  it('clears stale error and playback metrics when switching to a valid source', async () => {
    ErrorCenter.setIsConsole(false)
    try {
      const props = reactive<VideoPropsBasic>({
        src: 'https://unsupported.example.invalid/video/123',
        preview: true
      })
      const engine = new VideoEngine(
        props,
        ref<HTMLDivElement | undefined>(),
        ref<HTMLDivElement | undefined>()
      )
      expect(engine.status.value).toBe('error')
      expect(engine.errorData.value).toBeDefined()

      props.src = 'https://example.com/recovered.mp4'
      await engine.reload()
      expect(engine.status.value).toBe('idle')
      expect(engine.errorData.value).toBeUndefined()
      expect(engine.currentTime.value).toBe(0)
      expect(engine.providerName.value).toBe('direct')
      engine.onUnmounted()
    } finally {
      ErrorCenter.setIsConsole(true)
    }
  })

  it('respects muted and loop when Vue casts omitted boolean modelMuted/modelLoop props to false', () => {
    const engine = new VideoEngine(
      reactive<VideoPropsBasic>({
        src: 'https://example.com/movie.mp4',
        muted: true,
        modelMuted: false,
        loop: true,
        modelLoop: false
      }),
      ref<HTMLDivElement | undefined>(),
      ref<HTMLDivElement | undefined>()
    )

    expect(engine.muted.value).toBe(true)
    expect(engine.loop.value).toBe(true)
    expect(engine.embedDescriptor.value?.attributes.muted).toBe(true)
    expect(engine.embedDescriptor.value?.attributes.loop).toBe(true)
    engine.onUnmounted()
  })
})
