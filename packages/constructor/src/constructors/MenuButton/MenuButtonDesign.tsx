import type { ConstrOptions } from '@dxtmisha/functional'

import { MenuButton } from './MenuButton'
import { MenuTriggerDesignAbstract } from './MenuTriggerDesignAbstract'

import type { ButtonInclude } from '../Button'
import type { MenuButtonPropsBasic } from './props'
import type {
  MenuButtonClasses,
  MenuButtonComponents,
  MenuButtonEmits,
  MenuButtonExpose
} from './types'

/**
 * Design constructor and renderer for the MenuButton component.
 * Manages class generation, styles, trigger button rendering, hidden form input, and exposed APIs.
 *
 * Конструктор дизайна и рендерер для компонента MenuButton.
 * Управляет генерацией классов, стилей, рендерингом кнопки-триггера, скрытого поля формы и экспонируемого API.
 */
export class MenuButtonDesign<
  COMP extends MenuButtonComponents,
  EXPOSE extends MenuButtonExpose,
  CLASSES extends MenuButtonClasses,
  P extends MenuButtonPropsBasic
> extends MenuTriggerDesignAbstract<COMP, EXPOSE, CLASSES, P> {
  /** Instance of the MenuButton orchestrator / Экземпляр оркестратора MenuButton */
  protected readonly item: MenuButton

  /**
   * Constructor for MenuButtonDesign.
   *
   * Конструктор для MenuButtonDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic orchestrator class / класс логического оркестратора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MenuButtonEmits, P>,
    ItemConstructor: typeof MenuButton = MenuButton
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
   * Resolves the menu trigger on demand.
   *
   * Получает элемент управления меню по требованию.
   * @returns trigger instance / экземпляр элемента управления
   */
  protected get trigger(): ButtonInclude {
    return this.item.i('button')
  }

  /**
   * Initializes and extends component CSS class names.
   *
   * Инициализирует и дополняет имена CSS-классов компонента.
   * @returns partial map of classes / частичная карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        label: this.naming.getSubClass('label'),
        separator: this.naming.getSubClass('separator'),
        selected: this.naming.getSubClass('selected')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes exposed properties, linking internal methods and state to the component instance.
   *
   * Инициализирует экспонируемые свойства, связывая внутренние методы и состояние с экземпляром компонента.
   * @returns exposed API object / объект экспонируемого API
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('value').expose(),
      ...this.item.i('validation').expose(),
      ...this.item.i('menu').expose,
      toFocus: () => this.item.focus()
    } as EXPOSE
  }
}
