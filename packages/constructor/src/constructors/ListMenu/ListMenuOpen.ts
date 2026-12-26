import { ref, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { WindowEmitOptions } from '../Window'

/**
 * Class for managing the open/close state of the ListMenu component.
 * Keeps internal submenu visibility synchronized with reactive `props.open` updates
 * and window events without locking the menu open after controlled or user closes.
 *
 * Класс для управления состоянием открытия/закрытия компонента ListMenu.
 * Синхронизирует внутреннее состояние видимости подменю с реактивными обновлениями `props.open`
 * и событиями окна, не блокируя меню в открытом состоянии после программного или пользовательского закрытия.
 */
export class ListMenuOpen<T extends { open?: boolean }> extends DesignLifecycleAbstract {
  /**
   * Internal reactive state for menu open/close status.
   *
   * Внутреннее реактивное состояние для статуса открытия/закрытия меню.
   */
  readonly open: Ref<boolean>

  /**
   * Constructor initializes ListMenuOpen with component props.
   *
   * Конструктор инициализирует ListMenuOpen с пропсами компонента.
   * @param props ListMenu component properties / свойства компонента ListMenu
   */
  constructor(
    protected readonly props: Readonly<T>
  ) {
    super()
    this.open = ref<boolean>(Boolean(props.open))
  }

  /**
   * Returns current menu open status.
   *
   * Возвращает текущий статус открытия меню.
   * @returns true if the menu is open / true, если меню открыто
   */
  readonly is = (): boolean => {
    return this.open.value
  }

  /**
   * Updates internal open state from window lifecycle events.
   *
   * Обновляет внутреннее состояние открытия по событиям жизненного цикла окна.
   * @param options window event open payload / полезная нагрузка события открытия окна
   */
  readonly set = ({ open }: Pick<WindowEmitOptions, 'open'>): void => {
    if (this.open.value !== open) {
      this.open.value = open
    }
  }

  /**
   * Setup lifecycle watcher synchronizing `props.open` changes on mount.
   *
   * Настройка наблюдателя жизненного цикла для синхронизации изменений `props.open` при монтировании.
   */
  override readonly onMounted = (): void => {
    this.syncFromProps()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.open,
        (value) => {
          this.open.value = Boolean(value)
        }
      )
    )
  }

  /**
   * Synchronizes internal open state with `props.open` when explicitly provided.
   *
   * Синхронизирует внутреннее состояние открытия с `props.open`, если оно явно задано.
   */
  protected syncFromProps(): void {
    if (this.props.open !== undefined) {
      this.open.value = Boolean(this.props.open)
    }
  }
}
