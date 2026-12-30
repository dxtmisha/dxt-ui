import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import type { VideoAbstract } from '../classes/Video/VideoAbstract'
import type {
  VideoOptions,
  VideoProviderConstructor,
  VideoProviderName,
  VideoProviderRegistration,
  VideoRegion
} from '../types/videoTypes'

/**
 * Creates a standardized `VideoProviderRegistration` descriptor from a concrete provider class.
 *
 * Создаёт стандартизированный дескриптор `VideoProviderRegistration` из конкретного класса видеопровайдера.
 * @param name canonical provider identifier / канонический идентификатор провайдера
 * @param regions regions where the provider is popular / регионы популярности провайдера
 * @param priority detection priority (higher wins) / приоритет автоопределения (выше — раньше)
 * @param ProviderClass concrete provider class / конкретный класс провайдера
 * @returns provider registration descriptor / дескриптор регистрации провайдера
 */
export function createVideoProvider(
  name: VideoProviderName,
  regions: readonly VideoRegion[],
  priority: number,
  ProviderClass: VideoProviderConstructor
): VideoProviderRegistration {
  return {
    name,
    regions,
    priority,
    canHandle: (source: string): boolean => ProviderClass.canHandleUrl(source),
    parse: (source: string) => ProviderClass.parseUrl(source),
    create: (
      source: string,
      element?: HTMLElement,
      options?: VideoOptions,
      errorCenter?: ErrorCenterInstance
    ): VideoAbstract => new ProviderClass(source, element, options, errorCenter)
  }
}
