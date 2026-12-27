import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  setRefChanged,
  toNumber
} from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import type { ModelInclude } from '../../classes/ModelInclude'

import type { GalleryThumbnailsProps } from './props'
import type { GalleryThumbnailsEmits } from './types'

/**
 * Manages the selected thumbnail: bounds, v-model synchronization,
 * and scrolling the selected thumbnail to the center of the strip.
 *
 * Управляет выбранной миниатюрой: границами, синхронизацией v-model
 * и прокруткой выбранной миниатюры в центр ленты.
 */
export class GalleryThumbnailsSelected extends FrameAbstract {
  /** 1-based selected index / Номер выбранного изображения, начиная с 1 */
  readonly item: Ref<number> = ref<number>(1)

  /**
   * Constructor for GalleryThumbnailsSelected.
   *
   * Конструктор для GalleryThumbnailsSelected.
   * @param props component properties / свойства компонента
   * @param element ref to the scrollable strip / ссылка на прокручиваемую ленту
   * @param model lazy getter of the v-model synchronization / ленивый геттер синхронизации v-model
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<GalleryThumbnailsProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly model: () => ModelInclude<number>,
    protected readonly emits?: ConstrEmit<GalleryThumbnailsEmits>
  ) {
    super()

    this.item.value = this.toIndex(this.props.modelSelected ?? this.props.selected)
  }

  /**
   * Returns the 1-based selected index.
   *
   * Возвращает номер выбранного изображения.
   * @returns selected index / номер выбранного изображения
   */
  get(): number {
    return this.item.value
  }

  /**
   * Selects an image and emits events when the selection changes.
   *
   * Выбирает изображение и отправляет события при изменении выбора.
   * @param index 1-based index / номер, начиная с 1
   */
  readonly set = (index: number | string): void => {
    const selected = this.toIndex(index)

    if (setRefChanged(this.item, selected)) {
      this.emits?.('change', selected, this.props.list?.[selected - 1])
      this.model().emit(selected)
    }

    this.scroll()
  }

  /**
   * Scrolls to the selected thumbnail and watches external changes after mount.
   *
   * Прокручивает к выбранной миниатюре и отслеживает внешние изменения после монтирования.
   */
  override readonly onMounted = (): void => {
    this.scroll()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelSelected ?? this.props.selected,
        (selected) => {
          if (
            selected !== undefined
            && setRefChanged(this.item, this.toIndex(selected))
          ) {
            this.scroll()
          }
        }
      ),
      watch(
        () => this.props.list?.length,
        () => {
          this.set(this.item.value)
        }
      )
    )
  }

  /**
   * Centers the selected thumbnail on the next frame without scrolling the page.
   *
   * Центрирует выбранную миниатюру на следующем кадре, не прокручивая страницу.
   */
  protected scroll(): void {
    this.startFrame(() => {
      const container = this.element.value
      const thumbnail = container?.querySelector<HTMLElement>(`[data-index="${this.item.value}"]`)

      if (container && thumbnail) {
        container.scrollTo?.({
          left: thumbnail.offsetLeft - (container.clientWidth - thumbnail.offsetWidth) / 2
        })
      }
    })
  }

  /**
   * Converts a value to an index within the list.
   *
   * Преобразует значение в номер в пределах списка.
   * @param index raw value / исходное значение
   * @returns 1-based index / номер, начиная с 1
   */
  protected toIndex(index?: number | string): number {
    const value = Math.max(1, Math.floor(toNumber(index ?? 1)))
    const total = this.props.list?.length ?? 0

    return total > 0 ? Math.min(total, value) : value
  }
}
