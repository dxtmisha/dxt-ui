import type { ConstrBind } from '@dxtmisha/functional'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { ModelPropsSelected } from '../../types/modelTypes'
import type {
  TextDownloadPropsInclude,
  TextGalleryCounterPropsInclude,
  TextGalleryPropsInclude,
  TextHidePropsInclude,
  TextSlidePropsInclude,
  TextZoomInPropsInclude,
  TextZoomOutPropsInclude,
  TextZoomResetPropsInclude
} from '../../types/textTypes'

import type { ButtonPropsBasic } from '../Button'
import type { CarouselPropsBasic, CarouselPropsInclude } from '../Carousel'
import type { CollageBarPropsBasic } from '../CollageBar'
import type { GalleryThumbnailsPropsBasic, GalleryThumbnailsPropsInclude } from '../GalleryThumbnails'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { ImageZoomPropsBasic, ImageZoomPropsInclude } from '../ImageZoom'
import type { WindowPropsBasic, WindowPropsInclude } from '../Window'

import type { GalleryItem } from './basicTypes'

/** Gallery design token properties / Свойства дизайн-токенов Gallery */
type GalleryPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Gallery component / Базовые свойства компонента Gallery */
export type GalleryPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Carousel extends CarouselPropsBasic = CarouselPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  ImageZoom extends ImageZoomPropsBasic = ImageZoomPropsBasic,
  GalleryThumbnails extends GalleryThumbnailsPropsBasic = GalleryThumbnailsPropsBasic,
  Window extends WindowPropsBasic = WindowPropsBasic,
  CollageBar extends CollageBarPropsBasic = CollageBarPropsBasic
> = CarouselPropsInclude<Carousel>
  & GalleryThumbnailsPropsInclude<GalleryThumbnails>
  & ImageZoomPropsInclude<ImageZoom>
  & WindowPropsInclude<Window>
  & AriaLabelPropsInclude
  & ModelPropsSelected<number | string, number>
  & TextDownloadPropsInclude
  & TextGalleryCounterPropsInclude
  & TextGalleryPropsInclude
  & TextHidePropsInclude
  & TextSlidePropsInclude
  & TextZoomInPropsInclude
  & TextZoomOutPropsInclude
  & TextZoomResetPropsInclude
  & {
    /** Images of the gallery / Изображения галереи */
    list?: GalleryItem[]

    /** Whether the viewer is open / Открыт ли просмотрщик */
    open?: boolean

    /** Open state bound via v-model / Состояние открытия, связанное через v-model */
    modelOpen?: boolean

    /** 1-based index of the selected image / Номер выбранного изображения, начиная с 1 */
    selected?: number | string

    /** Continues from the last image to the first / Переходит от последнего изображения к первому */
    loop?: boolean

    /** Shows the previous and next arrows / Отображает стрелки перехода */
    showArrows?: boolean

    /** Shows the position counter / Отображает счётчик позиции */
    showCounter?: boolean

    /** Shows the thumbnail strip / Отображает ленту миниатюр */
    showThumbnails?: boolean

    /** Zooming and its buttons, false turns both off / Масштабирование и его кнопки, false отключает и то и другое */
    showZoomControls?: boolean

    /** Shows the download button on every item, it downloads what is shown / Показывает кнопку скачивания у каждого элемента, она скачивает то, что отображается */
    showDownload?: boolean

    /** Shows the button that hides the interface / Отображает кнопку скрытия интерфейса */
    showHideButton?: boolean

    /** Time without actions in milliseconds after which the interface is hidden, 0 turns it off / Время без действий в миллисекундах, после которого интерфейс скрывается, 0 отключает */
    hideDelay?: number | string

    /** Maximum scale of an image / Максимальный масштаб изображения */
    maxZoom?: number

    /** Scale change of one zoom step / Изменение масштаба за один шаг */
    zoomStep?: number

    /** Additional attributes of the bottom CollageBar / Дополнительные атрибуты нижней панели CollageBar */
    collageBarAttrs?: ConstrBind<CollageBar>

    /** Icon of the close button / Иконка кнопки закрытия */
    iconClose?: IconValue<Icon>

    /** Icon of the hide button / Иконка кнопки скрытия */
    iconHide?: IconValue<Icon>

    /** Icon of the download button / Иконка кнопки скачивания */
    iconDownload?: IconValue<Icon>

    /** Icon of the zoom-in button / Иконка кнопки увеличения */
    iconZoomIn?: IconValue<Icon>

    /** Icon of the zoom-out button / Иконка кнопки уменьшения */
    iconZoomOut?: IconValue<Icon>

    /** Icon of the reset button / Иконка кнопки сброса масштаба */
    iconZoomReset?: IconValue<Icon>

    /** Additional attributes of the close Button / Дополнительные атрибуты кнопки закрытия */
    buttonCloseAttrs?: ConstrBind<Button>

    /** Additional attributes of the hide Button / Дополнительные атрибуты кнопки скрытия */
    buttonHideAttrs?: ConstrBind<Button>

    /** Additional attributes of the download Button / Дополнительные атрибуты кнопки скачивания */
    buttonDownloadAttrs?: ConstrBind<Button>

    /** Additional attributes of the zoom-in Button / Дополнительные атрибуты кнопки увеличения */
    buttonZoomInAttrs?: ConstrBind<Button>

    /** Additional attributes of the zoom-out Button / Дополнительные атрибуты кнопки уменьшения */
    buttonZoomOutAttrs?: ConstrBind<Button>

    /** Additional attributes of the reset Button / Дополнительные атрибуты кнопки сброса */
    buttonZoomResetAttrs?: ConstrBind<Button>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type GalleryProps = GalleryPropsBasic & GalleryPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsGallery = {
  showArrows: true,
  showCounter: true,
  showThumbnails: true,
  showZoomControls: true,
  showHideButton: true,
  hideDelay: 3000,
  maxZoom: 4,
  zoomStep: 0.5,
  iconClose: 'close',
  iconDownload: 'download',
  iconHide: 'visibility_off',
  iconZoomIn: 'zoom_in',
  iconZoomOut: 'zoom_out',
  iconZoomReset: 'fit_screen',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
