import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  setRefChanged,
  toNumber
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { GalleryZoom } from './GalleryZoom'
import type { GalleryProps } from './props'
import type { GalleryEmits } from './types'

/**
 * Manages the selected image of the gallery: bounds, loop, v-model synchronization,
 * and zoom reset on every change of the image.
 *
 * Управляет выбранным изображением галереи: границами, зацикливанием, синхронизацией v-model
 * и сбросом масштаба при каждой смене изображения.
 */
export class GallerySelected extends DesignLifecycleAbstract {
  /** 1-based selected index / Номер выбранного изображения, начиная с 1 */
  readonly item: Ref<number> = ref<number>(1)

  /**
   * Constructor for GallerySelected.
   *
   * Конструктор для GallerySelected.
   * @param props component properties / свойства компонента
   * @param model lazy getter of the v-model synchronization / ленивый геттер синхронизации v-model
   * @param zoom lazy getter of the zoom state / ленивый геттер состояния масштаба
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<GalleryProps>,
    protected readonly model: () => ModelInclude<number>,
    protected readonly zoom: () => GalleryZoom,
    protected readonly emits?: ConstrEmit<GalleryEmits>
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
   * Returns the number of images.
   *
   * Возвращает количество изображений.
   * @returns number of images / количество изображений
   */
  getTotal(): number {
    return this.props.list?.length ?? 0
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
      this.zoom().reset()
      this.emits?.('change', selected, this.props.list?.[selected - 1])
      this.model().emit(selected)
    }
  }

  /**
   * Shows the next image.
   *
   * Показывает следующее изображение.
   */
  readonly next = (): void => {
    if (this.item.value >= this.getTotal()) {
      if (this.props.loop) {
        this.set(1)
      }

      return
    }

    this.set(this.item.value + 1)
  }

  /**
   * Shows the previous image.
   *
   * Показывает предыдущее изображение.
   */
  readonly previous = (): void => {
    if (this.item.value <= 1) {
      if (this.props.loop) {
        this.set(this.getTotal())
      }

      return
    }

    this.set(this.item.value - 1)
  }

  /**
   * Watches external selection and list changes after mount.
   *
   * Отслеживает внешние изменения выбора и списка после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelSelected ?? this.props.selected,
        (selected) => {
          if (
            selected !== undefined
            && setRefChanged(this.item, this.toIndex(selected))
          ) {
            this.zoom().reset()
          }
        }
      ),
      watch(
        () => this.getTotal(),
        () => {
          this.set(this.item.value)
        }
      )
    )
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
    const total = this.getTotal()

    return total > 0 ? Math.min(total, value) : value
  }
}
