import type { ConstrBind, ConstrOptions } from '@dxtmisha/functional'

import { InputSocial, type InputSocialConstructors } from './InputSocial'
import { InputDesignAbstract } from '../Input/InputDesignAbstract'

import type { FieldPropsBasic } from '../Field'
import type { InputSocialPropsBasic } from './props'
import type {
  InputSocialClasses,
  InputSocialComponents,
  InputSocialEmits,
  InputSocialExpose
} from './types'

/**
 * Design constructor class for the InputSocial component.
 * It connects the Vue component template, styles, and classes to the InputSocial logic core.
 *
 * Класс конструктора дизайна для компонента InputSocial.
 * Связывает шаблон компонента Vue, стили и классы с логическим ядром InputSocial.
 */
export class InputSocialDesign<
  COMP extends InputSocialComponents,
  EXPOSE extends InputSocialExpose,
  CLASSES extends InputSocialClasses,
  P extends InputSocialPropsBasic
> extends InputDesignAbstract<COMP, InputSocialEmits, EXPOSE, CLASSES, P, InputSocialConstructors> {
  /** InputSocial logic instance / Экземпляр логики InputSocial */
  protected readonly item: InputSocial

  /**
   * Constructor for InputSocialDesign.
   *
   * Конструктор для InputSocialDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor class for working with the logical item / класс для работы с логическим элементом
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputSocialEmits, P>,
    ItemConstructor: typeof InputSocial = InputSocial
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
   * Initializes all necessary properties for the component's exposed interface.
   *
   * Инициализирует все необходимые свойства для экспонируемого интерфейса компонента.
   * @returns exposed properties / экспонируемые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('value').expose(),
      ...this.item.i('validation').expose(),
      ...this.item.i('elementItem').expose()
    } as EXPOSE
  }

  /**
   * Refines the obtained list of classes.
   *
   * Дорабатывает полученный список классов.
   * @returns partial map of CSS classes / частичная карта CSS классов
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
   * Supplies the selected social network's field attributes.
   *
   * Возвращает атрибуты поля выбранной социальной сети.
   * @returns social field attributes / атрибуты поля социальной сети
   */
  protected override getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    return {
      icon: this.item.icon,
      label: this.item.label,
      prefix: this.item.prefix,
      suffix: this.item.suffix
    }
  }
}
