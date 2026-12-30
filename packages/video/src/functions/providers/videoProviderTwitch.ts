import { createVideoProvider } from '../createVideoProvider'
import { VideoTwitch } from '../../classes/providers/VideoTwitch'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Twitch / Дескриптор провайдера Twitch */
export const videoProviderTwitch: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'twitch',
  ['global', 'america', 'europe'],
  100,
  VideoTwitch
)
