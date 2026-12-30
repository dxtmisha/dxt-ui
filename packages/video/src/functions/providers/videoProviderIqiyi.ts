import { createVideoProvider } from '../createVideoProvider'
import { VideoIqiyi } from '../../classes/providers/VideoIqiyi'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for iQIYI / Дескриптор провайдера iQIYI */
export const videoProviderIqiyi: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'iqiyi',
  ['china', 'vietnam'],
  100,
  VideoIqiyi
)
