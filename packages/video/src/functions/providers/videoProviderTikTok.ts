import { createVideoProvider } from '../createVideoProvider'
import { VideoTikTok } from '../../classes/providers/VideoTikTok'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for TikTok / Дескриптор провайдера TikTok */
export const videoProviderTikTok: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'tiktok',
  ['global', 'america', 'europe', 'vietnam'],
  100,
  VideoTikTok
)
