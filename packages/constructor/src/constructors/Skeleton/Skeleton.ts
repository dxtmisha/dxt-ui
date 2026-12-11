import {
  computed,
  type ComputedRef,
  getCurrentInstance,
  inject,
  provide,
  type Ref
} from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SkeletonVisible } from './SkeletonVisible'
import { SKELETON_NAME_STATUS } from './const'

import type { AriaList } from '../../types/ariaTypes'
import type { SkeletonClassesList } from './basicTypes'
import type { SkeletonProps } from './props'
import type {
  SkeletonComponents,
  SkeletonEmits,
  SkeletonSlots
} from './types'

/** Skeleton dependency constructors type / Тип конструкторов зависимостей Skeleton */
export type SkeletonConstructors = {
  /** Delayed visibility state manager constructor / Конструктор менеджера отложенной видимости */
  visible: typeof SkeletonVisible
}

/**
 * Class for managing the Skeleton component logic.
 * It coordinates reactive loading states via parent-child provider injection and resolves CSS class lists.
 *
 * Класс для управления логикой компонента Skeleton.
 * Координирует реактивные состояния загрузки через внедрение провайдера между родителем и потомком и разрешает списки классов CSS.
 */
export class Skeleton extends DesignLogicAbstract<
  HTMLDivElement,
  SkeletonComponents,
  SkeletonEmits,
  SkeletonSlots,
  SkeletonProps,
  SkeletonConstructors
> {
  /**
   * Returns the list of available classes.
   *
   * Возвращает список доступных классов.
   * @param className class name / название класса
   * @returns list of available classes / список доступных классов
   */
  static getClassesList(className: string): SkeletonClassesList {
    return {
      classText: `${className}__text`,
      classTextVariant: `${className}__textVariant`,
      classBackground: `${className}__background`,
      classBackgroundAfter: `${className}__backgroundAfter`,
      classBackgroundBefore: `${className}__backgroundBefore`,
      classBackgroundVariant: `${className}__backgroundVariant`,
      classBorder: `${className}__border`,
      classBorderVariant: `${className}__borderVariant`,
      classNone: `${className}__none`
    }
  }

  /**
   * Returns a list of available classes by design name.
   *
   * Возвращает список доступных классов по названию дизайна.
   * @param design design name / название дизайна
   * @returns list of available classes / список доступных классов
   */
  static getClassesListByDesign(design: string): SkeletonClassesList {
    return this.getClassesList(`${design}-skeleton`)
  }

  /** List of available classes for the skeleton / Список доступных классов для скелетона */
  readonly classesSkeleton: SkeletonClassesList

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SkeletonConstructors> = {
    visible: {
      item: SkeletonVisible,
      parameters: () => [
        this.props,
        this.isActive
      ],
      canCreate: () => this.isActive(),
      conditions: () => this.isActive()
    }
  }

  /** Reactive computed status of the parent skeleton / Реактивный вычисляемый статус родительского скелетона */
  protected readonly status?: ComputedRef<boolean>

  /**
   * Constructor for initializing Skeleton logic.
   *
   * Конструктор для инициализации логики Skeleton.
   * @param props input properties / входные свойства
   * @param element root element reference / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slot registry / реестр именованных слотов
   * @param emits component event emitter / функция событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<SkeletonProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<SkeletonComponents, SkeletonProps>,
    slots?: SkeletonSlots,
    emits?: ConstrEmit<SkeletonEmits>,
    constructors?: Partial<SkeletonConstructors>,
    hasLifecycle: boolean = true
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )

    this.classesSkeleton = Skeleton.getClassesList(this.naming.getName())

    if (getCurrentInstance()) {
      this.status = inject<ComputedRef<boolean> | undefined>(SKELETON_NAME_STATUS, undefined)
      provide(SKELETON_NAME_STATUS, computed<boolean>(() => this.isVisible()))
    }
  }

  /**
   * List of ARIA attributes for the skeleton element.
   *
   * Список ARIA-атрибутов для элемента скелетона.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.busy(this.isActive() || this.isVisible())
  }

  /**
   * Computed bindings for the skeleton element.
   *
   * Вычисляемые привязки для элемента скелетона.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    if (this.isInvisible()) {
      return {
        inert: true,
        ...this.aria
      }
    }

    return this.aria
  }

  /**
   * Returns classes for the element.
   *
   * Возвращает классы для элемента.
   * @returns list of computed classes / список вычисленных классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('active')]: this.isActive(),
      [this.naming.getStatusClass('visible')]: this.isVisible(),
      [this.naming.getStatusClass('invisible')]: this.isInvisible()
    }
  }

  /**
   * Checks if the loading mode is enabled.
   *
   * Проверяет, включен ли режим загрузки.
   * @returns status of the loading mode / статус режима загрузки
   */
  readonly isActive = (): boolean => SkeletonVisible.is(this.props, this.status?.value)

  /**
   * Checks if the invisible mode is enabled.
   *
   * Проверяет, включен ли режим невидимости.
   * @returns status of the invisible mode / статус режима невидимости
   */
  isInvisible(): boolean {
    return Boolean(
      this.props.invisible
      && (this.isActive() || this.isVisible())
    )
  }

  /**
   * Checks whether the skeleton visibility state is currently active.
   *
   * Проверяет, активно ли текущее состояние видимости скелетона.
   * @returns visible state / состояние видимости
   */
  protected isVisible(): boolean {
    return this.callInstanceBoolean('visible', item => item.visible.value)
  }
}
