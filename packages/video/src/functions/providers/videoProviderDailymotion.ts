import { createVideoProvider } from '../createVideoProvider'
import { VideoDailymotion } from '../../classes/providers/VideoDailymotion'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Dailymotion / Дескриптор провайдера Dailymotion */
export const videoProviderDailymotion: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'dailymotion',
  ['global', 'europe', 'vietnam'],
  100,
  VideoDailymotion
)
