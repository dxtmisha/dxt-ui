import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ImageZoomPropsInclude } from './basicTypes'
import type { ImageZoomProps } from './props'
import type { ImageZoomExpose, ImageZoomSlots } from './types'

/**
 * ImageZoomInclude manages embedding and rendering ImageZoom within parent components.
 *
 * Класс ImageZoomInclude управляет встраиванием и рендерингом ImageZoom внутри родительских компонентов.
 *
 * @template Props input parameters / входные параметры
 * @template PropsExtra additional parameters / дополнительные параметры
 */
export class ImageZoomInclude<
  Props extends ImageZoomPropsInclude = ImageZoomPropsInclude,
  PropsExtra extends ImageZoomProps = ImageZoomProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    ImageZoomExpose,
    ImageZoomSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'imageZoom'
  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'imageZoomAttrs'
  /** Several instances are rendered in lists, so a shared element ref is not created / В списках рендерится несколько экземпляров, поэтому общая ссылка на элемент не создаётся */
  protected override readonly hasInitElement = false
}
