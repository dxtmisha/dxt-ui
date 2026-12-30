import { createVideoProvider } from '../createVideoProvider'
import { VideoDzen } from '../../classes/providers/VideoDzen'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Dzen Video / Дескриптор провайдера Дзен Видео */
export const videoProviderDzen: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'dzen',
  ['russia'],
  100,
  VideoDzen
)
