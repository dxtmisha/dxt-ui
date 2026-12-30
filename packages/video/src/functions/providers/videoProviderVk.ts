import { createVideoProvider } from '../createVideoProvider'
import { VideoVk } from '../../classes/providers/VideoVk'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for VK Video / Дескриптор провайдера VK Видео */
export const videoProviderVk: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'vk',
  ['russia'],
  100,
  VideoVk
)
