import { createVideoProvider } from '../createVideoProvider'
import { VideoOk } from '../../classes/providers/VideoOk'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for OK.ru / Дескриптор провайдера OK.ru */
export const videoProviderOk: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'ok',
  ['russia'],
  100,
  VideoOk
)
