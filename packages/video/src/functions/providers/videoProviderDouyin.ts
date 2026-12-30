import { createVideoProvider } from '../createVideoProvider'
import { VideoDouyin } from '../../classes/providers/VideoDouyin'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Douyin / Дескриптор провайдера Douyin */
export const videoProviderDouyin: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'douyin',
  ['china'],
  100,
  VideoDouyin
)
