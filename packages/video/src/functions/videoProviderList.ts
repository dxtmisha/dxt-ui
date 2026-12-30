import { VideoProviders } from '../classes/Video/VideoProviders'
import type { VideoProviderMap } from '../types/videoTypes'
import { videoProviderBilibili } from './providers/videoProviderBilibili'
import { videoProviderBunnyStream } from './providers/videoProviderBunnyStream'
import { videoProviderCloudflareStream } from './providers/videoProviderCloudflareStream'
import { videoProviderDailymotion } from './providers/videoProviderDailymotion'
import { videoProviderDirect } from './providers/videoProviderDirect'
import { videoProviderDouyin } from './providers/videoProviderDouyin'
import { videoProviderDzen } from './providers/videoProviderDzen'
import { videoProviderFacebook } from './providers/videoProviderFacebook'
import { videoProviderIqiyi } from './providers/videoProviderIqiyi'
import { videoProviderKinescope } from './providers/videoProviderKinescope'
import { videoProviderLoom } from './providers/videoProviderLoom'
import { videoProviderOk } from './providers/videoProviderOk'
import { videoProviderRutube } from './providers/videoProviderRutube'
import { videoProviderTencent } from './providers/videoProviderTencent'
import { videoProviderTikTok } from './providers/videoProviderTikTok'
import { videoProviderTwitch } from './providers/videoProviderTwitch'
import { videoProviderVimeo } from './providers/videoProviderVimeo'
import { videoProviderVk } from './providers/videoProviderVk'
import { videoProviderWistia } from './providers/videoProviderWistia'
import { videoProviderYouku } from './providers/videoProviderYouku'
import { videoProviderYouTube } from './providers/videoProviderYouTube'

/**
 * Returns a dictionary containing all 21 built-in video provider descriptors.
 *
 * Возвращает словарь со всеми 21 встроенным дескриптором видеопровайдеров.
 * @returns built-in provider map / словарь встроенных провайдеров
 */
export function getVideoProviderList(): VideoProviderMap {
  return {
    'direct': videoProviderDirect,
    'youtube': videoProviderYouTube,
    'vimeo': videoProviderVimeo,
    'dailymotion': videoProviderDailymotion,
    'twitch': videoProviderTwitch,
    'wistia': videoProviderWistia,
    'tiktok': videoProviderTikTok,
    'bunny-stream': videoProviderBunnyStream,
    'cloudflare-stream': videoProviderCloudflareStream,
    'vk': videoProviderVk,
    'rutube': videoProviderRutube,
    'kinescope': videoProviderKinescope,
    'ok': videoProviderOk,
    'dzen': videoProviderDzen,
    'bilibili': videoProviderBilibili,
    'youku': videoProviderYouku,
    'tencent': videoProviderTencent,
    'douyin': videoProviderDouyin,
    'iqiyi': videoProviderIqiyi,
    'facebook': videoProviderFacebook,
    'loom': videoProviderLoom
  }
}

/**
 * Registers all built-in video providers in `VideoProviders`.
 *
 * Регистрирует все встроенные видеопровайдеры в реестре `VideoProviders`.
 * @returns `VideoProviders` registry class / класс реестра `VideoProviders`
 */
export function registerVideoProviders(): typeof VideoProviders {
  return VideoProviders.addList(getVideoProviderList())
}
