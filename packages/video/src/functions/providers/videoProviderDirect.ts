import { createVideoProvider } from '../createVideoProvider'
import { VideoDirect } from '../../classes/providers/VideoDirect'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for direct HTML5 video files / Дескриптор провайдера прямых видеофайлов */
export const videoProviderDirect: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'direct',
  ['global', 'america', 'europe', 'russia', 'china', 'vietnam'],
  10,
  VideoDirect
)
