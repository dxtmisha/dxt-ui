import { createVideoProvider } from '../createVideoProvider'
import { VideoBilibili } from '../../classes/providers/VideoBilibili'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Bilibili / Дескриптор провайдера Bilibili */
export const videoProviderBilibili: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'bilibili',
  ['china'],
  100,
  VideoBilibili
)
