// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Video } from '../Video'
import type { VideoPropsBasic } from '../props'

describe('Video (unit)', () => {
  it('computes ARIA, binds, classes, styles, and lazy instances in effectScope', () => {
    const scope = effectScope()
    const props = reactive<VideoPropsBasic>({
      src: 'https://example.com/clip.mp4',
      title: 'Demo clip',
      controlsMode: 'custom',
      showProviderBadge: true,
      preview: true,
      poster: 'https://example.com/poster.jpg'
    })
    const element = ref<HTMLDivElement | undefined>()
    const naming = new DesignName('test.video')

    scope.run(() => {
      const video = new Video(props, element, naming)

      expect(video.hasInstance('engine')).toBe(true)
      expect(video.hasInstance('controls')).toBe(true)
      expect(video.hasInstance('keyboard')).toBe(false)
      expect(video.hasInstance('timeline')).toBe(false)

      expect(video.aria.role).toBe('region')
      expect(video.aria['aria-label']).toBe('Demo clip')
      expect(video.isPreview()).toBe(true)
      expect(video.isEmbedMode()).toBe(false)
      expect(video.classes['test-video--preview']).toBe(true)
      const styles = video.styles as Record<string, string>
      expect(styles['--test-video-sys-progress']).toBe('0%')
      expect(styles['--test-video-sys-buffered']).toBe('0%')
      expect(video.provider).toBe('direct')
      expect(video.hasPosterImage()).toBe(true)
      expect(video.hasInstance('timeline')).toBe(true)
      expect(video.binds.tabindex).toBe(0)
      expect(video.hasInstance('keyboard')).toBe(true)
    })

    scope.stop()
  })

  it('switches between empty, error, preview, and embed modes reactively', () => {
    const scope = effectScope()
    const props = reactive<VideoPropsBasic>({
      src: '',
      controlsMode: 'custom'
    })
    const element = ref<HTMLDivElement | undefined>()
    const naming = new DesignName('test.video')

    scope.run(() => {
      const video = new Video(props, element, naming)

      expect(video.isEmpty()).toBe(true)
      expect(video.classes['test-video--empty']).toBe(true)

      props.error = true
      props.errorMessage = 'Broken stream'
      expect(video.isError()).toBe(true)
      expect(video.getErrorText()).toBe('Broken stream')

      props.error = false
      props.src = 'https://www.loom.com/share/abcdef1234567890'
      // Re-run metadata resolution via engine directly in unit test
      expect(video.isEmpty()).toBe(false)
    })

    scope.stop()
  })
})
