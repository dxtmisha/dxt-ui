import { createVideoProvider } from '../createVideoProvider'
import { VideoVimeo } from '../../classes/providers/VideoVimeo'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Vimeo / Дескриптор провайдера Vimeo */
export const videoProviderVimeo: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'vimeo',
  ['global', 'america', 'europe', 'vietnam'],
  100,
  VideoVimeo
)
