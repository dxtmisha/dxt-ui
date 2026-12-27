import { computed, type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isString,
  type ListSelectedList
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'
import { SegmentControlInclude } from '../SegmentControl'

import type { CalendarBoardView, CalendarBoardViewsOption } from './basicTypes'
import type { CalendarBoardViewsProps } from './props'
import type {
  CalendarBoardViewsComponents,
  CalendarBoardViewsEmits,
  CalendarBoardViewsSlots
} from './types'

/** Default ordered list of views / Порядок режимов по умолчанию */
const DEFAULT_VIEWS: readonly CalendarBoardView[] = ['day', 'week', 'month', 'year']

/** Visibility flags accepted by resolveViews / Флаги видимости режимов для resolveViews */
export type CalendarBoardViewsVisibilityProps = {
  /** Explicit ordered list of enabled views / Явный упорядоченный список доступных режимов */
  views?: readonly CalendarBoardView[]
  /** Whether to include the Day view / Показывать ли режим «День» */
  showDay?: boolean
  /** Whether to include the Week view / Показывать ли режим «Неделя» */
  showWeek?: boolean
  /** Whether to include the Month view / Показывать ли режим «Месяц» */
  showMonth?: boolean
  /** Whether to include the Year view / Показывать ли режим «Год» */
  showYear?: boolean
}

/** CalendarBoardViews dependency constructors type / Тип конструкторов зависимостей CalendarBoardViews */
export type CalendarBoardViewsConstructors = {
  /** Enabled state helper constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Model value synchronization constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<CalendarBoardView | undefined>
  /** Embedded SegmentControl include constructor / Конструктор встроенного SegmentControl */
  segmentControl: typeof SegmentControlInclude
  /** Text localization helper constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for the standalone CalendarBoardViews mode switcher.
 * Resolves visible views from `views` + individual `showDay`/`showWeek`/`showMonth`/`showYear` toggles
 * and delegates segmented tab rendering to SegmentControlInclude.
 *
 * Класс-оркестратор самостоятельного переключателя режимов CalendarBoardViews.
 * Вычисляет доступные виды из массива `views` и флагов `showDay`/`showWeek`/`showMonth`/`showYear`
 * и делегирует рендеринг в SegmentControlInclude.
 */
export class CalendarBoardViews extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarBoardViewsComponents,
  CalendarBoardViewsEmits,
  CalendarBoardViewsSlots,
  CalendarBoardViewsProps,
  CalendarBoardViewsConstructors
> {
  /**
   * Resolves the deduplicated, ordered list of visible calendar views.
   *
   * Вычисляет дедуплицированный упорядоченный список отображаемых режимов календаря.
   * @param props view list and boolean visibility toggles / список режимов и булевы флаги видимости
   * @returns filtered list of visible views / отфильтрованный список видимых режимов
   */
  static resolveViews(props: Readonly<CalendarBoardViewsVisibilityProps>): CalendarBoardView[] {
    const source = props.views && props.views.length > 0 ? props.views : DEFAULT_VIEWS
    const seen = new Set<CalendarBoardView>()
    const result: CalendarBoardView[] = []

    const visibilityMap: Record<CalendarBoardView, boolean> = {
      day: props.showDay !== false,
      week: props.showWeek !== false,
      month: props.showMonth !== false,
      year: props.showYear !== false
    }

    for (const view of source) {
      if (visibilityMap[view] && !seen.has(view)) {
        seen.add(view)
        result.push(view)
      }
    }

    return result
  }

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarBoardViewsConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    model: {
      item: ModelValueInclude<CalendarBoardView | undefined>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => this.props.modelValue ?? this.props.value),
        () => this.props.readonly
      ]
    },
    segmentControl: {
      item: SegmentControlInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for CalendarBoardViews.
   *
   * Конструктор для CalendarBoardViews.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarBoardViewsProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarBoardViewsComponents, CalendarBoardViewsProps>,
    slots?: CalendarBoardViewsSlots,
    emits?: ConstrEmit<CalendarBoardViewsEmits>,
    constructors?: Partial<CalendarBoardViewsConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /** Resolved list of visible views / Итоговый список видимых режимов */
  readonly views = computed<readonly CalendarBoardView[]>(() => CalendarBoardViews.resolveViews(this.props))

  /** Localized option descriptors passed to SegmentControl / Локализованные элементы списка для SegmentControl */
  readonly options = computed<readonly CalendarBoardViewsOption[]>(() => {
    const text = this.i('text')
    const disabled = Boolean(this.props.disabled)
    const labels: Record<CalendarBoardView, string> = {
      day: text.day ?? 'Day',
      week: text.week ?? 'Week',
      month: text.month ?? 'Month',
      year: text.year ?? 'Year'
    }

    return this.views.value.map(view => ({
      label: labels[view],
      value: view,
      disabled
    }))
  })

  /**
   * WAI-ARIA group attributes for the view-switcher wrapper.
   *
   * WAI-ARIA-атрибуты группы для обёртки переключателя видов.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.i('text').calendar),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
      ...this.i('enabled').aria
    }
  }

  /**
   * Checks whether the view switcher should be rendered.
   *
   * Проверяет, должен ли отображаться переключатель режимов.
   * @returns true if switcher should render / true, если переключатель должен отображаться
   */
  isVisible(): boolean {
    const count = this.views.value.length

    if (count === 0) {
      return false
    }

    if (this.props.hideSingle !== false && count <= 1) {
      return false
    }

    return true
  }

  /**
   * Returns the active selected view falling back to the first visible view.
   *
   * Возвращает текущий выбранный режим или первый доступный видимый режим.
   * @returns active view or undefined / активный режим или undefined
   */
  getValue(): CalendarBoardView | undefined {
    const current = this.i('model').get()
    const available = this.views.value

    if (current && available.includes(current)) {
      return current
    }

    return available[0]
  }

  /**
   * Updates the selected view and emits model, select, and change events.
   *
   * Обновляет выбранный режим и отправляет события модели, select и change.
   * @param view target calendar view / целевой режим календаря
   */
  setValue(view: CalendarBoardView): void {
    const available = this.views.value

    if (!available.includes(view)) {
      return
    }

    const previous = this.getValue()
    this.i('model').set(view)
    this.emits?.('select', view)

    if (previous !== view) {
      this.emits?.('change', view)
    }
  }

  /**
   * Handles SegmentControl selection updates.
   *
   * Обрабатывает обновление выбора из SegmentControl.
   * @param value selected value from SegmentControl / выбранное значение из SegmentControl
   */
  readonly onSelect = (value: ListSelectedList | CalendarBoardView): void => {
    if (!this.i('enabled').isEnabled || !isString(value)) {
      return
    }

    this.setValue(value as CalendarBoardView)
  }
}
