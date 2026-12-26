import type { ConstrOptions } from '@dxtmisha/functional'

import { MenuChip } from './MenuChip'
import { MenuTriggerDesignAbstract } from '../MenuButton/MenuTriggerDesignAbstract'

import type { ChipInclude } from '../Chip'
import type { MenuChipPropsBasic } from './props'
import type {
  MenuChipClasses,
  MenuChipComponents,
  MenuChipEmits,
  MenuChipExpose
} from './types'

/**
 * Design constructor and renderer for the MenuChip component.
 * Manages class generation, styles, trigger chip rendering, hidden form input, and exposed APIs.
 *
 * Конструктор дизайна и рендерер для компонента MenuChip.
 * Управляет генерацией классов, стилей, рендерингом чипа-триггера, скрытого поля формы и экспонируемого API.
 */
export class MenuChipDesign<
  COMP extends MenuChipComponents,
  EXPOSE extends MenuChipExpose,
  CLASSES extends MenuChipClasses,
  P extends MenuChipPropsBasic
> extends MenuTriggerDesignAbstract<COMP, EXPOSE, CLASSES, P> {
  /** Instance of the MenuChip orchestrator / Экземпляр оркестратора MenuChip */
  protected readonly item: MenuChip

  /**
   * Constructor for MenuChipDesign.
   *
   * Конструктор для MenuChipDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic orchestrator class / класс логического оркестратора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MenuChipEmits, P>,
    ItemConstructor: typeof MenuChip = MenuChip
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
  protected get trigger(): ChipInclude {
    return this.item.i('chip')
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
