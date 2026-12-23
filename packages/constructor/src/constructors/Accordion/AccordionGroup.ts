import { watch } from 'vue'
import { DesignLifecycleAbstract, ServerStorage } from '@dxtmisha/functional'

import type { AccordionOpen } from './AccordionOpen'
import type { AccordionProps } from './props'

/** Type for request-isolated accordion group map / Тип изолированной для запроса карты групп аккордеона */
type AccordionGroupMap = Map<string, Set<AccordionGroup>>

/**
 * Returns the SSR-safe group registry map.
 *
 * Возвращает SSR-безопасную карту реестра групп.
 * @returns group map / карта групп
 */
function getGroupMap(): AccordionGroupMap {
  return ServerStorage.get('dxt:accordion-groups', () => new Map<string, Set<AccordionGroup>>())
}

/**
 * Class managing mutually exclusive auto-closing groups for Accordion components.
 *
 * Класс управления группами взаимоисключающего авто-закрытия для компонентов Accordion.
 */
export class AccordionGroup extends DesignLifecycleAbstract {
  /** Currently registered group name / Имя текущей зарегистрированной группы */
  protected registeredGroup?: string

  /**
   * Constructor for initializing AccordionGroup.
   *
   * Конструктор для инициализации AccordionGroup.
   * @param props component properties / свойства компонента
   * @param open open state manager getter / геттер менеджера состояния открытия
   */
  constructor(
    protected readonly props: Readonly<AccordionProps>,
    protected readonly open: () => AccordionOpen
  ) {
    super()
  }

  /**
   * Checks whether the accordion belongs to a non-empty group.
   *
   * Проверяет, принадлежит ли аккордеон к непустой группе.
   * @param props component properties / свойства компонента
   * @returns true if group is set / true, если группа задана
   */
  static is(props: Readonly<AccordionProps>): boolean {
    return Boolean(props.group?.trim())
  }

  /**
   * Setup group registration and lifecycle watchers on mount.
   *
   * Настройка регистрации в группе и наблюдателей жизненного цикла при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(() => this.props.group, group => this.setGroup(group)),
      watch(this.open().open, (isOpen) => {
        if (isOpen) {
          this.closeOthers()
        }
      })
    )
    this.setGroup(this.props.group)
  }

  /**
   * Cleanup group registration and lifecycle watchers on unmount.
   *
   * Очистка регистрации в группе и наблюдателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unregister()
    this.stopAll()
  }

  /**
   * Closes all other open accordions registered in the same group.
   *
   * Закрывает все остальные открытые аккордеоны в той же группе.
   */
  closeOthers(): void {
    if (!this.registeredGroup) {
      return
    }

    const groupSet = getGroupMap().get(this.registeredGroup)

    if (!groupSet) {
      return
    }

    for (const item of groupSet) {
      if (item !== this && item.open().open.value) {
        item.open().sync(false)
      }
    }
  }

  /**
   * Registers this instance under the given group name, unregistering from the previous one.
   * An already open instance closes the other open accordions of the new group.
   *
   * Регистрирует текущий экземпляр в указанной группе, удаляя его из предыдущей.
   * Уже открытый экземпляр закрывает остальные открытые аккордеоны новой группы.
   * @param group target group name / целевое имя группы
   */
  protected setGroup(group?: string): void {
    const normalizedGroup = group?.trim() || undefined

    if (this.registeredGroup === normalizedGroup) {
      return
    }

    this.unregister()

    if (normalizedGroup) {
      const groupMap = getGroupMap()
      let groupSet = groupMap.get(normalizedGroup)

      if (!groupSet) {
        groupSet = new Set<AccordionGroup>()
        groupMap.set(normalizedGroup, groupSet)
      }

      groupSet.add(this)
      this.registeredGroup = normalizedGroup

      if (this.open().open.value) {
        this.closeOthers()
      }
    }
  }

  /**
   * Unregisters this instance from its current group and removes empty sets.
   *
   * Удаляет текущий экземпляр из текущей группы и очищает пустые наборы.
   */
  protected unregister(): void {
    if (!this.registeredGroup) {
      return
    }

    const groupMap = getGroupMap()
    const groupSet = groupMap.get(this.registeredGroup)

    if (groupSet) {
      groupSet.delete(this)

      if (groupSet.size === 0) {
        groupMap.delete(this.registeredGroup)
      }
    }

    this.registeredGroup = undefined
  }
}
