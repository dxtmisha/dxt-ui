import { type ConstrBind, isFilled } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { VideoPropsInclude } from './basicTypes'
import type { VideoPropsBasic } from './props'
import type { VideoExpose } from './types'

/**
 * Class for embedding and controlling the Video component inside other constructors.
 *
 * Класс для встраивания и управления компонентом Video внутри других конструкторов.
 */
export class VideoInclude extends ComponentIncludeAbstract<
  VideoPropsInclude,
  VideoPropsBasic,
  VideoExpose
> {
  /**
   * Checks whether video inclusion is enabled by the supplied properties.
   *
   * Проверяет, задано ли видео переданными свойствами.
   * @param props video inclusion properties / свойства включения видео
   * @returns true when a video source is configured / true, если источник видео задан
   */
  static is(props?: VideoPropsInclude): boolean {
    return isFilled(props?.video)
  }

  /** Sub-component key identifier / Идентификатор ключа субкомпонента */
  protected override readonly name = 'video'

  /** Property name containing video attributes / Имя свойства, содержащего атрибуты видео */
  protected override readonly propsAttrsName = 'videoAttrs'

  /**
   * Checks whether the embedded video should be rendered.
   *
   * Проверяет, нужно ли отображать встроенное видео.
   * @returns true when video source is configured / true, если источник видео задан
   */
  override get is(): boolean {
    return VideoInclude.is(this.getProps())
  }

  /**
   * Builds video component bindings forwarding `props.video` to `src`.
   *
   * Формирует привязки компонента Video, передавая `props.video` в `src`.
   * @returns resolved bindings / разрешённые привязки
   */
  protected override toBinds(): Partial<ConstrBind<VideoPropsBasic>> {
    return {
      src: this.getProps().video,
      ...super.toBinds()
    }
  }
}
