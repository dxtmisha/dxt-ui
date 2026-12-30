import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Video from './D1Video.vue'
import { VideoWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { image1 } from '@dxtmisha/wiki/media'
import type { VideoExpose } from '@dxtmisha/constructor/Video'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Video',
  component: D1Video,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: VideoWikiStorybook.getDescription()
      }
    }
  },
  argTypes: VideoWikiStorybook.getWiki(),
  args: VideoWikiStorybook.getValues()
} satisfies Meta<typeof D1Video>

export default meta

type Story = StoryObj<typeof meta>

export const Video: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Video },
    setup: () => ({ args }),
    template: `
      <D1Video v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-video')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'region')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const VideoControlsMode: Story = {
  name: 'Режим элементов управления',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">custom</div>
            <D1Video
              src="https://example.com/demo-video.mp4"
              title="Custom controls demo"
              controls-mode="custom"
              show-provider-badge
              data-testid="custom-mode"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">native</div>
            <D1Video
              src="https://example.com/demo-video.mp4"
              title="Native controls demo"
              controls-mode="native"
              data-testid="native-mode"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">none</div>
            <D1Video
              src="https://example.com/demo-video.mp4"
              title="No controls demo"
              controls-mode="none"
              data-testid="none-mode"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('custom-mode').querySelector('.d1-video__controls')).toBeInTheDocument()
    await expect(canvas.getByTestId('custom-mode').querySelector('.d1-video__badge')).toHaveTextContent('direct')
    await expect(canvas.getByTestId('native-mode').querySelector('.d1-video__controls')).toBeNull()
    await expect(canvas.getByTestId('none-mode').querySelector('.d1-video__controls')).toBeNull()
  }
}
export const VideoPreview: Story = {
  name: 'Режим превью',
  render: () => ({
    components: { D1Video },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Video
            src="https://example.com/preview-video.mp4"
            title="Preview facade video"
            :poster="image1"
            preview
            show-provider-badge
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const poster = canvasElement.querySelector('.d1-video__poster')
    await expect(poster).toBeInTheDocument()
    const playOverlay = canvasElement.querySelector('.d1-video__playOverlay')
    await expect(playOverlay).toBeInTheDocument()
  }
}
export const VideoAspectRatio: Story = {
  name: 'Соотношение сторон',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <D1Video src="https://example.com/wide.mp4" aspect-ratio="wide" data-testid="aspect-wide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <D1Video src="https://example.com/standard.mp4" aspect-ratio="standard" data-testid="aspect-standard"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <D1Video src="https://example.com/square.mp4" aspect-ratio="square" data-testid="aspect-square"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('aspect-wide')).toHaveClass('d1-video--aspectRatio--wide')
    await expect(canvas.getByTestId('aspect-standard')).toHaveClass('d1-video--aspectRatio--standard')
    await expect(canvas.getByTestId('aspect-square')).toHaveClass('d1-video--aspectRatio--square')
  }
}
export const VideoEmbedFallback: Story = {
  name: 'Резервная вставка',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Bilibili (iframe fallback)</div>
            <D1Video
              src="https://www.bilibili.com/video/BV1GJ411x7h7"
              title="Bilibili embed video"
              show-provider-badge
              data-testid="embed-bilibili"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Loom (iframe fallback)</div>
            <D1Video
              src="https://www.loom.com/share/0123456789abcdef0123456789abcdef"
              title="Loom embed video"
              show-provider-badge
              data-testid="embed-loom"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bilibili = canvas.getByTestId('embed-bilibili')
    const loom = canvas.getByTestId('embed-loom')
    await expect(bilibili).toHaveClass('d1-video--embed')
    await expect(bilibili.querySelector('.d1-video__embed iframe')).toBeInTheDocument()
    await expect(bilibili.querySelector('.d1-video__player')).toBeNull()
    await expect(loom.querySelector('.d1-video__embed iframe')).toBeInTheDocument()
    await expect(loom.querySelector('.d1-video__badge')).toHaveTextContent('loom')
  }
}
export const VideoSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Video },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Video src="https://example.com/slotted.mp4" title="Slotted video" controls-mode="custom">
            <template #overlay="{ provider }">
              <span class="wiki-storybook-card">Overlay: {{ provider }}</span>
            </template>
            <template #controls="{ isPlaying, toggle }">
              <button type="button" class="wiki-storybook-button" @click="toggle">
                {{ isPlaying ? 'Pause' : 'Play' }}
              </button>
            </template>
          </D1Video>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-video__overlay')).toHaveTextContent('Overlay: direct')
    await expect(canvasElement.querySelector('.d1-video__controls button')).toBeInTheDocument()
  }
}
export const VideoExposeApi: Story = {
  name: 'Экспортируемый API',
  render: () => ({
    components: { D1Video },
    setup() {
      const videoReference = ref<VideoExpose>()
      const inspectedProvider = ref('')
      const inspectedControl = ref('')
      const readExpose = () => {
        inspectedProvider.value = String(videoReference.value?.provider ?? '')
        inspectedControl.value = String(videoReference.value?.isControl ?? '')
      }
      return { videoReference, inspectedProvider, inspectedControl, readExpose }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Video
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
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Read exposed provider and control flag', async () => {
      await userEvent.click(canvas.getByTestId('read-expose'))
    })
    await expect(canvas.getByTestId('expose-provider')).toHaveTextContent('bilibili')
    await expect(canvas.getByTestId('expose-control')).toHaveTextContent('false')
  }
}
export const VideoTestStates: Story = {
  name: 'Тест: Пустое, ошибка, загрузка, отключенное и readonly состояния',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <D1Video src="" data-testid="state-empty"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <D1Video src="https://example.com/broken.mp4" error error-message="Stream failed" data-testid="state-error"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Video src="https://example.com/loading.mp4" loading data-testid="state-loading"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Video src="https://example.com/disabled.mp4" disabled data-testid="state-disabled"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1Video src="https://example.com/readonly.mp4" readonly data-testid="state-readonly"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('state-empty').querySelector('.d1-video__empty')).toBeInTheDocument()
    await expect(canvas.getByTestId('state-error').querySelector('.d1-video__error')).toHaveTextContent('Stream failed')
    await expect(canvas.getByTestId('state-loading').querySelector('.d1-video__loading')).toBeInTheDocument()
    await expect(canvas.getByTestId('state-disabled')).toHaveClass('d1-video--disabled')
    await expect(canvas.getByTestId('state-disabled')).toHaveAttribute('aria-disabled', 'true')
    await expect(canvas.getByTestId('state-readonly')).toHaveClass('d1-video--readonly')
    await expect(canvas.getByTestId('state-readonly')).toHaveAttribute('aria-readonly', 'true')
  }
}
export const VideoTestControlsOptions: Story = {
  name: 'Тест: Полная и минимальная конфигурация панели',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">All controls</div>
            <D1Video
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
            <D1Video
              src="https://example.com/minimal.mp4"
              :show-timeline="false"
              :show-time="false"
              :show-volume="false"
              :show-fullscreen="false"
              data-testid="controls-minimal"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const allControls = canvas.getByTestId('controls-all')
    const minimalControls = canvas.getByTestId('controls-minimal')
    await expect(allControls.querySelector('.d1-video__timeline')).toBeInTheDocument()
    await expect(allControls.querySelector('.d1-video__volume')).toBeInTheDocument()
    await expect(allControls.querySelector('.d1-video__time')).toBeInTheDocument()
    await expect(minimalControls.querySelector('.d1-video__timeline')).toBeNull()
    await expect(minimalControls.querySelector('.d1-video__volume')).toBeNull()
    await expect(minimalControls.querySelector('.d1-video__time')).toBeNull()
  }
}
export const VideoTestFitAndSkeleton: Story = {
  name: 'Тест: Режимы fit и состояние скелетона',
  render: () => ({
    components: { D1Video, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">fit=contain</div>
            <D1Video src="https://example.com/contain.mp4" fit="contain" data-testid="fit-contain"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">fit=cover</div>
            <D1Video src="https://example.com/cover.mp4" fit="cover" data-testid="fit-cover"/>
          </div>
          <D1Skeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <D1Video src="https://example.com/skeleton.mp4" is-skeleton data-testid="state-skeleton"/>
            </div>
          </D1Skeleton>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('fit-contain')).toHaveClass('d1-video--fit--contain')
    await expect(canvas.getByTestId('fit-cover')).toHaveClass('d1-video--fit--cover')
    await expect(canvas.getByTestId('state-skeleton')).toHaveClass('d1-video--skeleton')
  }
}
export const VideoTestKeyboardAndTimeline: Story = {
  name: 'Тест: ARIA шкалы перемотки и атрибуты клавиатурного фокуса',
  render: () => ({
    components: { D1Video },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Video
            src="https://example.com/keyboard.mp4"
            title="Keyboard video"
            keyboard
            :tabindex="0"
            data-testid="keyboard-video"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('keyboard-video')
    await expect(root).toHaveAttribute('tabindex', '0')
    const timelineInput = root.querySelector('.d1-video__timelineInput')
    await expect(timelineInput).toHaveAttribute('aria-label', 'Seek video')
    const volumeSlider = root.querySelector('.d1-video__volumeSlider [role="slider"]') ?? root.querySelector('.d1-video__volumeSlider')
    await expect(volumeSlider).toHaveAttribute('aria-label', 'Volume')
  }
}
// :story-items [!] System label / Системная метка
