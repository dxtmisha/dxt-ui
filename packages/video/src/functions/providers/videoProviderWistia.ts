import { createVideoProvider } from '../createVideoProvider'
import { VideoWistia } from '../../classes/providers/VideoWistia'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Wistia / Дескриптор провайдера Wistia */
export const videoProviderWistia: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'wistia',
  ['global', 'america', 'europe'],
  100,
  VideoWistia
)
