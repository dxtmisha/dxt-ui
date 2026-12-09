import { getCurrentInstance, onUpdated, type Ref, ref, watch, type WatchStopHandle } from 'vue'
import {
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrInstance,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ModelInclude } from '../../classes/ModelInclude'

import { MotionAxisElement } from './MotionAxisElement'
import { MotionAxisGo } from './MotionAxisGo'
import { MotionAxisPrevious } from './MotionAxisPrevious'
import { MotionAxisSelected } from './MotionAxisSelected'
import { MotionAxisSlides } from './MotionAxisSlides'
import { MotionAxisStatus } from './MotionAxisStatus'
import { MotionAxisStyles } from './MotionAxisStyles'

import type { MotionAxisSelectedValue } from './basicTypes'
import type { MotionAxisComponents, MotionAxisEmits, MotionAxisSlots } from './types'
import type { MotionAxisProps } from './props'

/** MotionAxis dependency constructors type / Тип конструкторов зависимостей MotionAxis */
export type MotionAxisConstructors = {
  /** Element manager constructor / Конструктор менеджера элементов */
  element: typeof MotionAxisElement
  /** Axis movement and navigation constructor / Конструктор перемещения по осям и навигации */
  go: typeof MotionAxisGo
  /** Model synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<MotionAxisSelectedValue>
  /** Previous slide tracker constructor / Конструктор отслеживания предыдущего слайда */
  previous: typeof MotionAxisPrevious
  /** Selected slide state constructor / Конструктор состояния выбранного слайда */
  selected: typeof MotionAxisSelected
  /** Slides list manager constructor / Конструктор менеджера списка слайдов */
  slides: typeof MotionAxisSlides
  /** Transition status manager constructor / Конструктор менеджера статуса перехода */
  status: typeof MotionAxisStatus
  /** Transition styles coordinator constructor / Конструктор координатора стилей перехода */
  styles: typeof MotionAxisStyles
}

/**
 * Controller class for managing axis-based transition animations (MotionAxis).
 * It orchestrates DOM elements, slides, selection state, and style updates lazily on demand.
 *
 * Класс-контроллер для управления анимациями перехода по осям (MotionAxis).
 * Лениво координирует DOM-элементы, слайды, состояние выбора и обновление стилей по мере необходимости.
 */
export class MotionAxis extends DesignLogicAbstract<
  HTMLDivElement,
  MotionAxisComponents,
  MotionAxisEmits,
  MotionAxisSlots,
  MotionAxisProps,
  MotionAxisConstructors
> {
  /** Active selected prop watcher stop handle / Функция остановки активного наблюдателя свойства selected */
  protected watchStop?: WatchStopHandle

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MotionAxisConstructors> = {
    element: {
      item: MotionAxisElement,
      parameters: () => [
        this.element,
        this.naming
      ]
    },
    go: {
      item: MotionAxisGo,
      parameters: () => [
        this.props,
        () => this.i('slides'),
        () => this.i('status')
      ]
    },
    model: {
      item: ModelInclude<MotionAxisSelectedValue>,
      canCreate: () => Boolean(this.emits),
      parameters: () => [
        'selected',
        this.emits
      ]
    },
    previous: {
      item: MotionAxisPrevious,
      parameters: () => [
        () => this.i('styles')
      ]
    },
    selected: {
      item: MotionAxisSelected,
      parameters: () => [
        this.props,
        () => this.callInstance('model', item => item)
      ]
    },
    slides: {
      item: MotionAxisSlides,
      parameters: () => [
        () => this.i('status'),
        this.slots
      ]
    },
    status: {
      item: MotionAxisStatus,
      parameters: () => [
        this.props,
        () => this.i('element'),
        () => this.i('previous'),
        () => this.i('selected'),
        () => this.i('styles'),
        this.emits
      ]
    },
    styles: {
      item: MotionAxisStyles,
      parameters: () => [
        this.element,
        this.naming,
        () => this.i('selected')
      ]
    }
  }

  /**
   * Constructor for initializing the MotionAxis controller.
   *
   * Конструктор для инициализации контроллера MotionAxis.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MotionAxisProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<MotionAxisComponents, MotionAxisProps>,
    slots?: MotionAxisSlots,
    emits?: ConstrEmit<MotionAxisEmits>,
    constructors?: Partial<MotionAxisConstructors>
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

    if (getCurrentInstance()) {
      onUpdated(() => {
        if (this.hasInstance('slides')) {
          this.i('slides').update()
        }
      })
    }
  }

  /** Reactive version incremented whenever a lazy dependency is instantiated / Реактивная версия, увеличиваемая при создании ленивой зависимости */
  protected readonly instanceVersion = ref(0)

  /**
   * Returns a list of available CSS classes based on the motion configuration without eagerly instantiating helpers.
   *
   * Возвращает список доступных CSS-классов на основе конфигурации движения без преждевременного создания помощников.
   * @returns map of class names to boolean activation / карта имён классов и булевых значений активации
   */
  get classes(): ConstrClassObject {
    void this.instanceVersion.value

    const go = this.hasInstance('go') ? this.i('go') : undefined
    const axis = go ? go.axis.value : this.props.axis
    const direction = go ? go.direction.value : this.props.direction
    const element = Boolean(this.props.animationHeight) && this.hasInstance('element')
      ? this.i('element')
      : undefined

    return {
      [this.naming.getStatusClass('axis', axis)]: Boolean(axis),
      [this.naming.getStatusClass('direction', direction)]: Boolean(direction),
      [this.naming.getStatusClass('start')]: Boolean(element?.getStart()),
      [this.naming.getStatusClass('move')]: Boolean(element?.getMove())
    }
  }

  /**
   * Checking the element for inclusion in the DOM by key without eagerly instantiating transition helpers.
   *
   * Проверка элемента на включение в DOM по ключу без преждевременного создания помощников перехода.
   * @param key element key / ключ элемента
   * @returns true if the element is included in the DOM / true если элемент включен в DOM
   */
  isInDom(key: string): boolean {
    return Boolean(this.props.inDom)
      || this.isInDomSlide(key)
      || this.isSlidePrevious(key)
      || this.isSlidePreparation(key)
      || this.isSlideActive(key)
  }

  /**
   * Checking the element for inclusion in the DOM by key in slide.
   *
   * Проверка элемента на включение в DOM по ключу в слайде.
   * @param key element key / ключ элемента
   * @returns true if the element is included in the DOM / true если элемент включен в DOM
   */
  isInDomSlide(key: string): boolean {
    return Boolean(this.props.inDomSlide?.includes(key))
  }

  /**
   * Checks whether the given slide key is currently active without eagerly creating status.
   *
   * Проверяет, активен ли указанный ключ слайда, без преждевременного создания статуса.
   * @param key slide key / ключ слайда
   * @returns true if slide is active / true если слайд активен
   */
  isSlideActive(key: string): boolean {
    void this.instanceVersion.value

    if (this.hasInstance('status')) {
      return this.i('status').isActive(key)
    }

    return this.getPropsSelected() === key
  }

  /**
   * Checks whether the given slide key is in preparation state without eagerly creating status.
   *
   * Проверяет, находится ли указанный ключ слайда в состоянии подготовки, без преждевременного создания статуса.
   * @param key slide key / ключ слайда
   * @returns true if slide is in preparation / true если слайд готовится
   */
  isSlidePreparation(key: string): boolean {
    void this.instanceVersion.value

    return this.hasInstance('status')
      && this.i('status').isPreparation(key)
  }

  /**
   * Checks whether the given slide key is the outgoing previous slide without eagerly creating previous.
   *
   * Проверяет, является ли указанный ключ слайда уходящим предыдущим слайдом, без преждевременного создания previous.
   * @param key slide key / ключ слайда
   * @returns true if slide is previous / true если слайд предыдущий
   */
  isSlidePrevious(key: string): boolean {
    void this.instanceVersion.value

    return this.hasInstance('previous')
      && this.i('previous').is(key)
  }

  /**
   * Returns a cached dependency or creates it lazily and notifies reactive readers on first creation.
   *
   * Возвращает кэшированную зависимость или создаёт её лениво и уведомляет реактивных подписчиков при первом создании.
   * @param name string key of a dependency constructor / строковый ключ конструктора зависимости
   * @returns cached or newly created dependency instance / кэшированный либо созданный экземпляр зависимости
   */
  override getInstance<K extends keyof MotionAxisConstructors & string>(
    name: K
  ): ConstrInstance<MotionAxisConstructors, K> {
    const hadInstance = this.hasInstance(name)
    const instance = super.getInstance(name)

    if (
      !hadInstance
      && this.hasInstance(name)
    ) {
      this.instanceVersion.value++
    }

    return instance
  }

  /**
   * Resolves the current external selected slide value from props (`modelSelected ?? selected`).
   *
   * Определяет текущее внешнее выбранное значение слайда из свойств (`modelSelected ?? selected`).
   * @returns resolved slide identifier / итоговый идентификатор слайда
   */
  protected getPropsSelected(): MotionAxisSelectedValue {
    return this.props.modelSelected ?? this.props.selected
  }

  /**
   * Updating data based on its status.
   *
   * Обновление данных по его статусу.
   * @param selected incoming selected slide identifier / входящий идентификатор выбранного слайда
   * @param previousSelected previous prop value before update / предыдущее значение свойства до обновления
   */
  protected readonly updateSelected = (
    selected: MotionAxisSelectedValue = this.getPropsSelected(),
    previousSelected?: MotionAxisSelectedValue
  ): void => {
    if (
      !this.hasInstance('selected')
      && previousSelected !== selected
    ) {
      this.i('selected').item.value = previousSelected

      if (!this.hasInstance('status')) {
        this.i('status').active.value = previousSelected
      }
    }

    if (
      !this.i('selected').is(selected)
    ) {
      if (this.props.direction === 'auto') {
        this.i('go').to(selected)
        return
      }

      this.i('status').set(selected)
    }
  }

  /**
   * Starts watching selected and modelSelected prop changes on mount.
   *
   * Запускает отслеживание изменений свойств selected и modelSelected при монтировании.
   */
  protected override readonly onMounted = (): void => {
    this.onUnmounted()

    if (this.hasInstance('selected')) {
      this.updateSelected()
    }

    this.watchStop = watch(
      () => this.getPropsSelected(),
      (value, oldValue) => {
        this.updateSelected(value, oldValue)
      }
    )
  }

  /**
   * Stops active watcher on unmount.
   *
   * Останавливает активный наблюдатель при размонтировании.
   */
  protected override readonly onUnmounted = (): void => {
    this.watchStop?.()
    this.watchStop = undefined
  }
}
