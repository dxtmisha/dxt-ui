import { mergeProps, type Ref, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrBind,
  type ConstrClass,
  type DesignName,
  executeFunctionRef,
  getElementId,
  isArray,
  isFilledOrNumber,
  isFunction,
  type RefOrNormalOrFunction,
  render
} from '@dxtmisha/functional'

import { SkeletonInclude, type SkeletonPropsInclude } from '../constructors/Skeleton'

import type { LabelAlternativeSlots, LabelProps, LabelSlots } from '../types/labelTypes'

/**
 * Utility class for connecting and rendering label elements.
 * It manages label states, slots, dynamic translations, and loading skeletons.
 *
 * Утилитарный класс для подключения и рендеринга элементов меток.
 * Управляет состояниями меток, слотами, динамическими переводами и скелетонами загрузки.
 * @template Props label properties type / тип свойств метки
 */
export class LabelInclude<
  Props extends LabelProps & SkeletonPropsInclude = LabelProps & SkeletonPropsInclude
> {
  /**
   * Checks whether a label or slot content is specified.
   *
   * Проверяет, указана ли метка или содержимое слота.
   * @param props input properties / входные свойства
   * @param slots slots dictionary / объект слотов
   * @returns true if label or slot is present / true, если метка или слот присутствуют
   */
  static is(
    props?: LabelProps,
    slots?: LabelSlots | LabelAlternativeSlots
  ): boolean {
    return Boolean(
      isFilledOrNumber(props?.label)
      || (
        slots
        && (
          ('default' in slots && isFunction(slots.default))
          || ('label' in slots && isFunction(slots.label))
        )
      )
    )
  }

  /** Default element identifier / Идентификатор элемента по умолчанию */
  protected readonly elementIdDefault = getElementId()

  /**
   * Returns the `constructorItems` entry that creates LabelInclude only when there is a label or its slot.
   *
   * Возвращает запись `constructorItems`, которая создаёт LabelInclude только при наличии метки или её слота.
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param slots component slots / слоты компонента
   * @param skeleton access to the skeleton dependency / доступ к зависимости скелетона
   * @returns dependency description / описание зависимости
   */
  static getConstrItem(
    props: Readonly<LabelProps>,
    naming: DesignName,
    slots?: LabelSlots | LabelAlternativeSlots,
    skeleton?: () => SkeletonInclude | undefined
  ): {
    item: typeof LabelInclude
    canCreate: () => boolean
    parameters: () => ConstructorParameters<typeof LabelInclude>
  } {
    return {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(props, slots),
      parameters: () => [
        props,
        naming,
        undefined,
        slots,
        undefined,
        undefined,
        undefined,
        skeleton
      ]
    }
  }

  /**
   * Constructor for initializing LabelInclude properties.
   *
   * Конструктор для инициализации свойств LabelInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param classesExtra additional CSS classes / дополнительные CSS-классы
   * @param slots slots dictionary / объект слотов
   * @param elementsExtra callback for extra VNode elements / коллбэк для дополнительных VNode-элементов
   * @param labelReplacing reactive ref for replacing the label text / реактивная ссылка для замены текста метки
   * @param alternativeSlots flag to use alternative slot name / флаг использования альтернативного имени слота
   * @param skeleton optional loading skeleton include / необязательный скелетон загрузки
   * @param tag HTML tag for wrapping element / HTML-тег для оборачивающего элемента
   * @param ignoreLabelIfSlot flag to ignore props.label if slot is provided / флаг игнорирования props.label, если передан слот
   */
  constructor(
    protected readonly props: RefOrNormalOrFunction<Props>,
    protected readonly naming: DesignName,
    protected readonly classesExtra?: ConstrClass,
    protected readonly slots?: LabelSlots | LabelAlternativeSlots,
    protected readonly elementsExtra?: () => VNode[],
    protected readonly labelReplacing?: Ref<string | number | undefined>,
    protected readonly alternativeSlots?: boolean,
    protected readonly skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>,
    protected readonly tag?: RefOrNormalOrFunction<string | undefined>,
    protected readonly ignoreLabelIfSlot?: boolean
  ) {
  }

  /**
   * Identifier for the element.
   *
   * Идентификатор для элемента.
   * @returns unique identifier / уникальный идентификатор
   */
  get id(): string {
    return this.getProps().labelId || this.elementIdDefault
  }

  /**
   * Label presence check.
   *
   * Проверка наличия метки.
   * @returns checking result / результат проверки
   */
  get is(): boolean {
    if (this.hasSlot()) {
      return true
    }

    const label = this.getProps().label

    if (
      isFilledOrNumber(label)
      || isFilledOrNumber(this.labelReplacing?.value)
    ) {
      return true
    }

    return false
  }

  /**
   * Renders the label element with children and properties.
   *
   * Рендерит элемент метки с дочерними элементами и свойствами.
   * @param slotsChildren additional children elements / дополнительные дочерние элементы
   * @param props additional HTML properties / дополнительные HTML-свойства
   * @returns array of rendered virtual nodes / массив отрендеренных виртуальных узлов
   */
  render(
    slotsChildren?: VNodeArrayChildren,
    props: ConstrBind = {}
  ): VNode[] {
    if (!this.is) {
      return []
    }

    const children: VNodeArrayChildren = [
      ...this.initLabel(),
      ...this.initLabelReplacing(),
      ...this.initSlot()
    ]

    if (this.elementsExtra) {
      children.push(...this.elementsExtra())
    }

    if (slotsChildren) {
      children.push(...slotsChildren)
    }

    if (children.length > 0) {
      return [
        render(
          executeFunctionRef(this.tag)?.trim() || 'span',
          mergeProps(
            {
              id: this.id,
              class: this.getClassName()
            },
            props
          ),
          children,
          'label'
        )
      ]
    }

    return []
  }

  /**
   * Checks if the target slot is present.
   *
   * Проверяет наличие целевого слота.
   * @returns checking result / результат проверки
   */
  protected hasSlot(): boolean {
    if (this.slots) {
      if (this.alternativeSlots) {
        return 'label' in this.slots && isFunction(this.slots.label)
      }

      return 'default' in this.slots && isFunction(this.slots.default)
    }

    return false
  }

  /**
   * Resolves the list of class names for the label element.
   *
   * Разрешает список имен классов для элемента метки.
   * @returns resolved CSS classes / разрешенные CSS-классы
   */
  protected getClassName(): ConstrClass {
    const classes: ConstrClass = [this.naming.getSubClass('label')]
    const skeleton = this.getSkeleton()

    if (this.classesExtra) {
      if (isArray(this.classesExtra)) {
        classes.push(...this.classesExtra)
      } else {
        classes.push(this.classesExtra)
      }
    }

    if (skeleton) {
      classes.push(skeleton.classes)
    }

    return classes
  }

  /**
   * Returns properties resolving functions if needed.
   *
   * Возвращает свойства, разрешая функции при необходимости.
   * @returns resolved label properties / разрешенные свойства метки
   */
  protected getProps(): Props {
    return executeFunctionRef(this.props)
  }

  /**
   * Returns the skeleton instance if skeleton mode is active.
   *
   * Возвращает экземпляр скелетона, если режим скелетона активен.
   * @returns skeleton instance or undefined / экземпляр скелетона или undefined
   */
  protected getSkeleton(): SkeletonInclude | undefined {
    if (SkeletonInclude.is(this.getProps())) {
      return executeFunctionRef(this.skeleton)
    }

    return undefined
  }

  /**
   * Resolves the static label text content.
   *
   * Разрешает статический текст метки.
   * @returns array containing the text / массив, содержащий текст
   */
  protected initLabel(): VNodeArrayChildren {
    if (
      this.ignoreLabelIfSlot
      && this.hasSlot()
    ) {
      return []
    }

    const label = this.getProps().label

    if (
      !isFilledOrNumber(this.labelReplacing?.value)
      && isFilledOrNumber(label)
    ) {
      return [label]
    }

    return []
  }

  /**
   * Resolves the dynamic highlighted or replaced label text.
   *
   * Разрешает динамический подсвеченный или замененный текст метки.
   * @returns array with virtual span node / массив с виртуальным узлом span
   * @warning Renders `labelReplacing.value` via `innerHTML` without sanitization. Callers must ensure untrusted HTML is sanitized beforehand. /
   * Рендерит `labelReplacing.value` через `innerHTML` без санитизации. Вызывающий код должен предварительно санитизировать недоверенный HTML.
   */
  protected initLabelReplacing(): VNodeArrayChildren {
    if (
      this.ignoreLabelIfSlot
      && this.hasSlot()
    ) {
      return []
    }

    if (isFilledOrNumber(this.labelReplacing?.value)) {
      return [
        render(
          'span',
          { innerHTML: this.labelReplacing.value },
          undefined,
          'highlight'
        )
      ]
    }

    return []
  }

  /**
   * Resolves the slot content for the label element.
   *
   * Разрешает содержимое слота для элемента метки.
   * @returns array with resolved slot content / массив с разрешенным содержимым слота
   */
  protected initSlot(): VNodeArrayChildren {
    if (this.slots) {
      if (this.alternativeSlots) {
        if ('label' in this.slots && isFunction(this.slots.label)) {
          return [this.slots.label({})]
        }
      } else if ('default' in this.slots && isFunction(this.slots.default)) {
        return [this.slots.default({})]
      }
    }

    return []
  }
}
