import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { GalleryThumbnailsPropsInclude } from './basicTypes'
import type { GalleryThumbnailsProps } from './props'
import type { GalleryThumbnailsExpose, GalleryThumbnailsSlots } from './types'

/**
 * GalleryThumbnailsInclude manages embedding and rendering GalleryThumbnails within parent components.
 *
 * Класс GalleryThumbnailsInclude управляет встраиванием и рендерингом GalleryThumbnails внутри родительских компонентов.
 *
 * @template Props input parameters / входные параметры
 * @template PropsExtra additional parameters / дополнительные параметры
 */
export class GalleryThumbnailsInclude<
  Props extends GalleryThumbnailsPropsInclude = GalleryThumbnailsPropsInclude,
  PropsExtra extends GalleryThumbnailsProps = GalleryThumbnailsProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    GalleryThumbnailsExpose,
    GalleryThumbnailsSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'galleryThumbnails'
  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'galleryThumbnailsAttrs'
}
