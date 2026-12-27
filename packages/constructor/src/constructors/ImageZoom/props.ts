import type { ConstrBind } from '@dxtmisha/functional'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type {
  TextZoomAreaPropsInclude,
  TextZoomInPropsInclude,
  TextZoomOutPropsInclude,
  TextZoomResetPropsInclude
} from '../../types/textTypes'

import type { ButtonPropsBasic } from '../Button'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'

/** ImageZoom design token properties / Свойства дизайн-токенов ImageZoom */
type ImageZoomPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ImageZoom component / Базовые свойства компонента ImageZoom */
export type ImageZoomPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = ImagePropsInclude<Image>
  & AriaLabelPropsInclude
  & TextZoomAreaPropsInclude
  & TextZoomInPropsInclude
  & TextZoomOutPropsInclude
  & TextZoomResetPropsInclude
  & {
    /** Alternative text of the image / Альтернативный текст изображения */
    alt?: string

    /** Disables zooming, panning and the buttons / Отключает масштабирование, перемещение и кнопки */
    disabled?: boolean

    /** Current scale, where 1 fits the viewport / Текущий масштаб, где 1 — изображение вписано в область */
    zoom?: number

    /** Scale bound via v-model / Масштаб, связанный через v-model */
    modelZoom?: number

    /** Minimum scale / Минимальный масштаб */
    minZoom?: number

    /** Maximum scale / Максимальный масштаб */
    maxZoom?: number

    /** Scale change of one zoom-in or zoom-out step / Изменение масштаба за один шаг увеличения или уменьшения */
    zoomStep?: number

    /** Scale applied by double click or double tap / Масштаб при двойном клике или двойном касании */
    doubleClickZoom?: number

    /** Enables zooming with the mouse wheel and trackpad / Включает масштабирование колесом мыши и трекпадом */
    wheel?: boolean

    /** Shows the zoom control buttons / Отображает кнопки управления масштабом */
    showControls?: boolean

    /** Icon of the zoom-in button / Иконка кнопки увеличения */
    iconZoomIn?: IconValue<Icon>

    /** Icon of the zoom-out button / Иконка кнопки уменьшения */
    iconZoomOut?: IconValue<Icon>

    /** Icon of the reset button / Иконка кнопки сброса масштаба */
    iconZoomReset?: IconValue<Icon>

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
export type ImageZoomProps = ImageZoomPropsBasic & ImageZoomPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsImageZoom = {
  minZoom: 1,
  maxZoom: 4,
  zoomStep: 0.5,
  doubleClickZoom: 2,
  wheel: true,
  showControls: true,
  iconZoomIn: 'zoom_in',
  iconZoomOut: 'zoom_out',
  iconZoomReset: 'fit_screen',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
