import type { Ref } from 'vue'

import { ControlAbstract } from '../../classes/ControlAbstract'

import type { GalleryThumbnailsSelected } from './GalleryThumbnailsSelected'
import type { GalleryThumbnailsProps } from './props'

/**
 * Keyboard navigation between thumbnails: arrows, Home, and End move focus and selection.
 *
 * Клавиатурная навигация по миниатюрам: стрелки, Home и End перемещают фокус и выбор.
 */
export class GalleryThumbnailsControl extends ControlAbstract {
  /**
   * Constructor for GalleryThumbnailsControl.
   *
   * Конструктор для GalleryThumbnailsControl.
   * @param props component properties / свойства компонента
   * @param element ref to the strip element / ссылка на элемент ленты
   * @param selected lazy getter of the selection / ленивый геттер выбора
   */
  constructor(
    protected override readonly props: Readonly<GalleryThumbnailsProps>,
    element: Ref<HTMLDivElement | undefined>,
    protected readonly selected: () => GalleryThumbnailsSelected
  ) {
    super(props, element)
  }

  /**
   * Returns the selected index.
   *
   * Возвращает выбранный номер.
   * @returns selected index / выбранный номер
   */
  protected getIndex(): number {
    return this.selected().get()
  }

  /**
   * Returns the first index.
   *
   * Возвращает первый номер.
   * @returns first index / первый номер
   */
  protected getMin(): number {
    return 1
  }

  /**
   * Returns the last index.
   *
   * Возвращает последний номер.
   * @returns last index / последний номер
   */
  protected getMax(): number {
    return this.props.list?.length ?? 0
  }

  /**
   * Returns the selector of a thumbnail.
   *
   * Возвращает селектор миниатюры.
   * @param index thumbnail index / номер миниатюры
   * @returns CSS selector / CSS-селектор
   */
  protected getSelector(index: number): string {
    return `[data-index="${index}"]`
  }

  /**
   * Selects a thumbnail.
   *
   * Выбирает миниатюру.
   * @param index thumbnail index / номер миниатюры
   */
  protected setIndex(index: number): void {
    this.selected().set(index)
  }
}
