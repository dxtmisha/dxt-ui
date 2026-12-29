import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { BadgePropsBasic } from '../Badge'
import type { EventClickEmits } from '../../types/eventClickTypes'
import type { CardMediaPropsBasic } from './props'

/** Badge text or properties / Текст или свойства бейджа */
export type CardMediaBadge<
  Badge extends BadgePropsBasic = BadgePropsBasic
> = NumberOrString | ConstrBind<Badge>

/** Direction of the badges / Направление бейджей */
export type CardMediaBadgesDirection = 'vertical' | 'horizontal'

/** Data passed to the CardMedia slots / Данные, передаваемые в слоты CardMedia */
export type CardMediaSlotData = {
  /** Badges over the media / Бейджи поверх медиа */
  badges: CardMediaBadge[]
  /** Direction of the badges / Направление бейджей */
  badgesDirection: CardMediaBadgesDirection
}

/** Events sent to the component that embeds CardMedia / События для компонента, подключающего CardMedia */
export type CardMediaEmitsInclude = {
  /** Click on a button over the media / Клик по кнопке поверх медиа */
  mediaActions: EventClickEmits['click']
  /** Click without the event / Клик без события */
  mediaActionsLite: EventClickEmits['clickLite']
  /** Route navigation / Переход по маршруту */
  mediaActionsTo: EventClickEmits['clickTo']
}

/** Component map for including the CardMedia component / Карта компонентов для подключения компонента CardMedia */
export type CardMediaComponentInclude = {
  /** CardMedia component configuration / Конфигурация компонента CardMedia */
  cardMedia?: object
}

/** Props used to include and configure the CardMedia component / Свойства для подключения компонента CardMedia */
export type CardMediaPropsInclude<
  CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic
> = {
  /** Image of the media area / Изображение медиаобласти */
  image?: CardMedia['image']
  /** Additional attributes of the image / Дополнительные атрибуты изображения */
  imageAttrs?: CardMedia['imageAttrs']
  /** Carousel configuration instead of a single image / Настройки карусели вместо одного изображения */
  carouselAttrs?: CardMedia['carouselAttrs']
  /** Plays the carousel while hovered, a number sets the interval in ms / Проигрывает карусель при наведении, число задаёт интервал в мс */
  autoplayOnHover?: CardMedia['autoplayOnHover']
  /** Badges over the media / Бейджи поверх медиа */
  badges?: CardMedia['badges']
  /** Direction of the badges, a column by default / Направление бейджей, по умолчанию столбик */
  badgesDirection?: CardMediaBadgesDirection
  /** Buttons over the media / Кнопки поверх медиа */
  mediaActionsList?: CardMedia['actionsList']
  /** Makes the buttons over the media inert / Делает кнопки поверх медиа неактивными (`inert`) */
  actionsInert?: CardMedia['actionsInert']
  /** Additional attributes for CardMedia / Дополнительные атрибуты для CardMedia */
  cardMediaAttrs?: ConstrBind<CardMedia>
}
