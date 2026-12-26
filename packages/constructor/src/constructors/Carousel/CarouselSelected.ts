// ai-none

import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  setRefChanged,
  toNumber
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { CarouselTrack } from './CarouselTrack'
import type { CarouselProps } from './props'
import type { CarouselEmits } from './types'

/** Options accepted by CarouselSelected.set / Параметры метода CarouselSelected.set */
export type CarouselSelectedSetOptions = {
  /** Whether to scroll the track to the new slide / Прокручивать ли дорожку к новому слайду */
  scroll?: boolean
  /** Optional scroll behavior override / Необязательное переопределение поведения прокрутки */
  behavior?: ScrollBehavior
  /** Whether the update originated from manual scrolling / Инициировано ли обновление ручной прокруткой */
  fromScroll?: boolean
}

/**
 * Manages the active 1-based slide index, bounds clamping, loop wrapping,
 * v-model synchronization, and step-based navigation.
 *
 * Управляет активным индексом слайда (начиная с 1), ограничением границ,
 * зацикливанием, синхронизацией v-model и пошаговой навигацией.
 */
export class CarouselSelected extends DesignLifecycleAbstract {
  /** Reactive 1-based active slide index / Реактивный индекс активного слайда (начиная с 1) */
  readonly item: Ref<number> = ref<number>(1)

  /** Whether the component has mounted and DOM slide count can be clamped / Смонтирован ли компонент для ограничения индекса по DOM */
  protected hasMounted: boolean = false

  /**
   * Constructor for CarouselSelected.
   *
   * Конструктор для CarouselSelected.
   * @param props component properties / свойства компонента
   * @param getMaxIndex callback returning maximum reachable 1-based slide index / колбэк максимального достижимого индекса
   * @param getStep callback returning step size for a given direction / колбэк размера шага для направления
   * @param getTotal callback returning total slide count / колбэк общего количества слайдов
   * @param getVisibleCount callback returning visible slide count / колбэк количества видимых слайдов
   * @param model lazy getter for v-model synchronization / ленивый геттер синхронизации v-model
   * @param track lazy getter for track controller / ленивый геттер контроллера дорожки
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly getMaxIndex: () => number,
    protected readonly getStep: (direction: 1 | -1) => number,
    protected readonly getTotal: () => number,
    protected readonly getVisibleCount: () => number,
    protected readonly model?: () => ModelInclude<number>,
    protected readonly track?: () => CarouselTrack,
    protected readonly emits?: ConstrEmit<CarouselEmits>
  ) {
    super()

    this.item.value = this.toIndex(this.props.modelSelected ?? this.props.selected ?? 1)
  }

  /**
   * Returns the current 1-based active slide index.
   *
   * Возвращает текущий активный индекс слайда (начиная с 1).
   * @returns active slide index / активный индекс слайда
   */
  get(): number {
    return this.item.value
  }

  /**
   * Navigates to the specified 1-based slide index, emitting change/model events when changed.
   *
   * Переходит к указанному индексу слайда (начиная с 1), отправляя события change/model при изменении.
   * @param index target slide index / целевой индекс слайда
   * @param options navigation options / параметры перехода
   */
  readonly set = (
    index: number | string,
    options: CarouselSelectedSetOptions = {}
  ): void => {
    const {
      scroll = true,
      behavior,
      fromScroll = false
    } = options
    const previous = this.item.value
    const normalized = this.toIndex(index)
    const changed = setRefChanged(this.item, normalized)

    if (changed) {
      this.emits?.('change', normalized, {
        selected: normalized,
        previous,
        total: this.getTotal(),
        visible: this.getVisibleCount()
      })
      this.model?.().emit(normalized)
    }

    if (scroll && !fromScroll) {
      this.track?.().scrollToSlide(normalized, behavior)
    }
  }

  /**
   * Updates selection state in response to manual scrolling without triggering programmatic scroll.
   *
   * Обновляет состояние выбора при ручной прокрутке без запуска программной прокрутки.
   * @param index detected slide index / определённый индекс слайда
   */
  readonly syncFromScroll = (index: number): void => {
    this.set(index, {
      scroll: false,
      fromScroll: true
    })
  }

  /**
   * Advances forward by the configured step, wrapping to slide 1 when `loop` is enabled.
   *
   * Перемещается вперёд на заданный шаг с зацикливанием на 1 при включённом `loop`.
   */
  readonly next = (): void => {
    const maxIndex = this.getSafeMaxIndex()
    const current = this.item.value

    if (maxIndex <= 1) {
      return
    }

    if (current >= maxIndex) {
      if (this.props.loop) {
        this.set(1)
      }
      return
    }

    const step = Math.max(1, this.getStep(1))
    this.set(Math.min(maxIndex, current + step))
  }

  /**
   * Moves backward by the configured step, wrapping to the last reachable index when `loop` is enabled.
   *
   * Перемещается назад на заданный шаг с зацикливанием на последний индекс при включённом `loop`.
   */
  readonly previous = (): void => {
    const maxIndex = this.getSafeMaxIndex()
    const current = this.item.value

    if (maxIndex <= 1) {
      return
    }

    if (current <= 1) {
      if (this.props.loop) {
        this.set(maxIndex)
      }
      return
    }

    const step = Math.max(1, this.getStep(-1))
    this.set(Math.max(1, current - step))
  }

  /**
   * Navigates to the first slide.
   *
   * Переходит к первому слайду.
   */
  readonly first = (): void => {
    this.set(1)
  }

  /**
   * Navigates to the last reachable slide.
   *
   * Переходит к последнему достижимому слайду.
   */
  readonly last = (): void => {
    this.set(this.getSafeMaxIndex())
  }

  /**
   * Clamps the current index after slide count or layout changes.
   *
   * Ограничивает текущий индекс после изменения количества слайдов или макета.
   */
  readonly clamp = (): void => {
    this.hasMounted = true
    const normalized = this.toIndex(this.item.value)

    if (normalized !== this.item.value) {
      this.set(normalized, { scroll: true, behavior: 'auto' })
    }
  }

  /**
   * Watches external `modelSelected`, `selected`, and total count changes after mount.
   *
   * Отслеживает внешние изменения `modelSelected`, `selected` и общего количества после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelSelected ?? this.props.selected,
        (nextValue) => {
          if (nextValue === undefined) {
            return
          }

          const normalized = this.toIndex(nextValue)
          if (normalized !== this.item.value) {
            this.item.value = normalized
            this.track?.().scrollToSlide(normalized)
          }
        }
      ),
      watch(
        () => this.getTotal(),
        () => {
          this.clamp()
        }
      )
    )
  }

  /**
   * Returns a safe maximum index of at least 1.
   *
   * Возвращает безопасный максимальный индекс не меньше 1.
   * @returns maximum index / максимальный индекс
   */
  protected getSafeMaxIndex(): number {
    const maxIndex = Math.floor(this.getMaxIndex())
    return Number.isFinite(maxIndex) && maxIndex >= 1 ? maxIndex : 1
  }

  /**
   * Converts and clamps an arbitrary index value into `[1, maxIndex]`.
   *
   * Преобразует и ограничивает произвольное значение индекса в диапазон `[1, maxIndex]`.
   * @param index raw index value / исходное значение индекса
   * @returns normalized 1-based slide index / нормализованный индекс слайда
   */
  protected toIndex(index?: number | string): number {
    const numeric = toNumber(index ?? 1)

    if (!Number.isFinite(numeric) || numeric < 1) {
      return 1
    }

    const floored = Math.floor(numeric)

    // In slotted mode before mount, DOM slide count is not yet measured (total === 0).
    // Preserve the requested 1-based index until mount/metrics measurement clamps it.
    if (
      !this.hasMounted
      && this.props.list === undefined
      && this.getTotal() === 0
    ) {
      return floored
    }

    const maxIndex = this.getSafeMaxIndex()
    return Math.min(maxIndex, floored)
  }
}
