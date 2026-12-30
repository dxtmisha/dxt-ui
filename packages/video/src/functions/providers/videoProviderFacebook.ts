import { createVideoProvider } from '../createVideoProvider'
import { VideoFacebook } from '../../classes/providers/VideoFacebook'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Facebook Video / Дескриптор провайдера Facebook Video */
export const videoProviderFacebook: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'facebook',
  ['global', 'america', 'europe', 'vietnam'],
  100,
  VideoFacebook
)
