import { createVideoProvider } from '../createVideoProvider'
import { VideoBunnyStream } from '../../classes/providers/VideoBunnyStream'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Bunny Stream / Дескриптор провайдера Bunny Stream */
export const videoProviderBunnyStream: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'bunny-stream',
  ['global', 'europe', 'vietnam'],
  100,
  VideoBunnyStream
)
