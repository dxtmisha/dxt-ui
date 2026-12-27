import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  type ListSelectedList
} from '@dxtmisha/functional'

import { CalendarBoardViews } from './CalendarBoardViews'

import type { CalendarBoardView } from './basicTypes'
import type { CalendarBoardViewsProps } from './props'
import type {
  CalendarBoardViewsClasses,
  CalendarBoardViewsComponents,
  CalendarBoardViewsEmits,
  CalendarBoardViewsExpose,
  CalendarBoardViewsSlots
} from './types'

/**
 * CalendarBoardViewsDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarBoardViewsDesign.
 */
export class CalendarBoardViewsDesign<
  COMP extends CalendarBoardViewsComponents,
  EXPOSE extends CalendarBoardViewsExpose,
  CLASSES extends CalendarBoardViewsClasses,
  P extends CalendarBoardViewsProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarBoardViewsEmits,
    EXPOSE,
    CalendarBoardViewsSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarBoardViews

  /**
   * Constructor for CalendarBoardViewsDesign.
   *
   * Конструктор для CalendarBoardViewsDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardViewsEmits, P>,
    ItemConstructor: typeof CalendarBoardViews = CalendarBoardViews
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the embedded SegmentControl with resolved localized view options.
   *
   * Рендерит встроенный SegmentControl с вычисленным списком локализованных режимов.
   * @returns SegmentControl VNodes / VNode переключателя SegmentControl
   */
  readonly renderSegmentControl = (): VNode[] => {
    return this.item.i('segmentControl').render(
      undefined,
      {
        'selected': this.item.getValue(),
        'list': [...this.item.options.value],
        'onUpdate:selected': (value: ListSelectedList) => this.item.onSelect(value)
      }
    )
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует открытые свойства и методы.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.getValue(),
      setValue: (view: CalendarBoardView) => this.item.setValue(view),
      getViews: () => this.item.views.value
    } as EXPOSE
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the CalendarBoardViews container or nothing when hidden.
   *
   * Рендерит контейнер CalendarBoardViews или пустой массив при скрытии.
   * @returns root VNode or empty VNode array / корневой VNode или пустой массив VNode
   */
  protected initRender(): VNode | VNode[] {
    if (!this.item.isVisible()) {
      return []
    }

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.aria,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.renderSegmentControl()
    )
  }
}
