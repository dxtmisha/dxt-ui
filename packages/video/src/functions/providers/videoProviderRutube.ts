import { createVideoProvider } from '../createVideoProvider'
import { VideoRutube } from '../../classes/providers/VideoRutube'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Rutube / Дескриптор провайдера Rutube */
export const videoProviderRutube: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'rutube',
  ['russia'],
  100,
  VideoRutube
)
