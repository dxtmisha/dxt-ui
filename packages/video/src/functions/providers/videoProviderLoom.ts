import { createVideoProvider } from '../createVideoProvider'
import { VideoLoom } from '../../classes/providers/VideoLoom'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Loom / Дескриптор провайдера Loom */
export const videoProviderLoom: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'loom',
  ['global', 'america', 'europe'],
  100,
  VideoLoom
)
