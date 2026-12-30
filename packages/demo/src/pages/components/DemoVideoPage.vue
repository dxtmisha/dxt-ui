<script setup lang="ts">
import { computed, ref } from 'vue'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'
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
  { name: 'direct', label: 'Direct MP4 (API · auto cover)', url: DIRECT_SAMPLE_URL, control: true },
  { name: 'youtube', label: 'YouTube (API · auto cover)', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', control: true },
  { name: 'vimeo', label: 'Vimeo (API · auto cover)', url: 'https://vimeo.com/22439234', control: true },
  { name: 'dailymotion', label: 'Dailymotion (API · auto cover)', url: 'https://geo.dailymotion.com/player/x8lr5.html?video=x84sh87', control: true },
  { name: 'twitch', label: 'Twitch (API · 24/7 live)', url: 'https://www.twitch.tv/bobross', control: true, poster: toDemoPicture(1) },
  { name: 'wistia', label: 'Wistia (API · auto cover)', url: 'https://fast.wistia.com/medias/e4a27b971d', control: true },
  { name: 'tiktok', label: 'TikTok (API)', url: 'https://www.tiktok.com/@scout2015/video/6718335390845095173', control: true, poster: toDemoPicture(2) },
  { name: 'bunny-stream', label: 'Bunny Stream (API)', url: 'https://player.mediadelivery.net/embed/422431/7f24d2e1-ef59-4614-af69-94746c9fc663', control: true, poster: toDemoPicture(3) },
  { name: 'cloudflare-stream', label: 'Cloudflare Stream (API · auto cover)', url: 'https://customer-f33zs165nr7gyfy4.cloudflarestream.com/6b9e68b07dfee8cc2d116e4c51d6a957/iframe', control: true },
  { name: 'vk', label: 'VK Video (API)', url: 'https://vkvideo.ru/video_ext.php?oid=-227034863&id=456239527&hash=99fae216cf20dcdc', control: true, poster: toDemoPicture(4) },
  { name: 'rutube', label: 'Rutube (API · auto cover)', url: 'https://rutube.ru/video/9e4cd81a6b2566e9d949881dbb53905e/', control: true },
  { name: 'kinescope', label: 'Kinescope (API · auto cover)', url: 'https://kinescope.io/c3f1e8ec-ffb9-4ef3-a2b7-6d9ce4d3e8af', control: true },
  { name: 'ok', label: 'OK Video (Embed)', url: 'https://ok.ru/videoembed/6242645248669', control: false, poster: toDemoPicture(5) },
  { name: 'dzen', label: 'Dzen Video (Embed)', url: 'https://dzen.ru/embed/vkwv7h1XubhU', control: false, poster: toDemoPicture(6) },
  { name: 'bilibili', label: 'Bilibili (Embed)', url: 'https://www.bilibili.com/video/BV1xx411c7mD', control: false, poster: toDemoPicture(1) },
  { name: 'youku', label: 'Youku (Embed)', url: 'https://v.youku.com/v_show/id_XMzkxNDU4MDE1Mg==.html', control: false, poster: toDemoPicture(2) },
  { name: 'tencent', label: 'Tencent Video (Embed)', url: 'https://v.qq.com/x/page/a00269ix3l8.html', control: false, poster: toDemoPicture(3) },
  { name: 'douyin', label: 'Douyin (Embed)', url: 'https://www.douyin.com/video/7153549929326120227', control: false, poster: toDemoPicture(4) },
  { name: 'iqiyi', label: 'iQIYI (Embed · partner API)', url: 'https://open.iqiyi.com/developer/player_js/coopPlayerIndex.html?vid=680bc897b8e76852d6fc756597a34ae1&tvId=9841696809&accessToken=2.f22860a2479ad60d8da7697274de9346', control: false, poster: toDemoPicture(5) },
  { name: 'facebook', label: 'Facebook Video (Embed)', url: 'https://www.facebook.com/facebook/videos/10153231379946729/', control: false, poster: toDemoPicture(6) },
  { name: 'loom', label: 'Loom (Embed · auto cover)', url: 'https://www.loom.com/share/221f217704be4b668928c1a4cacb2f0e', control: false }
]

const aspectRatios: VideoAspectRatio[] = ['wide', 'standard', 'square', 'vertical', 'cinema', 'auto']
const fits: VideoFit[] = ['contain', 'cover']
const roundings = ['none', 'sm', 'md', 'lg', 'xl'] as const
const palettes = ['blue', 'red', 'green', 'purple'] as const

const playgroundControlsMode = ref<VideoControlsMode>('custom')
const playgroundAspectRatio = ref<VideoAspectRatio>('wide')
const playgroundFit = ref<VideoFit>('contain')
const playgroundRounded = ref<(typeof roundings)[number]>('lg')
const playgroundBordered = ref<boolean>(false)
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
              <DemoValue
                label="State"
                :value="`playing: ${mainPlaying} | time: ${mainTime.toFixed(1)}s | vol: ${mainVolume.toFixed(2)} | muted: ${mainMuted} | loop: ${mainLoop}`"
              />
              <DemoValue
                v-if="embedCodeOutput"
                label="Embed"
                :value="embedCodeOutput"
              />
              <DemoValue
                v-if="eventLog.length"
                label="Events"
                :value="eventLog.join(' · ')"
              />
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
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1TextLabel>native</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" title="Native controls" controls-mode="native"/>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1TextLabel>none</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" title="No controls" controls-mode="none"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="3. All 21 providers matrix (isControl true vs false)">
        <D1Grid>
          <D1GridItem v-for="item in providersMatrix" :key="item.name" base="12" sm="6" lg="4">
            <D1TextLabel>{{ item.label }}</D1TextLabel>
            <D1Video
              :src="item.url"
              :poster="item.poster"
              :title="item.label"
              show-provider-badge
              preview
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="4. Preview facade (preview × poster × badge × #overlay)">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview show-provider-badge>
              <template #overlay>
                <D1Badge label="HD 1080p" overlap="static"/>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview>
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
              src="https://www.loom.com/share/221f217704be4b668928c1a4cacb2f0e"
              title="Loom live embed"
              show-provider-badge
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="5. Aspect ratios (aspectRatio) × object fit (fit)">
        <D1Grid>
          <D1GridItem v-for="ratio in aspectRatios" :key="ratio" base="12" sm="6" md="4">
            <D1TextLabel>aspectRatio={{ ratio }} / fit=contain</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview :aspect-ratio="ratio" fit="contain"/>
          </D1GridItem>
          <D1GridItem v-for="fitMode in fits" :key="fitMode" base="12" sm="6">
            <D1TextLabel>wide × fit={{ fitMode }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview aspect-ratio="wide" :fit="fitMode"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="6. D1 visual tokens (rounded, bordered, elevated, palette)">
        <D1Grid>
          <D1GridItem v-for="radius in roundings" :key="radius" base="12" sm="6" md="4">
            <D1TextLabel>rounded={{ radius }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :rounded="radius" elevated/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>bordered</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" bordered/>
          </D1GridItem>
          <D1GridItem v-for="color in palettes" :key="color" base="12" sm="6" md="3">
            <D1TextLabel>palette={{ color }}</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :palette="color" show-provider-badge/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="7. States and intersections">
        <D1Grid>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>disabled</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" disabled/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>readonly + custom controls</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" readonly/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>disabled + preview</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" :poster="posterImage" preview disabled/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>loading</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" loading/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>D1Skeleton active</D1TextLabel>
            <D1Skeleton :active="true">
              <D1Video :src="DIRECT_SAMPLE_URL" is-skeleton/>
            </D1Skeleton>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>error + retry</D1TextLabel>
            <D1Video :src="DIRECT_SAMPLE_URL" error error-message="Video is temporarily unavailable"/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>empty</D1TextLabel>
            <D1Video src=""/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1Checkbox v-model="showUnsupportedUrl" label="Show unsupported URL (triggers ErrorCenter)"/>
            <D1Video v-if="showUnsupportedUrl" src="https://unsupported.example.invalid/clip"/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="8. All 7 slots (default, poster, controls, overlay, loading, error, empty)">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Video :src="DIRECT_SAMPLE_URL" controls-mode="custom" loading>
              <template #default="{ provider }">
                <D1Badge :label="`default: ${provider}`" overlap="static" primary/>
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
            <D1Video :src="DIRECT_SAMPLE_URL" error>
              <template #error="{ reload }">
                <D1Block>
                  <D1TextLabel>Custom #error slot</D1TextLabel>
                  <D1Button label="Retry" size="sm" @click="reload"/>
                </D1Block>
              </template>
            </D1Video>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Video src="">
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
              <D1Video :src="DIRECT_SAMPLE_URL" show-provider-badge show-playback-rate show-loop/>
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
              />
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12">
            <D1TextLabel>Narrow container (320px)</D1TextLabel>
            <DemoBox style="width: 320px; max-width: 100%">
              <D1Video :src="DIRECT_SAMPLE_URL" show-stop show-playback-rate show-loop show-picture-in-picture/>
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
                  { label: 'YouTube (API)', value: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' },
                  { label: 'Loom (embed)', value: 'https://www.loom.com/share/221f217704be4b668928c1a4cacb2f0e' },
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
