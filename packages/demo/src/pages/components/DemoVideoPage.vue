<script setup lang="ts">
import { computed, ref } from 'vue'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import { toDemoPicture } from '../../composables/useDemoPictures'

type VideoControlsMode = 'custom' | 'native' | 'none'
type VideoAspectRatio = 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto'
type VideoFit = 'contain' | 'cover'

interface VideoControlInstance {
  play: () => Promise<void>
  pause: () => Promise<void>
  stop: () => Promise<void>
  seek: (seconds: number) => Promise<void>
  setMuted: (muted: boolean) => Promise<void>
  setLoop: (loop: boolean) => Promise<void>
  setPlaybackRate: (rate: number) => Promise<void>
  reload: () => Promise<void>
  getEmbedCode: () => string
}

const DIRECT_SAMPLE_URL = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
const posterImage = toDemoPicture(1)

const mainVideoRef = ref<VideoControlInstance>()
const showUnsupportedUrl = ref<boolean>(false)
const mainPlaying = ref<boolean>(false)
const mainTime = ref<number>(0)
const mainVolume = ref<number>(0.8)
const mainMuted = ref<boolean>(true)
const mainLoop = ref<boolean>(false)
const embedCodeOutput = ref<string>('')
const eventLog = ref<string[]>([])

const pushEvent = (name: string, payload?: unknown) => {
  const line = `${new Date().toLocaleTimeString()} ${name}${payload !== undefined ? ` ${JSON.stringify(payload)}` : ''}`
  eventLog.value = [line, ...eventLog.value.slice(0, 9)]
}

const inspectEmbedCode = () => {
  embedCodeOutput.value = mainVideoRef.value?.getEmbedCode() ?? ''
}

const providersMatrix = [
  { name: 'direct', label: 'Direct MP4 (API)', url: DIRECT_SAMPLE_URL, control: true },
  { name: 'youtube', label: 'YouTube (API)', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', control: true },
  { name: 'vimeo', label: 'Vimeo (API)', url: 'https://vimeo.com/76979871', control: true },
  { name: 'dailymotion', label: 'Dailymotion (Embed/API)', url: 'https://www.dailymotion.com/video/x84sh87', control: false },
  { name: 'twitch', label: 'Twitch (API)', url: 'https://www.twitch.tv/videos/123456789', control: true },
  { name: 'wistia', label: 'Wistia (API)', url: 'https://fast.wistia.com/medias/abc123def4', control: true },
  { name: 'tiktok', label: 'TikTok (Embed)', url: 'https://www.tiktok.com/@user/video/7123456789012345678', control: false },
  { name: 'bunny-stream', label: 'Bunny Stream (API)', url: 'https://iframe.mediadelivery.net/embed/12345/abcdef12-3456-7890-abcd-ef1234567890', control: true },
  { name: 'cloudflare-stream', label: 'Cloudflare Stream (API)', url: 'https://customer-demo.cloudflarestream.com/0123456789abcdef0123456789abcdef/iframe', control: true },
  { name: 'vk', label: 'VK Video (API)', url: 'https://vk.com/video-123456_789012', control: true },
  { name: 'rutube', label: 'Rutube (API)', url: 'https://rutube.ru/video/0123456789abcdef0123456789abcdef/', control: true },
  { name: 'kinescope', label: 'Kinescope (API)', url: 'https://kinescope.io/202345678', control: true },
  { name: 'ok', label: 'OK Video (Embed)', url: 'https://ok.ru/video/123456789012', control: false },
  { name: 'dzen', label: 'Dzen Video (Embed)', url: 'https://dzen.ru/video/watch/0123456789abcdef01234567', control: false },
  { name: 'bilibili', label: 'Bilibili (Embed)', url: 'https://www.bilibili.com/video/BV1GJ411x7h7', control: false },
  { name: 'youku', label: 'Youku (Embed)', url: 'https://v.youku.com/v_show/id_XNTkxNjA5NjA4MA==.html', control: false },
  { name: 'tencent', label: 'Tencent Video (Embed)', url: 'https://v.qq.com/x/page/a0123456789.html', control: false },
  { name: 'douyin', label: 'Douyin (Embed)', url: 'https://www.douyin.com/video/7123456789012345678', control: false },
  { name: 'iqiyi', label: 'iQIYI (Embed)', url: 'https://www.iqiyi.com/v_19rr123456.html', control: false },
  { name: 'facebook', label: 'Facebook Video (Embed)', url: 'https://www.facebook.com/watch/?v=123456789012345', control: false },
  { name: 'loom', label: 'Loom (Embed)', url: 'https://www.loom.com/share/0123456789abcdef0123456789abcdef', control: false }
]

const aspectRatios: VideoAspectRatio[] = ['wide', 'standard', 'square', 'vertical', 'cinema', 'auto']
const fits: VideoFit[] = ['contain', 'cover']
const roundings = ['none', 'sm', 'md', 'lg', 'xl'] as const
const palettes = ['blue', 'red', 'green', 'purple'] as const

const playgroundControlsMode = ref<VideoControlsMode>('custom')
const playgroundAspectRatio = ref<VideoAspectRatio>('wide')
const playgroundFit = ref<VideoFit>('contain')
const playgroundRounded = ref<(typeof roundings)[number]>('lg')
const playgroundBordered = ref<boolean>(true)
const playgroundElevated = ref<boolean>(false)
const playgroundPreview = ref<boolean>(false)
const playgroundDisabled = ref<boolean>(false)
const playgroundReadonly = ref<boolean>(false)
const playgroundLoading = ref<boolean>(false)
const playgroundError = ref<boolean>(false)
const playgroundBadge = ref<boolean>(true)
const playgroundAutoHide = ref<boolean>(false)
const playgroundShowControls = ref<boolean>(true)
const playgroundShowPlay = ref<boolean>(true)
const playgroundShowStop = ref<boolean>(true)
const playgroundShowMute = ref<boolean>(true)
const playgroundShowVolumeSlider = ref<boolean>(true)
const playgroundShowTime = ref<boolean>(true)
const playgroundShowPlaybackRate = ref<boolean>(true)
const playgroundShowLoop = ref<boolean>(true)
const playgroundShowPictureInPicture = ref<boolean>(true)
const playgroundShowFullscreen = ref<boolean>(true)
const playgroundShowTimeline = ref<boolean>(true)
const playgroundPalette = ref<(typeof palettes)[number]>('blue')
const playgroundSrc = ref<string>(DIRECT_SAMPLE_URL)

const playgroundEmbedPreview = computed(() => playgroundSrc.value)
</script>

<template>
  <D1Page label="Video">
    <D1Section description="Full visual and functional showcase of D1Video (21 providers, control modes, intersections, slots, RTL, dark mode)">
      <D1Group label="1. Direct HTML5 video, v-model, expose API, and event log">
        <D1Grid>
          <D1GridItem base="12" md="8">
            <D1Video
              ref="mainVideoRef"
              v-model:model-playing="mainPlaying"
              v-model:model-time="mainTime"
              v-model:model-volume="mainVolume"
              v-model:muted="mainMuted"
              v-model:loop="mainLoop"
              :src="DIRECT_SAMPLE_URL"
              title="MDN sample video"
              show-provider-badge
              show-stop
              show-playback-rate
              show-loop
              show-picture-in-picture
              bordered
              @ready="pushEvent('ready')"
              @play="payload => pushEvent('play', payload)"
              @pause="payload => pushEvent('pause', payload)"
              @stop="payload => pushEvent('stop', payload)"
              @ended="payload => pushEvent('ended', payload)"
              @seeked="payload => pushEvent('seeked', payload)"
              @volumechange="payload => pushEvent('volumechange', payload)"
              @mutechange="payload => pushEvent('mutechange', payload)"
              @ratechange="payload => pushEvent('ratechange', payload)"
              @error="payload => pushEvent('error', payload)"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Block>
              <DemoFlex>
                <D1Button label="Play" size="sm" @click="mainVideoRef?.play()"/>
                <D1Button label="Pause" size="sm" @click="mainVideoRef?.pause()"/>
                <D1Button label="Stop" size="sm" @click="mainVideoRef?.stop()"/>
                <D1Button label="Seek 2s" size="sm" @click="mainVideoRef?.seek(2)"/>
                <D1Button label="Mute toggle" size="sm" @click="mainVideoRef?.setMuted(!mainMuted)"/>
                <D1Button label="Loop toggle" size="sm" @click="mainVideoRef?.setLoop(!mainLoop)"/>
                <D1Button label="Speed 1.5x" size="sm" @click="mainVideoRef?.setPlaybackRate(1.5)"/>
                <D1Button label="Reload" size="sm" @click="mainVideoRef?.reload()"/>
                <D1Button label="getEmbedCode()" size="sm" outline @click="inspectEmbedCode"/>
              </DemoFlex>
              <D1TextDescription>
                playing: {{ mainPlaying }} | time: {{ mainTime.toFixed(1) }}s | vol: {{ mainVolume.toFixed(2) }} | muted: {{ mainMuted }} | loop: {{ mainLoop }}
              </D1TextDescription>
              <D1TextDescription v-if="embedCodeOutput">
                {{ embedCodeOutput }}
              </D1TextDescription>
              <D1TextDescription v-for="(line, index) in eventLog" :key="index">
                {{ line }}
              </D1TextDescription>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. controlsMode options and toolbar flags">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1TextLabel>custom (autoHide=false, all buttons)</D1TextLabel>
            <D1Video
              :src="DIRECT_SAMPLE_URL"
              title="Custom fixed controls"
              controls-mode="custom"
              :auto-hide-controls="false"
              show-stop
              show-playback-rate
              show-loop
              show-picture-in-picture
              show-provider-badge
              bordered
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1TextLabel>custom (minimal toolbar)</D1TextLabel>
            <D1Video
              :src="DIRECT_SAMPLE_URL"
              title="Minimal toolbar"
              controls-mode="custom"
              :show-timeline="false"
              :show-time="false"
              :show-volume="false"
              :show-fullscreen="false"
              bordered
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1TextLabel>native</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" title="Native controls" controls-mode="native" bordered/>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1TextLabel>none</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" title="No controls" controls-mode="none" bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="3. All 21 providers matrix (isControl true vs false)">
        <D1Grid>
          <D1GridItem v-for="item in providersMatrix" :key="item.name" base="12" sm="6" lg="4">
            <D1TextLabel>{{ item.label }}</D1TextLabel>
            <D1Video
              :src="item.url"
              :title="item.label"
              show-provider-badge
              preview
              bordered
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="4. Preview facade (preview × poster × badge × #overlay)">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview show-provider-badge bordered>
              <template #overlay>
                <D1Badge label="HD 1080p" overlap="static"/>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview bordered>
              <template #poster="{ play }">
                <D1Block>
                  <D1TextLabel>Custom #poster slot</D1TextLabel>
                  <D1Button label="Start video" icon="play_arrow" @click="play"/>
                </D1Block>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Video
              src="https://www.bilibili.com/video/BV1GJ411x7h7"
              title="Bilibili live embed"
              show-provider-badge
              bordered
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="5. Aspect ratios (aspectRatio) × object fit (fit)">
        <D1Grid>
          <D1GridItem v-for="ratio in aspectRatios" :key="ratio" base="12" sm="6" md="4">
            <D1TextLabel>aspectRatio={{ ratio }} / fit=contain</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview :aspect-ratio="ratio" fit="contain" bordered/>
          </D1GridItem>
          <D1GridItem v-for="fitMode in fits" :key="fitMode" base="12" sm="6">
            <D1TextLabel>wide × fit={{ fitMode }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview aspect-ratio="wide" :fit="fitMode" bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="6. D1 visual tokens (rounded, bordered, elevated, palette)">
        <D1Grid>
          <D1GridItem v-for="radius in roundings" :key="radius" base="12" sm="6" md="4">
            <D1TextLabel>rounded={{ radius }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :rounded="radius" bordered elevated/>
          </D1GridItem>
          <D1GridItem v-for="color in palettes" :key="color" base="12" sm="6" md="3">
            <D1TextLabel>palette={{ color }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :palette="color" show-provider-badge bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="7. States and intersections">
        <D1Grid>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>disabled</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" disabled bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>readonly + custom controls</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" readonly bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>disabled + preview</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview disabled bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>loading</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" loading bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>D1Skeleton active</D1TextLabel>
            <D1Skeleton :active="true">
              <D1Video :src="DIRECT_SAMPLE_URL" is-skeleton bordered/>
            </D1Skeleton>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>error + retry</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" error error-message="Video is temporarily unavailable" bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>empty</D1TextLabel>
            <D1Video src="" bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1Checkbox v-model="showUnsupportedUrl" label="Show unsupported URL (triggers ErrorCenter)"/>
            <D1Video v-if="showUnsupportedUrl" src="https://unsupported.example.invalid/clip" bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="8. All 7 slots (default, poster, controls, overlay, loading, error, empty)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Video :src="DIRECT_SAMPLE_URL" controls-mode="custom" loading bordered>
              <template #default="{ provider }">
                <D1Badge :label="`default: ${provider}`" overlap="static"/>
              </template>
              <template #overlay>
                <D1Badge label="overlay slot" overlap="static"/>
              </template>
              <template #loading>
                <D1Badge label="loading slot" overlap="static"/>
              </template>
              <template #controls="{ isPlaying, toggle }">
                <D1Button :label="isPlaying ? 'Pause (slot)' : 'Play (slot)'" size="sm" @click="toggle"/>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Video :src="DIRECT_SAMPLE_URL" error bordered>
              <template #error="{ reload }">
                <D1Block>
                  <D1TextLabel>Custom #error slot</D1TextLabel>
                  <D1Button label="Retry" size="sm" @click="reload"/>
                </D1Block>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Video src="" bordered>
              <template #empty>
                <D1TextLabel>Custom #empty slot: select a source</D1TextLabel>
              </template>
            </D1Video>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="9. Dark mode, RTL, text-* localization, and narrow container">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark mode (.d1-dark)</D1TextLabel>
              <D1Video :src="DIRECT_SAMPLE_URL" show-provider-badge show-playback-rate show-loop bordered/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl") + custom text-*</D1TextLabel>
              <D1Video
                :src="DIRECT_SAMPLE_URL"
                show-provider-badge
                text-play="تشغيل"
                text-pause="إيقاف مؤقت"
                text-video-mute="كتم"
                text-video-fullscreen="ملء الشاشة"
                text-video-seek="تقديم"
                text-video-volume="الصوت"
                bordered
              />
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12">
            <D1TextLabel>Narrow container (320px)</D1TextLabel>
            <DemoBox style="width: 320px; max-width: 100%">
              <D1Video :src="DIRECT_SAMPLE_URL" show-stop show-playback-rate show-loop show-picture-in-picture bordered/>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="10. Interactive combination playground">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Block>
              <D1Select
                v-model="playgroundControlsMode"
                label="controlsMode"
                :option="[
                  { label: 'custom', value: 'custom' },
                  { label: 'native', value: 'native' },
                  { label: 'none', value: 'none' }
                ]"
              />
              <D1Select
                v-model="playgroundAspectRatio"
                label="aspectRatio"
                :option="aspectRatios.map(value => ({ label: value, value }))"
              />
              <D1Select
                v-model="playgroundFit"
                label="fit"
                :option="fits.map(value => ({ label: value, value }))"
              />
              <D1Select
                v-model="playgroundRounded"
                label="rounded"
                :option="roundings.map(value => ({ label: value, value }))"
              />
              <D1Select
                v-model="playgroundPalette"
                label="palette"
                :option="palettes.map(value => ({ label: value, value }))"
              />
              <D1Select
                v-model="playgroundSrc"
                label="Source"
                :option="[
                  { label: 'Direct MP4', value: DIRECT_SAMPLE_URL },
                  { label: 'Bilibili (embed)', value: 'https://www.bilibili.com/video/BV1GJ411x7h7' },
                  { label: 'Loom (embed)', value: 'https://www.loom.com/share/0123456789abcdef0123456789abcdef' },
                  { label: 'Empty', value: '' }
                ]"
              />
              <D1Checkbox v-model="playgroundBordered" label="bordered"/>
              <D1Checkbox v-model="playgroundElevated" label="elevated"/>
              <D1Checkbox v-model="playgroundPreview" label="preview"/>
              <D1Checkbox v-model="playgroundDisabled" label="disabled"/>
              <D1Checkbox v-model="playgroundReadonly" label="readonly"/>
              <D1Checkbox v-model="playgroundLoading" label="loading"/>
              <D1Checkbox v-model="playgroundError" label="error"/>
              <D1Checkbox v-model="playgroundBadge" label="showProviderBadge"/>
              <D1Checkbox v-model="playgroundAutoHide" label="autoHideControls"/>
              <D1Checkbox v-model="playgroundShowControls" label="showControls"/>
              <D1Checkbox v-model="playgroundShowPlay" label="showPlay"/>
              <D1Checkbox v-model="playgroundShowStop" label="showStop"/>
              <D1Checkbox v-model="playgroundShowMute" label="showMute"/>
              <D1Checkbox v-model="playgroundShowVolumeSlider" label="showVolumeSlider"/>
              <D1Checkbox v-model="playgroundShowTime" label="showTime"/>
              <D1Checkbox v-model="playgroundShowPlaybackRate" label="showPlaybackRate"/>
              <D1Checkbox v-model="playgroundShowLoop" label="showLoop"/>
              <D1Checkbox v-model="playgroundShowPictureInPicture" label="showPictureInPicture"/>
              <D1Checkbox v-model="playgroundShowFullscreen" label="showFullscreen"/>
              <D1Checkbox v-model="playgroundShowTimeline" label="showTimeline"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="8">
            <D1Video
              :src="playgroundEmbedPreview"
              :poster="posterImage"
              :controls-mode="playgroundControlsMode"
              :aspect-ratio="playgroundAspectRatio"
              :fit="playgroundFit"
              :rounded="playgroundRounded"
              :palette="playgroundPalette"
              :bordered="playgroundBordered"
              :elevated="playgroundElevated"
              :preview="playgroundPreview"
              :disabled="playgroundDisabled"
              :readonly="playgroundReadonly"
              :loading="playgroundLoading"
              :error="playgroundError"
              :show-provider-badge="playgroundBadge"
              :auto-hide-controls="playgroundAutoHide"
              :show-controls="playgroundShowControls"
              :show-play="playgroundShowPlay"
              :show-stop="playgroundShowStop"
              :show-mute="playgroundShowMute"
              :show-volume-slider="playgroundShowVolumeSlider"
              :show-time="playgroundShowTime"
              :show-playback-rate="playgroundShowPlaybackRate"
              :show-loop="playgroundShowLoop"
              :show-picture-in-picture="playgroundShowPictureInPicture"
              :show-fullscreen="playgroundShowFullscreen"
              :show-timeline="playgroundShowTimeline"
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
