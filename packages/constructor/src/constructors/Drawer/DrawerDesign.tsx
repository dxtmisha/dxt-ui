import { ModalDesignAbstract } from '../Modal'
import { Drawer } from './Drawer'

import type { DrawerPropsBasic } from './props'
import type {
  DrawerClasses,
  DrawerComponents,
  DrawerEmits,
  DrawerExpose,
  DrawerSlots
} from './types'

/**
 * DrawerDesign constructor class rendering an edge-attached panel over Window.
 *
 * Класс конструктора дизайна DrawerDesign для рендеринга выезжающей панели поверх Window.
 */
export class DrawerDesign<
  COMP extends DrawerComponents,
  EXPOSE extends DrawerExpose,
  CLASSES extends DrawerClasses,
  P extends DrawerPropsBasic
> extends ModalDesignAbstract<
    COMP,
    DrawerEmits,
    EXPOSE,
    DrawerSlots,
    CLASSES,
    P,
    Drawer,
    typeof Drawer
  > {
  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns class object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        title: this.naming.getSubClass('title'),
        header: this.naming.getSubClass('header'),
        body: this.naming.getSubClass('body'),
        footer: this.naming.getSubClass('footer')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Creates an instance of the drawer logic class.
   *
   * Создаёт экземпляр класса логики панели Drawer.
   * @param ItemConstructor drawer logic class / класс логики панели Drawer
   * @returns Drawer instance / экземпляр Drawer
   */
  protected initItem(ItemConstructor: typeof Drawer = Drawer): Drawer {
    return new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }
}
