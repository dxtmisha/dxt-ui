import {
  type ConstrBind,
  type ConstrEmit,
  type DesignComponents,
  type DesignName,
  getObjectNoUndefined,
  isFilled
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { ImageInclude } from '../Image'

import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'
import type { EventClickValue } from '../../types/eventClickTypes'
import type {
  CardMediaComponentInclude,
  CardMediaEmitsInclude,
  CardMediaPropsInclude
} from './basicTypes'
import type { CardMediaProps } from './props'
import type { CardMediaExpose, CardMediaSlots } from './types'

/**
 * Embeds the CardMedia component into other components.
 *
 * Подключает компонент CardMedia внутри других компонентов.
 */
export class CardMediaInclude extends ComponentIncludeAbstract<
  CardMediaPropsInclude,
  CardMediaProps,
  CardMediaExpose,
  CardMediaSlots
> {
  /**
   * Checks whether there is something to show in the media area.
   *
   * Проверяет, есть ли что показать в медиаобласти.
   * @param props input properties / входные свойства
   * @returns true if the media should be shown / true, если медиа нужно показать
   */
  static is(props?: CardMediaPropsInclude): boolean {
    return ImageInclude.is(props)
      || Boolean(props?.carouselAttrs)
      || isFilled(props?.badges)
      || isFilled(props?.mediaActionsList)
      || Boolean(props?.cardMediaAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'cardMedia'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'cardMediaAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props parent properties / свойства родителя
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra additional properties / дополнительные свойства
   * @param emits parent emitter, receives `mediaActions` events / эмиттер родителя, получает события `mediaActions`
   */
  constructor(
    props: ComponentIncludeProps<CardMediaPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<CardMediaComponentInclude, CardMediaPropsInclude>,
    extra?: ComponentIncludeExtra<CardMediaProps>,
    protected readonly emits?: ConstrEmit<CardMediaEmitsInclude>
  ) {
    super(props, naming, components, extra)
  }

  /**
   * Re-emits a click on a media button.
   *
   * Пробрасывает клик по кнопке медиаобласти.
   * @param event native event / нативное событие
   * @param value event data / данные события
   */
  readonly onActions = (event: MouseEvent, value: EventClickValue): void => {
    EventClickInclude.forward(this.emits, 'mediaActions', event, value)
  }

  /**
   * Re-emits route navigation of a media button.
   *
   * Пробрасывает переход по маршруту из кнопки медиаобласти.
   * @param value event data / данные события
   */
  readonly onActionsTo = (value: EventClickValue): void => {
    EventClickInclude.forwardTo(this.emits, 'mediaActions', value)
  }

  /** Properties built from the parent / Свойства, собранные из родителя */
  protected override getExtra(): Partial<ConstrBind<CardMediaProps>> {
    const props = this.getProps()

    return {
      ...super.getExtra(),
      ...getObjectNoUndefined({
        image: props.image,
        imageAttrs: props.imageAttrs,
        carouselAttrs: props.carouselAttrs,
        autoplayOnHover: props.autoplayOnHover,
        badges: props.badges,
        badgesDirection: props.badgesDirection,
        actionsList: props.mediaActionsList,
        actionsInert: props.actionsInert
      }),
      onActions: this.onActions,
      onActionsTo: this.onActionsTo
    }
  }
}
