import { createVideoProvider } from '../createVideoProvider'
import { VideoYouTube } from '../../classes/providers/VideoYouTube'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for YouTube / Дескриптор провайдера YouTube */
export const videoProviderYouTube: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'youtube',
  ['global', 'america', 'europe', 'vietnam'],
  100,
  VideoYouTube
)
