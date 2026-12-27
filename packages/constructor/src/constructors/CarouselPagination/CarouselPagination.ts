import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import {
  CarouselPaginationItemInclude,
  type CarouselPaginationItemType
} from '../CarouselPaginationItem'
import { CarouselPaginationDynamic } from './CarouselPaginationDynamic'
import { CarouselPaginationFocus } from './CarouselPaginationFocus'
import { CarouselPaginationItems } from './CarouselPaginationItems'
import { CarouselPaginationSelected } from './CarouselPaginationSelected'

import type { AriaList } from '../../types/ariaTypes'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { CarouselPaginationProps } from './props'
import type {
  CarouselPaginationComponents,
  CarouselPaginationEmits,
  CarouselPaginationSlots
} from './types'

/** CarouselPagination dependency constructors type / Тип конструкторов зависимостей CarouselPagination */
export type CarouselPaginationConstructors = {
  /** Pagination item component include constructor / Конструктор подключения компонента элемента пагинации */
  carouselPaginationItem: typeof CarouselPaginationItemInclude
  /** Dynamic bullet window and scaling constructor / Конструктор динамического окна и масштабирования буллетов */
  dynamic: typeof CarouselPaginationDynamic
  /** Click event handler constructor / Конструктор обработчика событий клика */
  event: typeof EventClickInclude
  /** Focus management and keyboard navigation constructor / Конструктор управления фокусом и клавиатурной навигацией */
  focus: typeof CarouselPaginationFocus
  /** Pagination items calculation constructor / Конструктор расчетов элементов пагинации */
  items: typeof CarouselPaginationItems
  /** Model synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<number>
  /** Slide selection manager constructor / Конструктор менеджера выбора слайдов */
  selected: typeof CarouselPaginationSelected
  /** Localized text manager constructor / Конструктор менеджера локализованного текста */
  text: typeof TextInclude
}

/**
 * CarouselPagination orchestrator class coordinating pagination items, state synchronization,
 * keyboard focus navigation, WAI-ARIA attributes, and click interactions.
 *
 * Класс-оркестратор CarouselPagination, координирующий элементы пагинации, синхронизацию состояния,
 * клавиатурную навигацию фокуса, ARIA-атрибуты и клик-взаимодействия.
 */
export class CarouselPagination extends DesignLogicAbstract<
  HTMLDivElement,
  CarouselPaginationComponents,
  CarouselPaginationEmits,
  CarouselPaginationSlots,
  CarouselPaginationProps,
  CarouselPaginationConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CarouselPaginationConstructors> = {
    carouselPaginationItem: {
      item: CarouselPaginationItemInclude,
      canCreate: () => CarouselPaginationItems.isItems(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: this.getItemType(),
          vertical: this.props.vertical,
          readonly: this.props.control === false ? true : undefined,
          textSlide: this.props.textSlide,
          onClick: this.onClick
        })
      ]
    },
    dynamic: {
      item: CarouselPaginationDynamic,
      canCreate: () => CarouselPaginationDynamic.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('selected')
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        undefined,
        undefined,
        this.emits
      ]
    },
    focus: {
      item: CarouselPaginationFocus,
      canCreate: () => CarouselPaginationFocus.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        () => this.i('selected')
      ]
    },
    items: {
      item: CarouselPaginationItems,
      parameters: () => [
        this.props,
        () => this.i('selected'),
        () => this.callInstance('dynamic', item => item)
      ]
    },
    model: {
      item: ModelInclude<number>,
      parameters: () => [
        'selected',
        this.emits
      ]
    },
    selected: {
      item: CarouselPaginationSelected,
      parameters: () => [
        this.props,
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns ARIA attributes for the root element.
   *
   * Возвращает ARIA-атрибуты для корневого элемента.
   * @returns ARIA attributes dictionary / словарь ARIA-атрибутов
   */
  get aria(): AriaList {
    const label = AriaStaticInclude.label(this.i('text').pagination)

    // A tablist has to own tabs, so the displays without items are exposed as a group
    if (!CarouselPaginationItems.isItems(this.props)) {
      return {
        ...AriaStaticInclude.role('group'),
        ...label
      }
    }

    return {
      ...AriaStaticInclude.role('tablist'),
      ...AriaStaticInclude.orientation(this.props.vertical ? 'vertical' : 'horizontal'),
      ...label
    }
  }

  /**
   * Returns ARIA attributes for the progress bar of the `progressbar` display type.
   *
   * Возвращает ARIA-атрибуты полосы прогресса для типа отображения `progressbar`.
   * @returns ARIA attributes dictionary / словарь ARIA-атрибутов
   */
  get ariaProgress(): AriaList {
    const selectedInstance = this.i('selected')
    const total = selectedInstance.total.value

    return {
      ...AriaStaticInclude.role('progressbar'),
      ...AriaStaticInclude.valueMinMax(
        total > 0 ? selectedInstance.item.value : 0,
        total > 0 ? 1 : 0,
        total
      ),
      ...(total > 0 ? { 'aria-valuetext': this.i('items').fractionText } : {}),
      ...AriaStaticInclude.label(this.i('text').pagination)
    }
  }

  /**
   * Returns root element binding attributes combining keyboard focus listeners and WAI-ARIA attributes.
   *
   * Возвращает атрибуты привязки для корневого элемента, объединяющие обработчики клавиатурного фокуса и WAI-ARIA атрибуты.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.callInstance('focus', item => item.binds, {}),
      ...this.aria
    }
  }

  /**
   * Returns internal dynamic classes for the root element.
   *
   * Возвращает внутренние динамические классы для корневого элемента.
   * @returns class dictionary / словарь классов
   */
  get classes(): ConstrClassObject {
    return {}
  }

  /**
   * Returns styles for the root element.
   *
   * Возвращает стили для корневого элемента.
   * @returns styles dictionary / словарь стилей
   */
  get styles(): ConstrStyles {
    return {
      [this.naming.getStyle('percent')]: `${this.i('items').percent}%`
    }
  }

  /**
   * Returns HTML tag name for the root container element.
   *
   * Возвращает имя HTML-тега для корневого контейнерного элемента.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    return this.props.tag || 'div'
  }

  /**
   * Handles click events emitted by a CarouselPaginationItem, updates selection, and forwards click emits via EventClickInclude.
   *
   * Обрабатывает события клика от CarouselPaginationItem, обновляет выбор и пробрасывает события клика через EventClickInclude.
   * @param event native mouse event / нативное событие мыши
   * @param value click event payload / данные события клика
   */
  readonly onClick = (
    event: MouseEvent,
    value?: EventClickValue
  ): void => {
    if (this.props.control !== false) {
      if (value?.value !== undefined) {
        const selectedIndex = Number(value.value)

        if (Number.isFinite(selectedIndex)) {
          this.i('selected').set(selectedIndex)
        }
      }

      this.i('event').onClick(event, value)
    }
  }

  /**
   * Maps the parent pagination display type to the corresponding CarouselPaginationItem type.
   *
   * Преобразует тип отображения родительской пагинации в соответствующий тип CarouselPaginationItem.
   * @returns item visual type (`bullet`, `dot`, or `line`) / визуальный тип элемента (`bullet`, `dot` или `line`)
   */
  protected getItemType(): CarouselPaginationItemType {
    switch (this.props.type) {
      case 'dot':
      case 'line':
      case 'bullet':
        return this.props.type
      default:
        return 'bullet'
    }
  }
}
