import { isInput, isRtl } from '@dxtmisha/functional-basic'

import type { GallerySelected } from './GallerySelected'
import type { GalleryZoom } from './GalleryZoom'

/**
 * Keyboard control of the open gallery: arrows switch images, `+`, `-`, and `0` zoom.
 *
 * Клавиатурное управление открытой галереей: стрелки переключают изображения, `+`, `-` и `0` меняют масштаб.
 */
export class GalleryControl {
  /**
   * Constructor for GalleryControl.
   *
   * Конструктор для GalleryControl.
   * @param selected lazy getter of the selection / ленивый геттер выбора
   * @param zoom lazy getter of the zoom state / ленивый геттер состояния масштаба
   */
  constructor(
    protected readonly selected: () => GallerySelected,
    protected readonly zoom: () => GalleryZoom
  ) {}

  /**
   * Handles a key press that no nested control has handled.
   *
   * Обрабатывает нажатие клавиши, не обработанное вложенными элементами.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.defaultPrevented
      || event.isComposing
      || event.altKey
      || event.ctrlKey
      || event.metaKey
      // Typing in a field placed into the caption slot keeps its keys
      || isInput(event.target, true)
    ) {
      return
    }

    if (this.execute(event)) {
      event.preventDefault()
    }
  }

  /**
   * Executes the action of the pressed key.
   *
   * Выполняет действие нажатой клавиши.
   * @param event native keyboard event / нативное событие клавиатуры
   * @returns true if the key was handled / true, если клавиша обработана
   */
  protected execute(event: KeyboardEvent): boolean {
    switch (event.key) {
      case 'ArrowLeft':
        this.move(event, -1)
        return true
      case 'ArrowRight':
        this.move(event, 1)
        return true
      case '+':
      case '=':
        this.zoom().zoomIn()
        return true
      case '-':
      case '_':
        this.zoom().zoomOut()
        return true
      case '0':
        this.zoom().reset()
        return true
      default:
        return false
    }
  }

  /**
   * Switches the image in the visual direction of an arrow.
   *
   * Переключает изображение в визуальном направлении стрелки.
   * @param event native keyboard event / нативное событие клавиатуры
   * @param direction visual direction of the arrow / визуальное направление стрелки
   */
  protected move(event: KeyboardEvent, direction: 1 | -1): void {
    const element = event.currentTarget instanceof HTMLElement ? event.currentTarget : undefined
    const forward = isRtl(element) ? direction === -1 : direction === 1

    if (forward) {
      this.selected().next()
    } else {
      this.selected().previous()
    }
  }
}
