import {
  applyTemplate,
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isNull
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { CarouselPaginationItemSlotDefault } from './basicTypes'
import type { CarouselPaginationItemProps } from './props'
import type {
  CarouselPaginationItemComponents,
  CarouselPaginationItemEmits,
  CarouselPaginationItemExpose,
  CarouselPaginationItemSlots
} from './types'

/** CarouselPaginationItem dependency constructors type / Тип конструкторов зависимостей CarouselPaginationItem */
export type CarouselPaginationItemConstructors = {
  /** Enabled, readonly, and disabled state constructor / Конструктор состояний активности, readonly и disabled */
  enabled: typeof EnabledInclude
  /** Click event handler constructor / Конструктор обработчика событий клика */
  event: typeof EventClickInclude
  /** Localized text manager constructor / Конструктор менеджера локализованного текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for a single CarouselPaginationItem indicator.
 * Manages selection and enabled/readonly/disabled states, WAI-ARIA tab attributes,
 * roving tabindex, and click events via `EventClickInclude`.
 *
 * Класс-оркестратор отдельного индикатора CarouselPaginationItem.
 * Управляет состояниями выбора и активности/readonly/disabled, WAI-ARIA атрибутами вкладки,
 * roving tabindex и событиями клика через `EventClickInclude`.
 */
export class CarouselPaginationItem extends DesignLogicAbstract<
  HTMLButtonElement,
  CarouselPaginationItemComponents,
  CarouselPaginationItemEmits,
  CarouselPaginationItemSlots,
  CarouselPaginationItemProps,
  CarouselPaginationItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CarouselPaginationItemConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      canCreate: () => (
        !this.props.ariaLabel
        && this.hasValue()
      ),
      parameters: () => [this.props]
    }
  }

  /**
   * Returns WAI-ARIA attributes and tabindex for the pagination item.
   *
   * Возвращает WAI-ARIA атрибуты и tabindex для элемента пагинации.
   * @returns ARIA attributes dictionary / словарь ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('tab'),
      ...AriaStaticInclude.selected(Boolean(this.props.selected)),
      ...AriaStaticInclude.disabled(!this.i('enabled').isEnabled),
      ...AriaStaticInclude.label(this.getLabel()),
      tabindex: this.getTabindex()
    }
  }

  /**
   * Returns root element bindings combining HTML attributes, click event handlers, and WAI-ARIA attributes.
   *
   * Возвращает привязки корневого элемента, объединяющие HTML-атрибуты, обработчики клика и WAI-ARIA атрибуты.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      'type': 'button',
      'disabled': this.i('enabled').isDisabledOrUndefined,
      'data-value': this.getValue(),
      ...this.i('event').binds,
      // `href` is not a valid attribute of a button
      'href': undefined,
      ...this.aria
    }
  }

  /**
   * Returns exposed API methods for the pagination item.
   *
   * Возвращает открытые методы API для элемента пагинации.
   * @returns exposed API object / объект открытого API
   */
  get expose(): CarouselPaginationItemExpose {
    return {
      ...this.i('event').expose,
      isSelected: () => Boolean(this.props.selected)
    }
  }

  /**
   * Returns properties passed to the default scoped slot.
   *
   * Возвращает свойства, передаваемые в слот по умолчанию.
   * @returns default slot properties / свойства слота по умолчанию
   */
  get slotData(): CarouselPaginationItemSlotDefault {
    return {
      value: this.getValue(),
      selected: Boolean(this.props.selected)
    }
  }

  /**
   * Resolves the accessible `aria-label` text from `ariaLabel` prop or localized `textSlide` template.
   *
   * Определяет текст доступности `aria-label` из свойства `ariaLabel` или локализованного шаблона `textSlide`.
   * @returns accessible label string or undefined / строка метки доступности или undefined
   */
  getLabel(): string | undefined {
    if (this.props.ariaLabel) {
      return this.props.ariaLabel
    }

    if (!this.hasValue()) {
      return undefined
    }

    const slideText = this.callInstance('text', item => item.slide)

    return slideText
      ? applyTemplate(slideText, { index: this.getValue() })
      : undefined
  }

  /**
   * Calculates the roving tabindex value for the pagination item.
   *
   * Вычисляет значение roving tabindex для элемента пагинации.
   * @returns `0` when enabled, selected and visible, otherwise `-1` / `0` при активном, выбранном и видимом состоянии, иначе `-1`
   */
  getTabindex(): number {
    if (
      this.i('enabled').isEnabled
      && this.props.selected
      && this.props.scale !== 'none'
    ) {
      return 0
    }

    return -1
  }

  /**
   * Checks whether the item has a value that can be announced.
   *
   * Проверяет, есть ли у элемента значение, которое можно озвучить.
   * @returns true if the value or index is filled / true, если значение или индекс заполнены
   */
  protected hasValue(): boolean {
    const value = this.getValue()

    return !isNull(value) && value !== ''
  }

  /**
   * Returns the item value, falling back to the index like the click payload does.
   *
   * Возвращает значение элемента, а при его отсутствии — индекс, как и в данных клика.
   * @returns item value or index / значение или индекс элемента
   */
  protected getValue(): CarouselPaginationItemSlotDefault['value'] {
    return this.props.value ?? this.props.index
  }
}
