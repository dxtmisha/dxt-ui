import { computed } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isDomRuntime,
  isMetaKey,
  isRtl
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import { StepsState } from './StepsState'

import type { AriaList } from '../../types/ariaTypes'
import type { IconValue } from '../Icon'
import type { StepsItem, StepsSlotData, StepsStatus } from './basicTypes'
import type { StepsProps } from './props'
import type { StepsComponents, StepsEmits, StepsSlots } from './types'

/** Steps dependency constructors type / Тип конструкторов зависимостей Steps */
export type StepsConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Model value synchronizer constructor / Конструктор синхронизации модели */
  model: typeof ModelValueInclude<number>
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Step state manager constructor / Конструктор состояния шагов */
  state: typeof StepsState
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Steps orchestrator class for multi-step checkout flows and progress wizards.
 *
 * Класс-оркестратор Steps для пошагового оформления заказа и мастеров.
 */
export class Steps extends DesignLogicAbstract<
  HTMLElement,
  StepsComponents,
  StepsEmits,
  StepsSlots,
  StepsProps,
  StepsConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<StepsConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    model: {
      item: ModelValueInclude<number>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => {
          const raw = this.props.modelValue ?? this.props.value
          return raw !== undefined && Number.isFinite(raw) ? Math.floor(raw) : undefined
        }),
        () => this.props.readonly
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    state: {
      item: StepsState,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * ARIA attributes for the root navigation landmark.
   *
   * ARIA-атрибуты для корневой навигационной области.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').navigation)
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return this.aria
  }

  /**
   * Builds ARIA attributes for a step list item.
   *
   * Формирует ARIA-атрибуты для элемента списка шагов.
   * @param index step index / индекс шага
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  getItemAria(index: number): AriaList {
    const state = this.i('state')
    const status = state.getItemStatus(index)

    return {
      ...(state.isActive(index) ? AriaStaticInclude.current('step') : {}),
      ...(status === 'error' ? AriaStaticInclude.invalid(true) : {})
    }
  }

  /**
   * Builds bindings for an individual step trigger button.
   *
   * Формирует привязки для кнопки шага.
   * @param index step index / индекс шага
   * @returns button bindings / привязки кнопки
   */
  getItemButtonBinds(index: number): ConstrBind {
    const state = this.i('state')
    const enabled = this.i('enabled')
    const isLinearBlocked = Boolean(this.props.linear && index > state.getCurrent())
    const isButtonDisabled = state.isItemDisabled(index) || isLinearBlocked
    const isReadonlyBlocked = enabled.isReadonly && !isButtonDisabled

    return {
      type: 'button',
      disabled: isButtonDisabled,
      ...(isReadonlyBlocked ? AriaStaticInclude.disabled(true) : {}),
      onClick: () => state.select(index),
      onKeydown: (event: KeyboardEvent) => this.onKeydown(event, index)
    }
  }

  /**
   * Builds dynamic classes for a step list item.
   *
   * Формирует динамические классы для элемента шага.
   * @param index step index / индекс шага
   * @returns class object / объект классов
   */
  getItemClasses(index: number): ConstrClassObject {
    const state = this.i('state')
    const status = state.getItemStatus(index)

    return {
      [this.naming.getStatusClass('status', status)]: true,
      [this.naming.getStatusClass('active')]: state.isActive(index),
      [this.naming.getStatusClass('disabled')]: state.isItemDisabled(index),
      [this.naming.getStatusClass('clickable')]: state.isItemClickable(index)
    }
  }

  /**
   * Resolves the icon to display inside a step indicator, or undefined to show its number.
   *
   * Возвращает иконку для индикатора шага или undefined, чтобы показать номер.
   * @param item step item / элемент шага
   * @param index step index / индекс шага
   * @returns icon value or undefined / значение иконки или undefined
   */
  getItemIcon(item: StepsItem, index: number): IconValue | undefined {
    if (this.props.dot) {
      return undefined
    }

    if (item.icon) {
      return item.icon
    }

    const status = this.i('state').getItemStatus(index)

    if (status === 'finish') {
      return this.props.iconFinish
    }

    if (status === 'error') {
      return this.props.iconError
    }

    return undefined
  }

  /**
   * Resolves localized screen-reader status text for completed or error steps.
   *
   * Возвращает локализованный текст статуса для программ чтения с экрана для завершённых шагов и ошибок.
   * @param status resolved step status / итоговый статус шага
   * @returns localized status text or undefined / локализованный текст статуса или undefined
   */
  getItemStatusText(status: StepsStatus): string | undefined {
    if (status === 'error') {
      return this.i('text').error
    }

    if (status === 'finish') {
      return this.i('text').completed
    }

    return undefined
  }

  /**
   * Returns a specific skeleton utility class when skeleton mode is enabled.
   *
   * Возвращает указанный служебный класс скелетона при активном режиме скелетона.
   * @param type skeleton class key / ключ класса скелетона
   * @returns classes object / объект классов
   */
  getSkeletonClass(type: keyof SkeletonClassesList): ConstrClassObject {
    return this.callInstance(
      'skeleton',
      item => (this.props.isSkeleton ? { [item.classesSkeleton[type]]: true } : {}),
      {}
    )
  }

  /**
   * Builds slot context data for a step.
   *
   * Формирует контекст слота для шага.
   * @param item step item / элемент шага
   * @param index step index / индекс шага
   * @returns slot data object / объект данных слота
   */
  getSlotData(item: StepsItem, index: number): StepsSlotData {
    const state = this.i('state')
    const status = state.getItemStatus(index)

    return {
      index,
      item,
      status,
      active: state.isActive(index),
      completed: status === 'finish',
      disabled: state.isItemDisabled(index),
      clickable: state.isItemClickable(index),
      select: () => state.select(index)
    }
  }

  /**
   * Finds the first or last clickable step index within available items.
   *
   * Находит индекс первого или последнего доступного для клика шага.
   * @param fromEnd search backwards from the last item / искать с конца списка
   * @returns clickable step index or undefined / индекс доступного шага или undefined
   */
  protected getEdgeClickableIndex(fromEnd: boolean): number | undefined {
    const state = this.i('state')
    const length = state.getItems().length

    if (fromEnd) {
      for (let candidate = length - 1; candidate >= 0; candidate--) {
        if (state.isItemClickable(candidate)) {
          return candidate
        }
      }
    } else {
      for (let candidate = 0; candidate < length; candidate++) {
        if (state.isItemClickable(candidate)) {
          return candidate
        }
      }
    }

    return undefined
  }

  /**
   * Finds the next clickable step index in the given direction, skipping disabled and non-clickable steps.
   *
   * Находит индекс следующего доступного для клика шага в заданном направлении, пропуская отключённые и недоступные шаги.
   * @param index current step index / текущий индекс шага
   * @param step direction offset (+1 or -1) / смещение направления (+1 или -1)
   * @returns next clickable step index or undefined / следующий доступный индекс шага или undefined
   */
  protected getNextClickableIndex(index: number, step: 1 | -1): number | undefined {
    const state = this.i('state')
    const length = state.getItems().length

    for (
      let candidate = index + step;
      candidate >= 0 && candidate < length;
      candidate += step
    ) {
      if (state.isItemClickable(candidate)) {
        return candidate
      }
    }

    return undefined
  }

  /**
   * Handles keyboard navigation between clickable steps.
   *
   * Обрабатывает клавиатурную навигацию между доступными шагами.
   * @param event keyboard event / событие клавиатуры
   * @param index current focused step index / индекс текущего шага
   */
  protected onKeydown(event: KeyboardEvent, index: number): void {
    const state = this.i('state')
    const items = state.getItems()

    if (
      event.isComposing
      || isMetaKey(event)
      || items.length === 0
      || !this.props.clickable
    ) {
      return
    }

    const isRightToLeft = isRtl(this.element.value)
    let targetIndex: number | undefined

    switch (event.key) {
      case 'ArrowRight':
        targetIndex = this.getNextClickableIndex(index, isRightToLeft ? -1 : 1)
        break
      case 'ArrowLeft':
        targetIndex = this.getNextClickableIndex(index, isRightToLeft ? 1 : -1)
        break
      case 'ArrowDown':
        targetIndex = this.getNextClickableIndex(index, 1)
        break
      case 'ArrowUp':
        targetIndex = this.getNextClickableIndex(index, -1)
        break
      case 'Home':
        targetIndex = this.getEdgeClickableIndex(false)
        break
      case 'End':
        targetIndex = this.getEdgeClickableIndex(true)
        break
      default:
        return
    }

    if (targetIndex === undefined || targetIndex === index) {
      return
    }

    event.preventDefault()
    state.select(targetIndex)

    if (isDomRuntime() && this.element.value) {
      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>(
        `button.${this.naming.getSubClass('button')}`
      )
      buttons[targetIndex]?.focus()
    }
  }
}
