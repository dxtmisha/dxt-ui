import { createVideoProvider } from '../createVideoProvider'
import { VideoCloudflareStream } from '../../classes/providers/VideoCloudflareStream'
import type { VideoProviderRegistration } from '../../types/videoTypes'

/** Provider descriptor for Cloudflare Stream / Дескриптор провайдера Cloudflare Stream */
export const videoProviderCloudflareStream: VideoProviderRegistration = /* #__PURE__ */ createVideoProvider(
  'cloudflare-stream',
  ['global', 'america', 'europe', 'vietnam'],
  100,
  VideoCloudflareStream
)
