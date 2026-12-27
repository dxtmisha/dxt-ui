// ai-none

import { computed, ref, watch, type ComputedRef, type Ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  setRef,
  setRefChanged,
  toNumber,
  toNumberPositive
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { CarouselPaginationProps } from './props'
import type { CarouselPaginationEmits } from './types'

/**
 * Class for managing slide selection, total count, state synchronization, and navigation transitions.
 *
 * Класс для управления выбором слайда, общим количеством элементов, синхронизацией состояния и навигационными переходами.
 */
export class CarouselPaginationSelected extends DesignLifecycleAbstract {
  /**
   * Constructor for CarouselPaginationSelected.
   *
   * Конструктор для CarouselPaginationSelected.
   * @param props input configuration properties / входные конфигурационные свойства
   * @param model getter returning model synchronization manager / функция, возвращающая менеджер синхронизации модели
   * @param emits event emitter callback / функция обратного вызова для генерации событий
   */
  constructor(
    protected readonly props: Readonly<CarouselPaginationProps>,
    protected readonly model?: () => ModelInclude<number>,
    protected readonly emits?: ConstrEmit<CarouselPaginationEmits>
  ) {
    super()

    this.update()
  }

  /** Internal active slide ref synchronized with v-model / Внутренняя ссылка на активный слайд, синхронизированная с v-model */
  readonly item: Ref<number> = ref<number>(1)

  /** Total item count / Общее количество элементов */
  readonly total: ComputedRef<number> = computed(
    () => Math.floor(toNumberPositive(this.props.count))
  )

  /**
   * Returns the current active slide index.
   *
   * Возвращает текущий индекс активного слайда.
   * @returns active slide index / индекс активного слайда
   */
  get(): number {
    return this.item.value
  }

  /**
   * Sets the active slide index and emits relevant events.
   *
   * Устанавливает индекс активного слайда и испускает соответствующие события.
   * @param index slide index / индекс слайда
   */
  readonly set = (index: number | string): void => {
    const normalizedIndex = this.toIndex(index)

    if (setRefChanged(this.item, normalizedIndex)) {
      this.emits?.('change', normalizedIndex)
      this.model?.().emit(normalizedIndex)
    }
  }

  /**
   * Advances to the next slide.
   *
   * Переходит к следующему слайду.
   */
  readonly next = (): void => {
    if (this.item.value < this.total.value) {
      this.set(this.item.value + 1)
    }
  }

  /**
   * Moves to the previous slide.
   *
   * Переходит к предыдущему слайду.
   */
  readonly previous = (): void => {
    if (this.item.value > 1) {
      this.set(this.item.value - 1)
    }
  }

  /**
   * Registers reactive watchers for selection and count props on mount.
   *
   * Регистрирует реактивные наблюдатели для свойств выбора и количества при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.update()
    this.registerWatch(
      watch(
        () => [
          this.props.modelSelected,
          this.props.selected,
          this.props.count
        ],
        () => {
          this.update(true)
        }
      )
    )
  }

  /**
   * Returns the normalized slide index resolved from props or current state.
   *
   * Возвращает нормализованный индекс слайда из свойств или текущего состояния.
   * @returns normalized slide index / нормализованный индекс слайда
   */
  protected getSelected(): number {
    return this.toIndex(
      this.props.modelSelected ?? this.props.selected ?? this.item.value
    )
  }

  /**
   * Updates the internal selected item from props and clamps to total.
   * Emits model/change synchronization when an explicit controlled value was clamped to the valid range.
   *
   * Обновляет внутренний выбранный элемент из свойств с ограничением по total.
   * Отправляет синхронизацию модели/change при поджатии управляемого значения вне диапазона.
   * @param emitOnClamp whether to emit update when controlled prop was clamped / отправлять ли обновление при поджатии управляемого пропа
   */
  protected readonly update = (emitOnClamp: boolean = false): void => {
    const normalized = this.getSelected()
    setRef(this.item, normalized)

    if (emitOnClamp && this.total.value > 0) {
      const controlled = this.props.modelSelected ?? this.props.selected
      if (controlled !== undefined) {
        const numeric = toNumber(controlled)
        if (!Number.isFinite(numeric) || Math.floor(numeric) !== normalized) {
          this.emits?.('change', normalized)
          this.model?.().emit(normalized)
        }
      }
    }
  }

  /**
   * Converts and clamps the slide index to a valid range.
   *
   * Преобразует и ограничивает индекс слайда допустимым диапазоном.
   * @param index slide index / индекс слайда
   * @returns normalized slide index / нормализованный индекс слайда
   */
  protected toIndex(index?: number | string): number {
    const totalCount = this.total.value

    if (totalCount > 0) {
      const rawValue = toNumber(index ?? 1)

      if (Number.isFinite(rawValue) && rawValue >= 1) {
        return Math.min(totalCount, Math.floor(rawValue))
      }
    }

    return 1
  }
}
