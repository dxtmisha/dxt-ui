import { createVideoProvider } from '../createVideoProvider'
import { VideoTencent } from '../../classes/providers/VideoTencent'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Tencent Video / Дескриптор провайдера Tencent Video */
export const videoProviderTencent: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'tencent',
  ['china'],
  100,
  VideoTencent
)
