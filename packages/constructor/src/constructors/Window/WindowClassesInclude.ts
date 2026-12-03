// ai-none

import { WindowClassesData } from './WindowClassesData'

import type { WindowClassesList } from './basicTypes'

/**
 * Helper class to access window CSS classes by design.
 *
 * Вспомогательный класс для доступа к CSS-классам окна по дизайну.
 */
export class WindowClassesInclude {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param design design name / название дизайна
   */
  constructor(
    protected readonly design: string
  ) {
  }

  /**
   * Returns list of window classes for the specified design.
   *
   * Возвращает список классов окна для указанного дизайна.
   * @returns list of window classes / список классов окна
   */
  get(): WindowClassesList {
    return WindowClassesData.getClassesListByDesign(this.design)
  }

  /**
   * Returns an object with window classes under classesWindow key.
   *
   * Возвращает объект с классами окна под ключом classesWindow.
   * @returns object with classesWindow property / объект со свойством classesWindow
   */
  getObject(): { classesWindow: WindowClassesList } {
    return {
      classesWindow: this.get()
    }
  }
}
