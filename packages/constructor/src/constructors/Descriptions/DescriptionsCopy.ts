import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  isNull,
  writeClipboardData
} from '@dxtmisha/functional'

import type { DescriptionsItem } from './basicTypes'
import type { DescriptionsEmits } from './types'

/** Duration in milliseconds that the copied indicator stays active / Длительность отображения статуса «Скопировано» в мс */
const COPY_RESET_DELAY = 1800

/**
 * Manages clipboard copy operations and temporary copied feedback timer for Descriptions.
 *
 * Управляет копированием в буфер обмена и таймером индикации «Скопировано» для Descriptions.
 */
export class DescriptionsCopy extends DesignLifecycleDelayAbstract {
  /** Unmounted flag preventing state updates and leaked timers after unmount / Флаг размонтирования для защиты от обновлений и утечек таймеров после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly emits?: ConstrEmit<DescriptionsEmits>
  ) {
    super()
  }

  /** Identifier of the most recently copied item / Идентификатор последней скопированной записи */
  readonly copiedKey = ref<string | number | undefined>(undefined)

  /**
   * Checks whether the given item key is currently marked as copied.
   *
   * Проверяет, отмечена ли запись с указанным ключом как скопированная.
   * @param key item key / ключ записи
   * @returns true if copied / true, если скопирована
   */
  isCopied(key: string | number): boolean {
    return this.copiedKey.value === key
  }

  /**
   * Copies an item value to the clipboard and activates temporary feedback.
   *
   * Копирует значение записи в буфер обмена и включает временную индикацию.
   * @param key item key / ключ записи
   * @param item entry data / данные записи
   * @returns promise resolved after the copy attempt completes / промис, завершающийся после попытки копирования
   */
  async copy(key: string | number, item: DescriptionsItem): Promise<void> {
    if (this.unmounted || isNull(item.value)) {
      return
    }

    const text = String(item.value)

    if (await writeClipboardData(text) && !this.unmounted) {
      this.copiedKey.value = key
      this.emits?.('copy', text, item)
      this.startTimeout(() => {
        if (!this.unmounted && this.copiedKey.value === key) {
          this.copiedKey.value = undefined
        }
      }, COPY_RESET_DELAY, 'copied')
    }
  }

  /**
   * Resets the unmounted guard on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Marks the instance as unmounted to block stale async updates.
   *
   * Помечает экземпляр как размонтированный для блокировки устаревших асинхронных обновлений.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
  }
}
