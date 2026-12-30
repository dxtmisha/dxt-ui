import { createVideoProvider } from '../createVideoProvider'
import { VideoKinescope } from '../../classes/providers/VideoKinescope'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Kinescope / Дескриптор провайдера Kinescope */
export const videoProviderKinescope: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'kinescope',
  ['russia', 'europe'],
  100,
  VideoKinescope
)
