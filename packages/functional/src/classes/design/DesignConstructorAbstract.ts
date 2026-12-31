import {
  computed,
  type ComputedRef,
  normalizeClass,
  normalizeStyle,
  renderSlot,
  shallowRef,
  type Slots,
  useAttrs,
  useSlots,
  type VNode
} from 'vue'
import { isFilled, isFunction } from '@dxtmisha/functional-basic'

import { DesignComponents } from './DesignComponents'
import type { DesignLogicAbstract } from './DesignLogicAbstract'
import { DesignName } from './DesignName'

import type {
  ConstrBind,
  ConstrClasses,
  ConstrComponent,
  ConstrEmit,
  ConstrExpose,
  ConstrItem,
  ConstrOptions,
  ConstrStyles
} from '../../types/constructorTypes'

/**
 * Abstract Vue rendering constructor combining naming, a root element ref, optional connected components, attrs, slots, exposed data, and computed class/style composition. Instantiate a concrete subclass during component `setup()`.
 *
 * Абстрактный конструктор рендеринга Vue: объединяет именование, ссылку на корневой элемент, подключённые компоненты, атрибуты, слоты, экспортируемые данные и вычисляемые классы/стили. Создавайте конкретный подкласс в `setup()` компонента.
 */
export abstract class DesignConstructorAbstract<
  E extends Element = Element,
  COMP extends ConstrComponent = ConstrComponent,
  EMITS extends ConstrItem = ConstrItem,
  EXPOSE extends ConstrItem = ConstrItem,
  SLOTS extends ConstrItem = ConstrItem,
  CLASSES extends ConstrClasses = ConstrClasses,
  P extends ConstrItem = ConstrItem
> {
  /** Component naming helper / Помощник именования компонента */
  protected readonly naming: DesignName
  /** Root DOM element reference / Реактивная ссылка на корневой DOM-элемент */
  protected readonly element = shallowRef<E | undefined>()

  /** Connected design subcomponents / Подключенные подкомпоненты дизайна */
  protected readonly components?: DesignComponents<COMP, P>
  /** Emit handlers / Обработчики emit */
  protected readonly emits?: ConstrEmit<EMITS>

  /** Additional attributes / Дополнительные атрибуты */
  protected readonly attrs?: ConstrItem
  /** Named slots / Именованные слоты */
  protected readonly slots?: SLOTS

  /**
   * Initializes DesignConstructorAbstract with the supplied configuration.
   *
   * Инициализирует DesignConstructorAbstract с переданными настройками.
   * @param name Component, dependency, slot or route name according to the method. / Имя компонента, зависимости, слота или маршрута согласно методу.
   * @param props Input properties. / Входные свойства.
   * @param options Configuration options. / Параметры настройки.
   */
  protected constructor(
    name: string,
    protected readonly props: Readonly<P>,
    protected readonly options?: ConstrOptions<COMP, EMITS, P>
  ) {
    this.naming = new DesignName(name)

    if (isFilled(options?.components)) {
      this.components = new DesignComponents(options.components, options.compMod)
    }

    this.emits = options?.emits

    this.attrs = useAttrs()
    this.slots = useSlots() as SLOTS
  }

  /** Final computed list of classes / Итоговый вычисляемый список классов */
  protected readonly classes?: ComputedRef<CLASSES> = computed(() => this.updateClasses())

  /** Final computed list of styles / Итоговый вычисляемый список стилей */
  protected readonly styles?: ComputedRef<ConstrStyles> = computed(() => this.updateStyles())

  /**
   * Returns a new attribute object without `class` and `style`.
   *
   * Возвращает новый объект атрибутов без `class` и `style`.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  getAttrs(): ConstrItem {
    const { class: _class, style: _style, ...attrs } = this.attrs ?? {}

    return attrs
  }

  /**
   * Returns a sub-element key and its current computed class entry.
   *
   * Возвращает ключ подэлемента и его текущее вычисляемое значение класса.
   * @param name Sub-element class-map key. / Ключ подэлемента в карте классов.
   * @returns Object containing the key and computed class entry. / Объект с ключом и вычисляемым значением класса.
   */
  getKeyClass<K extends keyof CLASSES>(name: K & string): {
    key: K & string
    class: CLASSES[K & string] | undefined
  } {
    return {
      key: name,
      class: this.classes?.value?.[name]
    }
  }

  /**
   * Returns this constructor’s `DesignName` instance.
   *
   * Возвращает экземпляр `DesignName` этого конструктора.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  getNaming(): DesignName {
    return this.naming
  }

  /**
   * Combines `initExpose()` data with the root ref under `elementHtml`.
   *
   * Объединяет данные `initExpose()` со ссылкой на корень `elementHtml`.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  expose(): ConstrExpose<E, EXPOSE> {
    return {
      ...this.initExpose(),
      elementHtml: this.element
    } as ConstrExpose<E, EXPOSE>
  }

  /**
   * Returns a render function delegating VNode tree construction to `initRender()`.
   *
   * Возвращает функцию рендеринга, делегирующую построение дерева VNode методу `initRender()`.
   * @returns Render function for Vue `setup()` or `defineRender()`. / Функция рендеринга для `setup()` или `defineRender()` Vue.
   */
  render(): () => VNode | VNode[] | undefined {
    return () => this.initRender()
  }

  /**
   * Creates the supplied logic class with the current design context.
   *
   * Создаёт экземпляр переданного класса логики с текущим контекстом дизайна.
   * @param ItemConstructor logic class, including a caller-provided replacement / класс логики, в том числе переданный для подмены
   * @returns logic instance / экземпляр логики
   */
  protected createLogic<Logic>(
    ItemConstructor: new (...parameters: ConstructorParameters<
      typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>
    >) => Logic
  ): Logic {
    return new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Collects root bindings for use at the desired position in mergeProps.
   *
   * Собирает привязки корневого элемента для передачи в нужной позиции mergeProps.
   * @param includeRef whether to include the root element reference / включать ли ссылку на корневой элемент
   * @returns current classes, styles and optional root reference / текущие классы, стили и необязательная ссылка на корень
   */
  protected getRootBindings(includeRef: boolean = true): ConstrBind {
    const bindings: ConstrBind = {}

    if (includeRef) {
      bindings.ref = this.element
    }

    bindings.class = this.classes?.value.main
    bindings.style = this.styles?.value

    return bindings
  }

  /**
   * Implement in a subclass to return the logic class map before merging.
   *
   * Реализуйте в подклассе для получения карты классов логики перед объединением.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  protected abstract initClasses(): Partial<CLASSES>

  /**
   * Override to expose component-specific properties and methods. The root reference is added by expose().
   *
   * Переопределите для публикации свойств и методов компонента. Ссылку на корень добавляет expose().
   * @returns empty component API by default / по умолчанию пустой API компонента
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Implement the VNode tree. The result may be one node, an array, or `undefined`.
   *
   * Реализуйте дерево VNode. Результат — один узел, массив или `undefined`.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  protected abstract initRender(): VNode | VNode[] | undefined

  /**
   * Renders a named slot as a keyed fragment and optionally appends that fragment to `children`. Missing slots return `undefined` without modifying the array.
   *
   * Рендерит именованный слот как фрагмент с ключом и при необходимости добавляет фрагмент в `children`. Отсутствующий слот возвращает `undefined`, не меняя массив.
   * @param name Named slot key. / Ключ именованного слота.
   * @param children Child content or an optional VNode accumulator. / Дочернее содержимое либо необязательный массив VNode.
   * @param props Scoped-slot properties; defaults to an empty object. / Свойства scoped-слота; по умолчанию пустой объект.
   * @returns The requested value or object as declared in the signature. / Запрошенное значение либо объект согласно сигнатуре.
   */
  protected initSlot<K extends keyof SLOTS>(
    name: K,
    children?: VNode[],
    props: ConstrItem = {}
  ): VNode | undefined {
    if (isFunction(this.slots?.[name])) {
      const slot = renderSlot(this.slots as Slots, String(name), props)

      if (children) {
        children.push(slot)
      }

      return slot
    }

    return undefined
  }

  /**
   * Override to supply local styles before options and external attributes are applied.
   *
   * Переопределите для задания локальных стилей до применения опций и внешних атрибутов.
   * @returns empty local styles by default / по умолчанию пустые локальные стили
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Updating data about classes by merging constructor, options, and attribute classes.
   *
   * Обновление данных о классах путем объединения классов конструктора, опций и атрибутов.
   * @returns updated classes / обновленные классы
   */
  private updateClasses(): CLASSES {
    const classes = this.initClasses()
    const classesProps = this.options?.classes?.value

    return {
      ...classes,
      ...classesProps,
      main: normalizeClass([
        classes?.main,
        classesProps?.main,
        this.attrs?.class
      ])
    } as CLASSES
  }

  /**
   * Merges constructor, option, and external attribute styles.
   *
   * Объединяет стили конструктора, опций и внешних атрибутов.
   * @returns updated styles / обновленные стили
   */
  private updateStyles(): ConstrStyles {
    return normalizeStyle([
      this.initStyles(),
      this.options?.styles?.value,
      this.attrs?.style
    ]) as ConstrStyles
  }
}
