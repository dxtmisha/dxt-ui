import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Video component properties and stories.
 *
 * Описания свойств и историй компонента Video.
 */
export const wikiDescriptionsVideo: StorybookComponentsDescriptionItem = {
  name: 'Video',
  description: {
    en: 'Unified multi-provider video player with custom controls, preview facade, safe iframe embed fallback, keyboard shortcuts, and full ARIA support',
    ru: 'Единый мультипровайдерный видеоплеер с пользовательскими контролами, фасадом превью, безопасным iframe-выводом, горячими клавишами и полной поддержкой ARIA'
  },
  possibilities: {
    en: [
      'auto-detects direct media and 20 video hosting providers',
      'switches between controllable API player and SSR-safe iframe embed',
      'custom accessible toolbar with timeline, volume, speed, loop, PiP, and fullscreen',
      'preview poster facade with lazy player mounting',
      'complete keyboard shortcuts and slot customization'
    ],
    ru: [
      'автоопределение прямых файлов и 20 видеохостингов',
      'переключение между управляемым плеером и SSR-безопасным iframe',
      'доступная пользовательская панель со шкалой, громкостью, скоростью, повтором, PiP и полным экраном',
      'фасад превью с отложенным монтированием плеера',
      'полные горячие клавиши и настройка через слоты'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'region')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import { image1 } from \'@dxtmisha/wiki/media\'',
    'import type { VideoExpose } from \'@dxtmisha/constructor/Video\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1:1 with MDX descriptions)
    // =========================================================================
    {
      id: 'VideoControlsMode',
      name: {
        en: 'Controls mode',
        ru: 'Режим элементов управления'
      },
      propsName: ['controlsMode', 'showProviderBadge'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">custom</div>
            <DesignComponent
              src="https://example.com/demo-video.mp4"
              title="Custom controls demo"
              controls-mode="custom"
              show-provider-badge
              data-testid="custom-mode"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">native</div>
            <DesignComponent
              src="https://example.com/demo-video.mp4"
              title="Native controls demo"
              controls-mode="native"
              data-testid="native-mode"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">none</div>
            <DesignComponent
              src="https://example.com/demo-video.mp4"
              title="No controls demo"
              controls-mode="none"
              data-testid="none-mode"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('custom-mode').querySelector('.design-component__controls')).toBeInTheDocument()
await expect(canvas.getByTestId('custom-mode').querySelector('.design-component__badge')).toHaveTextContent('direct')
await expect(canvas.getByTestId('native-mode').querySelector('.design-component__controls')).toBeNull()
await expect(canvas.getByTestId('none-mode').querySelector('.design-component__controls')).toBeNull()
      `
    },
    {
      id: 'VideoPreview',
      name: {
        en: 'Preview facade',
        ru: 'Режим превью'
      },
      propsName: ['preview', 'poster'],
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent
            src="https://example.com/preview-video.mp4"
            title="Preview facade video"
            :poster="image1"
            preview
            show-provider-badge
          />
        </div>
      `,
      play: `
const poster = canvasElement.querySelector('.design-component__poster')
await expect(poster).toBeInTheDocument()
const playOverlay = canvasElement.querySelector('.design-component__playOverlay')
await expect(playOverlay).toBeInTheDocument()
      `
    },
    {
      id: 'VideoAspectRatio',
      name: {
        en: 'Aspect ratio',
        ru: 'Соотношение сторон'
      },
      propsName: ['aspectRatio'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <DesignComponent src="https://example.com/wide.mp4" aspect-ratio="wide" data-testid="aspect-wide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <DesignComponent src="https://example.com/standard.mp4" aspect-ratio="standard" data-testid="aspect-standard"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <DesignComponent src="https://example.com/square.mp4" aspect-ratio="square" data-testid="aspect-square"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('aspect-wide')).toHaveClass('design-component--aspectRatio--wide')
await expect(canvas.getByTestId('aspect-standard')).toHaveClass('design-component--aspectRatio--standard')
await expect(canvas.getByTestId('aspect-square')).toHaveClass('design-component--aspectRatio--square')
      `
    },
    {
      id: 'VideoEmbedFallback',
      name: {
        en: 'Embed fallback',
        ru: 'Резервная вставка'
      },
      propsName: ['src', 'title', 'showProviderBadge'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Bilibili (iframe fallback)</div>
            <DesignComponent
              src="https://www.bilibili.com/video/BV1GJ411x7h7"
              title="Bilibili embed video"
              show-provider-badge
              data-testid="embed-bilibili"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Loom (iframe fallback)</div>
            <DesignComponent
              src="https://www.loom.com/share/0123456789abcdef0123456789abcdef"
              title="Loom embed video"
              show-provider-badge
              data-testid="embed-loom"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const bilibili = canvas.getByTestId('embed-bilibili')
const loom = canvas.getByTestId('embed-loom')
await expect(bilibili).toHaveClass('design-component--embed')
await expect(bilibili.querySelector('.design-component__embed iframe')).toBeInTheDocument()
await expect(bilibili.querySelector('.design-component__player')).toBeNull()
await expect(loom.querySelector('.design-component__embed iframe')).toBeInTheDocument()
await expect(loom.querySelector('.design-component__badge')).toHaveTextContent('loom')
      `
    },
    {
      id: 'VideoSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent src="https://example.com/slotted.mp4" title="Slotted video" controls-mode="custom">
            <template #overlay="{ provider }">
              <span class="wiki-storybook-card">Overlay: {{ provider }}</span>
            </template>
            <template #controls="{ isPlaying, toggle }">
              <button type="button" class="wiki-storybook-button" @click="toggle">
                {{ isPlaying ? 'Pause' : 'Play' }}
              </button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__overlay')).toHaveTextContent('Overlay: direct')
await expect(canvasElement.querySelector('.design-component__controls button')).toBeInTheDocument()
      `
    },
    {
      id: 'VideoExposeApi',
      name: {
        en: 'Exposed API',
        ru: 'Экспортируемый API'
      },
      setup: `
      const videoReference = ref<VideoExpose>()
      const inspectedProvider = ref('')
      const inspectedControl = ref('')
      const readExpose = () => {
        inspectedProvider.value = String(videoReference.value?.provider ?? '')
        inspectedControl.value = String(videoReference.value?.isControl ?? '')
      }
      return { videoReference, inspectedProvider, inspectedControl, readExpose }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignComponent
              ref="videoReference"
              src="https://www.bilibili.com/video/BV1GJ411x7h7"
              title="Exposed API video"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-expose" @click="readExpose">
              Read expose
            </button>
            <span class="wiki-storybook-card" data-testid="expose-provider">{{ inspectedProvider }}</span>
            <span class="wiki-storybook-card" data-testid="expose-control">{{ inspectedControl }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await step('Read exposed provider and control flag', async () => {
  await userEvent.click(canvas.getByTestId('read-expose'))
})
await expect(canvas.getByTestId('expose-provider')).toHaveTextContent('bilibili')
await expect(canvas.getByTestId('expose-control')).toHaveTextContent('false')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'VideoTestStates',
      name: {
        en: 'Test: Empty, error, loading, disabled and readonly states',
        ru: 'Тест: Пустое, ошибка, загрузка, отключенное и readonly состояния'
      },
      propsName: ['error', 'errorMessage', 'loading', 'disabled', 'readonly'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <DesignComponent src="" data-testid="state-empty"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <DesignComponent src="https://example.com/broken.mp4" error error-message="Stream failed" data-testid="state-error"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <DesignComponent src="https://example.com/loading.mp4" loading data-testid="state-loading"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <DesignComponent src="https://example.com/disabled.mp4" disabled data-testid="state-disabled"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">readonly</div>
            <DesignComponent src="https://example.com/readonly.mp4" readonly data-testid="state-readonly"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('state-empty').querySelector('.design-component__empty')).toBeInTheDocument()
await expect(canvas.getByTestId('state-error').querySelector('.design-component__error')).toHaveTextContent('Stream failed')
await expect(canvas.getByTestId('state-loading').querySelector('.design-component__loading')).toBeInTheDocument()
await expect(canvas.getByTestId('state-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('state-disabled')).toHaveAttribute('aria-disabled', 'true')
await expect(canvas.getByTestId('state-readonly')).toHaveClass('design-component--readonly')
await expect(canvas.getByTestId('state-readonly')).toHaveAttribute('aria-readonly', 'true')
      `
    },
    {
      id: 'VideoTestControlsOptions',
      name: {
        en: 'Test: Full and minimal custom toolbar flags',
        ru: 'Тест: Полная и минимальная конфигурация панели'
      },
      propsName: ['showStop', 'showPlaybackRate', 'showLoop', 'showPictureInPicture', 'showTimeline', 'showTime', 'showVolume', 'showFullscreen'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">All controls</div>
            <DesignComponent
              src="https://example.com/all-controls.mp4"
              show-stop
              show-playback-rate
              show-loop
              show-picture-in-picture
              show-timeline
              show-time
              show-volume
              show-fullscreen
              data-testid="controls-all"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Minimal controls</div>
            <DesignComponent
              src="https://example.com/minimal.mp4"
              :show-timeline="false"
              :show-time="false"
              :show-volume="false"
              :show-fullscreen="false"
              data-testid="controls-minimal"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const allControls = canvas.getByTestId('controls-all')
const minimalControls = canvas.getByTestId('controls-minimal')
await expect(allControls.querySelector('.design-component__timeline')).toBeInTheDocument()
await expect(allControls.querySelector('.design-component__volume')).toBeInTheDocument()
await expect(allControls.querySelector('.design-component__time')).toBeInTheDocument()
await expect(minimalControls.querySelector('.design-component__timeline')).toBeNull()
await expect(minimalControls.querySelector('.design-component__volume')).toBeNull()
await expect(minimalControls.querySelector('.design-component__time')).toBeNull()
      `
    },
    {
      id: 'VideoTestFitAndSkeleton',
      name: {
        en: 'Test: Fit modes and skeleton state',
        ru: 'Тест: Режимы fit и состояние скелетона'
      },
      components: ['Skeleton'],
      propsName: ['fit', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">fit=contain</div>
            <DesignComponent src="https://example.com/contain.mp4" fit="contain" data-testid="fit-contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">fit=cover</div>
            <DesignComponent src="https://example.com/cover.mp4" fit="cover" data-testid="fit-cover"/>
          </div>
          <DesignSkeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <DesignComponent src="https://example.com/skeleton.mp4" is-skeleton data-testid="state-skeleton"/>
            </div>
          </DesignSkeleton>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('fit-contain')).toHaveClass('design-component--fit--contain')
await expect(canvas.getByTestId('fit-cover')).toHaveClass('design-component--fit--cover')
await expect(canvas.getByTestId('state-skeleton')).toHaveClass('design-component--skeleton')
      `
    },
    {
      id: 'VideoTestKeyboardAndTimeline',
      name: {
        en: 'Test: Timeline ARIA and keyboard focus attributes',
        ru: 'Тест: ARIA шкалы перемотки и атрибуты клавиатурного фокуса'
      },
      propsName: ['keyboard', 'tabindex'],
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent
            src="https://example.com/keyboard.mp4"
            title="Keyboard video"
            keyboard
            :tabindex="0"
            data-testid="keyboard-video"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('keyboard-video')
await expect(root).toHaveAttribute('tabindex', '0')
const timelineInput = root.querySelector('.design-component__timelineInput')
await expect(timelineInput).toHaveAttribute('aria-label', 'Seek video')
const volumeSlider = root.querySelector('.design-component__volumeSlider [role="slider"]') ?? root.querySelector('.design-component__volumeSlider')
await expect(volumeSlider).toHaveAttribute('aria-label', 'Volume')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Video'} type={'video'}/>

<StorybookDescriptions componentName={'Video'} type={'controlsMode'}/>
<Canvas of={Component.VideoControlsMode}/>

<StorybookDescriptions componentName={'Video'} type={'preview'}/>
<Canvas of={Component.VideoPreview}/>

<StorybookDescriptions componentName={'Video'} type={'aspectRatio'}/>
<Canvas of={Component.VideoAspectRatio}/>

<StorybookDescriptions componentName={'Video'} type={'embedFallback'}/>
<Canvas of={Component.VideoEmbedFallback}/>
    `,
    events: `
<StorybookDescriptions componentName={'Video'} type={'event.ready'}/>
<StorybookDescriptions componentName={'Video'} type={'event.play'}/>
<StorybookDescriptions componentName={'Video'} type={'event.pause'}/>
<StorybookDescriptions componentName={'Video'} type={'event.ended'}/>
<StorybookDescriptions componentName={'Video'} type={'event.timeupdate'}/>
<StorybookDescriptions componentName={'Video'} type={'event.error'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Video'} type={'slots'}/>
<Canvas of={Component.VideoSlots}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Video'} type={'expose'}/>
<Canvas of={Component.VideoExposeApi}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent src="https://example.com/demo.mp4" title="Video player" controls-mode="custom"/>
</div>
    `,
    description: 'Unified multi-provider video player with custom/native controls, preview facade, SSR-safe iframe embed fallback, keyboard shortcuts, slots, and exposed API.'
  }
}
