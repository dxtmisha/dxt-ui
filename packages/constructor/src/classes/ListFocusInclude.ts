import { nextTick, type Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

/**
 * Keeps the keyboard focus inside a list when the focused row disappears.
 *
 * Сохраняет фокус клавиатуры внутри списка, когда исчезает строка с фокусом.
 */
export class ListFocusInclude {
  /**
   * Creates the class for one list.
   *
   * Создаёт класс для одного списка.
   * @param element root element of the list / корневой элемент списка
   * @param rowClass class of a row / класс строки
   * @param fallbackClasses classes of the elements that take the focus when no row can, each focusable from code /
   * классы элементов, принимающих фокус, когда ни одна строка не может; каждый фокусируется из кода
   */
  constructor(
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly rowClass: () => string,
    protected readonly fallbackClasses: () => string[]
  ) {
  }

  /**
   * Remembers the focused row. Call it before the list changes and call the result right after.
   *
   * Запоминает строку с фокусом. Вызовите до изменения списка, а результат — сразу после.
   * @param last whether to take the last control of the neighbour, such as a dismiss button /
   * брать ли у соседней строки последний элемент управления, например кнопку скрытия
   * @returns function that moves the focus if the row is gone after the update /
   * функция, переносящая фокус, если после обновления строки не стало
   */
  capture(last: boolean = false): () => void {
    const rows = this.getRows()
    // The deepest one wins: a nested row is inside the rows of its parents
    const row = isDomRuntime()
      ? rows.filter(item => item.contains(document.activeElement)).pop()
      : undefined

    return () => {
      if (row) {
        const index = rows.indexOf(row)

        nextTick(() => {
          if (!row.isConnected && this.isLost()) {
            this.focus(index, last)
          }
        }).then()
      }
    }
  }

  /**
   * Focuses the row at the position or its nearest neighbour, otherwise a fallback element.
   *
   * Переводит фокус на строку в указанной позиции или ближайшую к ней, иначе на запасной элемент.
   * @param index row position / позиция строки
   * @param last whether to take the last control of the row / брать ли последний элемент управления строки
   */
  focus(index: number, last: boolean = false): void {
    const rows = this.getRows()
    const target = [...rows.slice(index), ...rows.slice(0, index).reverse()]
      .map((row) => {
        const controls = row.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]')

        return controls[last ? controls.length - 1 : 0]
      })
      .find(Boolean)

    const fallback = this.element.value?.querySelector<HTMLElement>(
      this.fallbackClasses().map(name => `.${name}`).join(', ')
    )

    ;(target ?? fallback)?.focus()
  }

  /**
   * Checks whether the focus has fallen back to the document.
   *
   * Проверяет, что фокус вернулся на документ.
   * @returns true if no element is focused / true, если ни один элемент не в фокусе
   */
  isLost(): boolean {
    return !document.activeElement || document.activeElement === document.body
  }

  /**
   * Returns the row elements in document order.
   *
   * Возвращает элементы строк в порядке документа.
   * @returns row elements / элементы строк
   */
  protected getRows(): HTMLElement[] {
    return Array.from(
      this.element.value?.querySelectorAll<HTMLElement>(`.${this.rowClass()}`) ?? []
    )
  }
}
