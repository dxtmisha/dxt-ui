import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ComponentIncludeExposeItem } from '../../types/componentInclude'
import type { DrawerPropsInclude } from './basicTypes'
import type { DrawerProps } from './props'
import type { DrawerExpose, DrawerSlots } from './types'

/**
 * Embeds the Drawer component inside other components.
 *
 * Подключает компонент Drawer внутри других компонентов.
 */
export class DrawerInclude extends ComponentIncludeAbstract<
  DrawerPropsInclude,
  DrawerProps,
  DrawerExpose,
  DrawerSlots
> {
  /**
   * Checks whether drawer attributes are provided.
   *
   * Проверяет, переданы ли атрибуты для Drawer.
   * @param props input properties / входные свойства
   * @returns true if Drawer should be rendered / true, если Drawer нужно отобразить
   */
  static is(props?: Readonly<DrawerPropsInclude>): boolean {
    return Boolean(props?.drawerAttrs)
  }

  /** List of exposed methods from the Drawer sub-component / Список экспортируемых методов субкомпонента Drawer */
  protected override readonly exposeItems: readonly ComponentIncludeExposeItem[] = [
    { name: 'getId' },
    { name: 'getOpen', type: 'boolean' },
    { name: 'getControl' },
    { name: 'getWindowElement' },
    { name: 'setOpen' },
    { name: 'toOpen' },
    { name: 'toClose' },
    { name: 'toggle' }
  ]

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'drawer'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'drawerAttrs'

  /**
   * Checks whether the Drawer component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент Drawer.
   * @returns true if Drawer should be displayed / true, если Drawer должен отображаться
   */
  override get is(): boolean {
    return DrawerInclude.is(this.getProps())
  }
}
