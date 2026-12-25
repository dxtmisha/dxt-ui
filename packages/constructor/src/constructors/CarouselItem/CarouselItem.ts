import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { EventClickInclude } from '../../classes/EventClickInclude'
import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'

import { CarouselItemData } from './CarouselItemData'

import type { EventClickValue } from '../../types/eventClickTypes'
import type { CarouselItemSlotDefault } from './basicTypes'
import type { CarouselItemProps } from './props'
import type { CarouselItemComponents, CarouselItemEmits, CarouselItemSlots } from './types'

/** Selector of interactive child controls whose clicks should not trigger parent slide events / Селектор вложенных интерактивных контролов, клик по которым не должен запускать событие слайда */
const NESTED_CONTROL_SELECTOR = /* #__PURE__ */ [
  'input',
  'textarea',
  'select',
  'button',
  'a[href]',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]:not([data-event-type])',
  '[role="link"]:not([data-event-type])',
  '[role="checkbox"]:not([data-event-type])',
  '[role="radio"]:not([data-event-type])',
  '[role="switch"]:not([data-event-type])'
].join(', ')

/** CarouselItem dependency constructors type / Тип конструкторов зависимостей CarouselItem */
export type CarouselItemConstructors = {
  /** CarouselItem data controller constructor / Конструктор контроллера данных CarouselItem */
  data: typeof CarouselItemData
  /** Click event include constructor / Конструктор подключения событий клика */
  event: typeof EventClickInclude
  /** Image include constructor / Конструктор подключения изображения */
  image: typeof ImageInclude
  /** Skeleton include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Class representing the business logic and state orchestration of the CarouselItem component.
 * Coordinates slide data, accessibility attributes, click events, image presentation, and skeleton state.
 *
 * Класс, представляющий бизнес-логику и оркестрацию состояний компонента CarouselItem.
 * Координирует данные слайда, атрибуты доступности, события клика, отображение изображения и состояние скелетона.
 */
export class CarouselItem extends DesignLogicAbstract<
  HTMLDivElement,
  CarouselItemComponents,
  CarouselItemEmits,
  CarouselItemSlots,
  CarouselItemProps,
  CarouselItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CarouselItemConstructors> = {
    data: {
      item: CarouselItemData,
      parameters: () => [
        this.props
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        undefined,
        this.emits
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        this.emits
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    }
  }

  /**
   * Returns HTML, event, and ARIA attribute bindings for the root element.
   *
   * Возвращает привязки HTML-атрибутов, событий и ARIA для корневого элемента.
   * @returns bindings dictionary / словарь привязок
   */
  get binds(): ConstrBind {
    const event = this.i('event')
    const data = this.i('data')
    const eventBinds: ConstrBind = this.props.click
      ? {
          ...event.href,
          onClick: (mouseEvent: MouseEvent, options?: EventClickValue) => {
            if (!options && this.isNestedControlClick(mouseEvent)) {
              return
            }

            event.onClick(mouseEvent, options)
          },
          onKeydown: event.onKeydown
        }
      : {
          ...event.href
        }

    const binds: ConstrBind = {
      ...eventBinds,
      ...data.aria
    }

    if (data.isHidden()) {
      binds.tabindex = -1
      binds.inert = true
    }

    if (this.props.value !== undefined) {
      binds['data-value'] = this.props.value
    }

    return binds
  }

  /**
   * Returns internal dynamic classes for the root element.
   *
   * Возвращает внутренние динамические классы для корневого элемента.
   * @returns class dictionary / словарь классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Returns properties passed to the default scoped slot.
   *
   * Возвращает свойства, передаваемые в слот по умолчанию.
   * @returns default slot properties / свойства слота по умолчанию
   */
  get slotData(): CarouselItemSlotDefault {
    const data = this.i('data')

    return {
      selected: data.isSelected(),
      slide: data.slide
    }
  }

  /**
   * Checks whether a click originated from a nested interactive control inside the slide.
   *
   * Проверяет, возник ли клик внутри вложенного интерактивного элемента слайда.
   * @param event mouse click event / событие клика мыши
   * @returns true if a nested interactive control handles the click / true, если клик относится к вложенному контролу
   */
  protected isNestedControlClick(event: MouseEvent): boolean {
    const target = event.target

    if (!(target instanceof Element)) {
      return false
    }

    if (target.closest('[data-event-type]')) {
      return false
    }

    const control = target.closest(NESTED_CONTROL_SELECTOR)

    return Boolean(
      control
      && control !== event.currentTarget
      && event.currentTarget instanceof Node
      && event.currentTarget.contains(control)
    )
  }
}
