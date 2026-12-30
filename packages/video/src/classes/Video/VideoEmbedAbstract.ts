import type { VideoCapabilities } from '../../types/videoTypes'
import { VIDEO_EMBED_ONLY_CAPABILITIES, VideoAbstract } from './VideoAbstract'
import { VideoEmbed } from './VideoEmbed'

/**
 * Abstract base class for video hosting platforms that do not provide a public JS control API.
 * `isControl()` always returns `false`; consumers can either use `getEmbedCode()` for manual rendering
 * or call `mount(element)` to insert a standard safe `<iframe>`.
 *
 * Абстрактный базовый класс для видеохостингов без публичного JS API управления.
 * `isControl()` всегда возвращает `false`: для вывода используйте `getEmbedCode()` или `mount(element)`.
 */
export abstract class VideoEmbedAbstract extends VideoAbstract {
  /** Mounted standard iframe element / Смонтированный стандартный элемент iframe */
  protected iframeElement?: HTMLIFrameElement

  /**
   * Returns embed-only capabilities (`control: false`).
   *
   * Возвращает возможности только для вставки (`control: false`).
   * @returns embed-only capabilities / возможности без управления
   */
  getCapabilities(): VideoCapabilities {
    return VIDEO_EMBED_ONLY_CAPABILITIES
  }

  /**
   * Removes the mounted `<iframe>` element from the DOM.
   *
   * Удаляет смонтированный `<iframe>` из DOM.
   */
  protected destroyPlayer(): void {
    this.iframeElement?.remove()
    this.iframeElement = undefined
  }

  /**
   * Mounts a safe standard `<iframe>` inside the container element.
   *
   * Монтирует безопасный стандартный `<iframe>` в контейнер.
   * @param element container DOM element / контейнер DOM
   */
  protected mountPlayer(element: HTMLElement): void {
    const iframeElement = VideoEmbed.createIframeElement(this.getEmbedAttributes())

    if (!iframeElement) {
      return
    }

    this.iframeElement = iframeElement
    element.replaceChildren(iframeElement)
    this.markReady()
  }
}
