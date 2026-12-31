import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrClasses,
  type ConstrComponent,
  type ConstrItem,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  type DesignLogicAbstract
} from '@dxtmisha/functional'

/**
 * Renders a formatted string in a span while preserving the injected formatter and root bindings.
 *
 * Выводит форматированную строку в span с сохранением подмены форматтера и привязок корневого элемента.
 */
export abstract class FormattedDesignAbstract<
  Components extends ConstrComponent,
  Emits extends ConstrItem,
  Expose extends ConstrItem,
  Slots extends ConstrItem,
  Classes extends ConstrClasses,
  Props extends ConstrItem,
  Formatter extends { readonly item: string }
> extends DesignConstructorAbstract<HTMLSpanElement, Components, Emits, Expose, Slots, Classes, Props> {
  /** Formatter for the current component / Форматтер текущего компонента */
  protected readonly item: Formatter

  /**
   * Creates the formatter with the component's design context.
   *
   * Создаёт форматтер с контекстом дизайна компонента.
   * @param name component name / название компонента
   * @param props formatter properties / свойства форматтера
   * @param options design options / параметры дизайна
   * @param ItemConstructor formatter constructor / конструктор форматтера
   */
  protected constructor(
    name: string,
    props: Readonly<Props>,
    options: ConstrOptions<Components, Emits, Props> | undefined,
    ItemConstructor: new (...parameters: ConstructorParameters<
      typeof DesignLogicAbstract<HTMLSpanElement, Components, Emits, Slots, Props>
    >) => Formatter
  ) {
    super(name, props, options)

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
   * Leaves the root ref to the design constructor.
   *
   * Передаёт публикацию ссылки на корень конструктору дизайна.
   * @returns empty component API / пустой API компонента
   */
  protected initExpose(): Expose {
    return {} as Expose
  }

  /**
   * Renders the current value and forwards attributes to the span.
   *
   * Выводит текущее значение и передаёт атрибуты в span.
   * @returns root span / корневой span
   */
  protected initRender(): VNode {
    return h(
      'span',
      mergeProps(this.getAttrs(), {
        ref: this.element,
        class: this.classes?.value.main,
        style: this.styles?.value
      }),
      this.item.item
    )
  }

  /**
   * Uses only the styles supplied by the design and external attributes.
   *
   * Использует только стили дизайна и внешних атрибутов.
   * @returns empty local styles / пустые локальные стили
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
