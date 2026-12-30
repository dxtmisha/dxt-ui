// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { VideoInclude } from '../VideoInclude'
import type { VideoPropsInclude } from '../basicTypes'

describe('VideoInclude', () => {
  it('checks static is() truthiness and emptiness', () => {
    expect(VideoInclude.is(undefined)).toBe(false)
    expect(VideoInclude.is({})).toBe(false)
    expect(VideoInclude.is({ video: '' })).toBe(false)
    expect(VideoInclude.is({ video: 'https://example.com/demo.mp4' })).toBe(true)
  })

  it('tracks reactive video prop updates and forwards video URL to src in binds', () => {
    const props = reactive<VideoPropsInclude>({
      video: '',
      videoAttrs: { muted: true }
    })
    const naming = new DesignName('test.card')
    const include = new VideoInclude(props, naming)

    expect(include.is).toBe(false)
    props.video = 'https://example.com/clip.mp4'
    expect(include.is).toBe(true)
    expect(include.binds.value.src).toBe('https://example.com/clip.mp4')
    expect(include.binds.value.muted).toBe(true)
  })
})
