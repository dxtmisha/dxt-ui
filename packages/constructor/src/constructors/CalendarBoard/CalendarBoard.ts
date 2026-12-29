import type { Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'
import { ButtonInclude } from '../Button'
import { CalendarBoardDayInclude } from '../CalendarBoardDay'
import { CalendarBoardMonthInclude } from '../CalendarBoardMonth'
import { CalendarBoardViewsInclude } from '../CalendarBoardViews'
import { CalendarBoardWeekInclude } from '../CalendarBoardWeek'
import {
  CalendarBoardYearInclude,
  type CalendarBoardYearMonthClickPayload
} from '../CalendarBoardYear'
import { CalendarBoardState } from './CalendarBoardState'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardMoreClickPayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardToolbarSlot,
  CalendarBoardView
} from './basicTypes'
import type { CalendarBoardProps } from './props'
import type {
  CalendarBoardComponents,
  CalendarBoardEmits,
  CalendarBoardSlots
} from './types'

/** CalendarBoard dependency constructors type / Тип конструкторов зависимостей CalendarBoard */
export type CalendarBoardConstructors = {
  /** Toolbar navigation button include constructor / Конструктор кнопок навигации */
  button: typeof ButtonInclude
  /** Embedded Day schedule view include constructor / Конструктор встроенного дневного вида */
  day: typeof CalendarBoardDayInclude
  /** Enabled state helper constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Embedded Month view include constructor / Конструктор встроенного вида месяца */
  month: typeof CalendarBoardMonthInclude
  /** Active view and anchor date state manager / Менеджер режима и опорной даты */
  state: typeof CalendarBoardState
  /** Text localization helper constructor / Конструктор локализации текста */
  text: typeof TextInclude
  /** View switcher CalendarBoardViews include constructor / Конструктор переключателя видов CalendarBoardViews */
  views: typeof CalendarBoardViewsInclude
  /** Embedded Week schedule view include constructor / Конструктор встроенного недельного вида */
  week: typeof CalendarBoardWeekInclude
  /** Embedded Year overview include constructor / Конструктор встроенного годового вида */
  year: typeof CalendarBoardYearInclude
}

/**
 * Top-level orchestrator class for the full-page CalendarBoard component.
 * Coordinates toolbar navigation, SegmentControl view switching, and embedded Month, Timeline (Week/Day), and Year views.
 *
 * Главный оркестратор полноразмерного календаря событий CalendarBoard.
 * Координирует панель навигации, переключатель видов SegmentControl и виды Месяц, Неделя/День и Год.
 */
export class CalendarBoard extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarBoardComponents,
  CalendarBoardEmits,
  CalendarBoardSlots,
  CalendarBoardProps,
  CalendarBoardConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarBoardConstructors> = {
    button: {
      item: ButtonInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    day: {
      item: CalendarBoardDayInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    enabled: {
      item: EnabledInclude,
      canCreate: () => Boolean(this.props.disabled || this.props.readonly),
      parameters: () => [this.props]
    },
    month: {
      item: CalendarBoardMonthInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    state: {
      item: CalendarBoardState,
      parameters: () => [
        this.props,
        this.emits,
        this.isMounted
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    views: {
      item: CalendarBoardViewsInclude,
      canCreate: () => !this.slots?.toolbarCenter && this.i('state').views.value.length > 1,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    week: {
      item: CalendarBoardWeekInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    year: {
      item: CalendarBoardYearInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    }
  }

  /**
   * Constructor for CalendarBoard.
   *
   * Конструктор для CalendarBoard.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarBoardProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarBoardComponents, CalendarBoardProps>,
    slots?: CalendarBoardSlots,
    emits?: ConstrEmit<CalendarBoardEmits>,
    constructors?: Partial<CalendarBoardConstructors>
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

  /**
   * WAI-ARIA region attributes for the root calendar board container.
   *
   * WAI-ARIA-атрибуты области для корневого контейнера календаря.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(this.i('text').calendar),
      ...this.callInstance('enabled', item => item.aria)
    }
  }

  /**
   * ARIA attributes for the next period navigation button.
   *
   * ARIA-атрибуты для кнопки перехода на следующий период.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get navigationNextAria(): AriaList {
    return AriaStaticInclude.label(this.i('text').next ?? 'Next')
  }

  /**
   * ARIA attributes for the previous period navigation button.
   *
   * ARIA-атрибуты для кнопки перехода на предыдущий период.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get navigationPreviousAria(): AriaList {
    return AriaStaticInclude.label(this.i('text').previous ?? 'Previous')
  }

  /**
   * ARIA attributes for the jump-to-today navigation button.
   *
   * ARIA-атрибуты для кнопки перехода к сегодняшней дате.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get navigationTodayAria(): AriaList {
    return AriaStaticInclude.label(this.i('text').today ?? 'Today')
  }

  /**
   * WAI-ARIA toolbar attributes for the top toolbar container.
   *
   * WAI-ARIA-атрибуты панели инструментов для верхнего тулбара.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get toolbarAria(): AriaList {
    return AriaStaticInclude.role('toolbar')
  }

  /**
   * Builds the toolbar slot payload shared with #toolbarStart and #toolbarEnd.
   *
   * Формирует данные слотов #toolbarStart и #toolbarEnd.
   * @returns CalendarBoardToolbarSlot payload / данные слота тулбара
   */
  get toolbarSlotData(): CalendarBoardToolbarSlot {
    const state = this.i('state')

    return {
      view: state.getView(),
      viewDate: state.getViewDate(),
      setView: (view: CalendarBoardView) => state.setView(view),
      previous: () => state.previous(),
      next: () => state.next(),
      goToday: () => state.goToday()
    }
  }

  /**
   * Handles CalendarBoardViews selection updates.
   *
   * Обрабатывает переключение режима из CalendarBoardViews.
   * @param value selected view value / выбранный режим
   */
  readonly onViewSelect = (value: CalendarBoardView): void => {
    if (!this.callInstance('enabled', item => item.isEnabled, true)) {
      return
    }

    this.i('state').setView(value)
  }

  /**
   * Forwards dayClick from active view; in Year view drills down to Day view when available.
   *
   * Пробрасывает dayClick из активного вида.
   * @param payload day click payload / данные клика по дню
   */
  readonly onDayClick = (payload: CalendarBoardDayClickPayload): void => {
    this.emits?.('dayClick', payload)
  }

  /**
   * Forwards eventClick from active view.
   *
   * Пробрасывает eventClick из активного вида.
   * @param payload event click payload / данные клика по событию
   */
  readonly onEventClick = (payload: CalendarBoardEventClickPayload): void => {
    this.emits?.('eventClick', payload)
  }

  /**
   * Forwards moreClick from Month view.
   *
   * Пробрасывает moreClick из вида месяца.
   * @param payload more click payload / данные клика по «+N ещё»
   */
  readonly onMoreClick = (payload: CalendarBoardMoreClickPayload): void => {
    this.emits?.('moreClick', payload)
  }

  /**
   * Forwards slotClick from Day/Week timeline view.
   *
   * Пробрасывает slotClick из вида расписания.
   * @param payload slot click payload / данные клика по слоту
   */
  readonly onSlotClick = (payload: CalendarBoardSlotClickPayload): void => {
    this.emits?.('slotClick', payload)
  }

  /**
   * Handles Year view month-title click by drilling into Month view at that month.
   *
   * Обрабатывает клик по названию месяца в годовом виде, переключаясь на этот месяц.
   * @param payload year month click payload / данные клика по месяцу
   */
  readonly onYearMonthClick = (payload: CalendarBoardYearMonthClickPayload): void => {
    const state = this.i('state')
    state.setViewDate(payload.viewDate)

    if (state.views.value.includes('month')) {
      state.setView('month')
    }
  }
}
