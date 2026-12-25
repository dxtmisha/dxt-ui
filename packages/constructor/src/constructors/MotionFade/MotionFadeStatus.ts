import { ref, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { MotionFadeFocus } from './MotionFadeFocus'
import type { MotionFadeSize } from './MotionFadeSize'
import type { MotionFadeSlides } from './MotionFadeSlides'

import type { MotionFadeSelectedValue } from './basicTypes'
import type { MotionFadeEmits } from './types'
import type { MotionFadeProps } from './props'

/**
 * Class for managing the active and outgoing slides of MotionFade.
 * The animation itself is done by CSS, the class only keeps the state of the transition.
 *
 * Класс для управления активным и уходящим слайдами MotionFade.
 * Саму анимацию выполняет CSS, класс хранит только состояние перехода.
 */
export class MotionFadeStatus extends DesignLifecycleAbstract {
  /** Active slide / Активный слайд */
  readonly active = ref<MotionFadeSelectedValue>()

  /** Outgoing slide / Уходящий слайд */
  readonly previous = ref<MotionFadeSelectedValue>()

  /** Whether a transition is in progress / Выполняется ли переход */
  readonly move = ref(false)

  /** Whether the outgoing slide has faded out / Погас ли уходящий слайд */
  protected faded = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param focus getter for focus keeping helper / геттер помощника сохранения фокуса
   * @param model getter for model synchronization helper / геттер помощника синхронизации модели
   * @param size getter for size animation helper / геттер помощника анимации размера
   * @param slides getter for slides list helper / геттер помощника списка слайдов
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<MotionFadeProps>,
    protected readonly focus: () => MotionFadeFocus,
    protected readonly model: () => ModelInclude<MotionFadeSelectedValue>,
    protected readonly size: () => MotionFadeSize | undefined,
    protected readonly slides: () => MotionFadeSlides,
    protected readonly emits?: ConstrEmit<MotionFadeEmits>
  ) {
    super()
    this.active.value = this.getPropsSelected()
  }

  /**
   * Checks if the slide is active.
   *
   * Проверяет, активен ли слайд.
   * @param key slide key / ключ слайда
   * @returns true if active / true, если активен
   */
  isActive(key: MotionFadeSelectedValue): boolean {
    return this.active.value === key
  }

  /**
   * Checks if the slide is the outgoing one.
   *
   * Проверяет, является ли слайд уходящим.
   * @param key slide key / ключ слайда
   * @returns true if outgoing / true, если уходящий
   */
  isPrevious(key: MotionFadeSelectedValue): boolean {
    return this.previous.value === key
  }

  /**
   * Changes the active slide and starts the transition.
   * An undefined value keeps the current slide.
   * While the outgoing slide is still fading out, only the incoming one is replaced,
   * and selecting the outgoing slide again cancels the transition.
   *
   * Изменяет активный слайд и запускает переход.
   * Значение undefined оставляет текущий слайд.
   * Пока уходящий слайд ещё гаснет, заменяется только новый,
   * а повторный выбор уходящего слайда отменяет переход.
   * @param selected selected slide / выбранный слайд
   */
  set(selected: MotionFadeSelectedValue): void {
    if (
      selected !== undefined
      && !this.isActive(selected)
    ) {
      this.focus().save()

      const play = this.size()?.start()
      const fading = this.previous.value !== undefined && !this.faded
      const returned = fading && this.isPrevious(selected)

      // The incoming slide is not visible yet, so the fading one stays the outgoing slide
      // Новый слайд ещё не виден, поэтому уходящим остаётся гаснущий
      if (!fading) {
        this.previous.value = this.active.value
        this.faded = false
      }

      this.active.value = selected
      this.move.value = true
      play?.()

      this.model().emit(selected)
      this.emits?.('start', selected)

      // Without both slides there is no animation that could finish the transition
      // Без обоих слайдов нет анимации, которая могла бы завершить переход
      if (
        returned
        || !(this.slides().is(this.previous.value) || this.slides().is(selected))
      ) {
        this.end()
      }
    }
  }

  /**
   * Finishes the transition and releases the outgoing slide.
   *
   * Завершает переход и освобождает уходящий слайд.
   */
  end(): void {
    if (this.move.value) {
      this.move.value = false
      this.previous.value = undefined
      this.focus().restore()

      this.emits?.('end', this.active.value)
    }
  }

  /**
   * Marks the outgoing slide as faded out, from this moment the incoming slide is visible.
   *
   * Отмечает, что уходящий слайд погас: с этого момента виден новый слайд.
   */
  fade(): void {
    this.faded = true
  }

  /**
   * Starts watching the selected slide on mount.
   *
   * Запускает отслеживание выбранного слайда при монтировании.
   */
  override readonly onMounted = (): void => {
    this.set(this.getPropsSelected())

    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.getPropsSelected(),
        selected => this.set(selected)
      )
    )
  }

  /**
   * Returns the external selected value (`modelSelected ?? selected`).
   *
   * Возвращает внешнее выбранное значение (`modelSelected ?? selected`).
   * @returns selected slide / выбранный слайд
   */
  protected getPropsSelected(): MotionFadeSelectedValue {
    return this.props.modelSelected ?? this.props.selected
  }
}
