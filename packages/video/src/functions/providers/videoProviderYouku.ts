import { createVideoProvider } from '../createVideoProvider'
import { VideoYouku } from '../../classes/providers/VideoYouku'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Youku / Дескриптор провайдера Youku */
export const videoProviderYouku: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'youku',
  ['china'],
  100,
  VideoYouku
)
