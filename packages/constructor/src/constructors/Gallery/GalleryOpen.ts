import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract
} from '@dxtmisha/functional'

import type { WindowEmitOptions } from '../Window'

import type { GallerySelected } from './GallerySelected'
import type { GalleryZoom } from './GalleryZoom'
import type { GalleryProps } from './props'
import type { GalleryEmits } from './types'

/**
 * Open state of the gallery window, kept in sync with props and with closing by the window itself.
 *
 * Состояние открытия окна галереи, согласованное со свойствами и с закрытием самим окном.
 */
export class GalleryOpen extends DesignLifecycleAbstract {
  /** Whether the viewer is open / Открыт ли просмотрщик */
  readonly item = ref<boolean>(false)

  /**
   * Constructor for GalleryOpen.
   *
   * Конструктор для GalleryOpen.
   * @param props component properties / свойства компонента
   * @param selected lazy getter of the selection / ленивый геттер выбора
   * @param zoom lazy getter of the zoom state / ленивый геттер состояния масштаба
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<GalleryProps>,
    protected readonly selected: () => GallerySelected,
    protected readonly zoom: () => GalleryZoom,
    protected readonly emits?: ConstrEmit<GalleryEmits>
  ) {
    super()

    this.item.value = this.getProp()
  }

  /**
   * Opens the viewer, optionally at the given image.
   *
   * Открывает просмотрщик, при необходимости на указанном изображении.
   * @param index 1-based index / номер, начиная с 1
   */
  readonly open = (index?: number): void => {
    if (index !== undefined) {
      this.selected().set(index)
    }

    this.item.value = true
  }

  /**
   * Closes the viewer.
   *
   * Закрывает просмотрщик.
   */
  readonly close = (): void => {
    this.item.value = false
  }

  /**
   * Accepts the state reported by the window.
   *
   * Принимает состояние, сообщённое окном.
   * @param options window event data / данные события окна
   */
  readonly onWindow = (options: WindowEmitOptions): void => {
    this.item.value = options.open

    if (options.open) {
      this.focusAfterOpen(options.element)
    } else {
      this.stopAnimationFrame()
      this.zoom().reset()
    }

    this.emits?.('window', options)
  }

  /**
   * Watches external open state changes after mount.
   *
   * Отслеживает внешние изменения состояния открытия после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.getProp(),
        (open) => {
          this.item.value = open
        }
      )
    )
  }

  /**
   * Moves the focus to the close button when the window could not place it inside the viewer:
   * at that moment the window is still transparent and finds nothing to focus.
   *
   * Переносит фокус на кнопку закрытия, если окно не смогло поставить его внутрь просмотрщика:
   * в этот момент окно ещё прозрачно и не находит, что сфокусировать.
   * @param element main element of the window / главный элемент окна
   */
  protected focusAfterOpen(element?: HTMLElement): void {
    // The window moves the focus on the next frame, the check runs on the one after it
    this.startAnimationFrame(() => {
      this.startAnimationFrame(() => {
        const body = element?.querySelector('[data-gallery-body]')

        if (body && !body.contains(document.activeElement)) {
          body.querySelector<HTMLElement>('[data-gallery-close]')?.focus({ preventScroll: true })
        }
      })
    })
  }

  /**
   * Returns the open state requested by props.
   *
   * Возвращает состояние открытия, заданное свойствами.
   * @returns true if requested to open / true, если запрошено открытие
   */
  protected getProp(): boolean {
    return Boolean(this.props.open || this.props.modelOpen)
  }
}
