import { isInput } from '@dxtmisha/functional-basic'

import type { ImageZoomPoint } from './basicTypes'
import type { ImageZoomProps } from './props'
import type { ImageZoomState } from './ImageZoomState'

/** Pan distance of one arrow key press in pixels / Расстояние перемещения одним нажатием стрелки в пикселях */
const PAN_STEP = 40

/**
 * Keyboard control of the zoomable image.
 * `+` and `-` zoom, `0` resets, Enter and Space toggle, arrows move a zoomed image.
 *
 * Клавиатурное управление увеличиваемым изображением.
 * `+` и `-` масштабируют, `0` сбрасывает, Enter и пробел переключают, стрелки перемещают увеличенное изображение.
 */
export class ImageZoomControl {
  /**
   * Constructor for ImageZoomControl.
   *
   * Конструктор для ImageZoomControl.
   * @param props component properties / свойства компонента
   * @param state lazy getter of the zoom state / ленивый геттер состояния масштаба
   */
  constructor(
    protected readonly props: Readonly<ImageZoomProps>,
    protected readonly state: () => ImageZoomState
  ) {}

  /**
   * Handles a key press on the viewport. Handled keys do not reach the parents,
   * so arrows of a zoomed image do not switch slides.
   *
   * Обрабатывает нажатие клавиши в области. Обработанные клавиши не доходят до родителей,
   * поэтому стрелки увеличенного изображения не переключают слайды.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      this.props.disabled
      || event.defaultPrevented
      || event.isComposing
      || event.altKey
      || event.ctrlKey
      || event.metaKey
      // Typing in a field placed into the default slot keeps its keys
      || isInput(event.target, true)
    ) {
      return
    }

    if (this.execute(event)) {
      event.preventDefault()
      event.stopPropagation()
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
      case '+':
      case '=':
        this.state().zoomIn()
        return true
      case '-':
      case '_':
        this.state().zoomOut()
        return true
      case '0':
        this.state().reset()
        return true
      case 'Enter':
      case ' ':
        return this.executeToggle(event)
      case 'ArrowLeft':
        return this.executePan({ x: PAN_STEP, y: 0 })
      case 'ArrowRight':
        return this.executePan({ x: -PAN_STEP, y: 0 })
      case 'ArrowUp':
        return this.executePan({ x: 0, y: PAN_STEP })
      case 'ArrowDown':
        return this.executePan({ x: 0, y: -PAN_STEP })
      default:
        return false
    }
  }

  /**
   * Moves a zoomed image.
   *
   * Перемещает увеличенное изображение.
   * @param delta offset change in pixels / изменение смещения в пикселях
   * @returns true if the image can be moved / true, если изображение можно перемещать
   */
  protected executePan(delta: ImageZoomPoint): boolean {
    if (!this.state().isPannable()) {
      return false
    }

    this.state().pan(delta)
    return true
  }

  /**
   * Toggles the zoom when the viewport itself has the focus.
   *
   * Переключает масштаб, когда фокус находится на самой области.
   * @param event native keyboard event / нативное событие клавиатуры
   * @returns true if the zoom was toggled / true, если масштаб переключён
   */
  protected executeToggle(event: KeyboardEvent): boolean {
    if (event.target !== event.currentTarget) {
      return false
    }

    this.state().toggle()
    return true
  }
}
