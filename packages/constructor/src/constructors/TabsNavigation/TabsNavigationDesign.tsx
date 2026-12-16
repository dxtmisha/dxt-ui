import { TabsNavigationDesignAbstract } from './TabsNavigationDesignAbstract'

import type { TabsNavigationPropsBasic } from './props'
import type { TabsNavigationClasses, TabsNavigationComponents, TabsNavigationExpose } from './types'

/**
 * Renders navigation tabs using the registered tab item.
 *
 * Рендерит вкладки навигации с зарегистрированным компонентом вкладки.
 */
export class TabsNavigationDesign<
  COMP extends TabsNavigationComponents,
  EXPOSE extends TabsNavigationExpose,
  CLASSES extends TabsNavigationClasses,
  P extends TabsNavigationPropsBasic
> extends TabsNavigationDesignAbstract<COMP, EXPOSE, CLASSES, P> {
  /** Tab component key / Ключ компонента вкладки */
  protected override readonly itemComponent: keyof COMP & string = 'tabItem'

  /**
   * Generates and returns dynamic CSS classes map for rendering.
   *
   * Генерирует и возвращает карту динамических CSS-классов для рендеринга.
   * @returns object containing CSS class mappings / объект, содержащий сопоставления CSS-классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }
}
