import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { Field } from './Field'
import { FieldElement } from './FieldElement'
import { FieldIcons } from './FieldIcons'

import type { FieldPropsBasic } from './props'
import type {
  FieldClasses,
  FieldComponents,
  FieldEmits,
  FieldExpose,
  FieldSlots
} from './types'

/**
 * FieldDesign class handles the rendering and style structure of the Field component.
 * It ties together structural layout, design tokens, sub-components, and active state styles.
 *
 * Класс FieldDesign управляет рендерингом и структурой стилей компонента Field.
 * Объединяет структурную разметку, токены дизайна, субкомпоненты и стили активного состояния.
 */
export class FieldDesign<
  COMP extends FieldComponents,
  EXPOSE extends FieldExpose,
  CLASSES extends FieldClasses,
  P extends FieldPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    FieldEmits,
    EXPOSE,
    FieldSlots,
    CLASSES,
    P
  > {
  /** Instance of the Field logic controller / Экземпляр контроллера логики поля */
  protected readonly item: Field

  /**
   * Constructor for creating the Field design renderer.
   *
   * Конструктор для создания рендерера дизайна Field.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor class for working with the item / класс для работы с элементом
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FieldEmits, P>,
    ItemConstructor: typeof Field = Field
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Generates body element as VNode array.
   *
   * Генерирует тело элемента в виде массива VNode.
   * @returns body virtual nodes / виртуальные узлы тела
   */
  readonly renderBody = (): VNode[] => {
    const children: VNode[] = []

    this.initSlot('default', children, this.item.control)
    children.push(
      this.renderBodyLabel(),
      this.renderBodyScoreboard(),
      this.renderBodyBorder()
    )

    return [
      h(
        'span',
        mergeProps(
          {
            class: [
              this.classes?.value.body,
              this.item.callInstance('skeleton', item => item.classes, {})
            ],
            onClick: this.onBodyClick
          },
          this.item.i('event').binds
        ),
        children
      )
    ]
  }

  /**
   * Generates data and virtual node for the title label.
   *
   * Генерирует данные и виртуальный узел для метки заголовка.
   * @returns title label virtual node / виртуальный узел метки заголовка
   */
  readonly renderBodyLabel = (): VNode => {
    const fieldElement = this.item.i('fieldElement')
    const labelTag = fieldElement.labelTag
    const isInnerLabel = labelTag === 'label'
    const children: (string | number | VNode | undefined)[] = [
      this.props.label
    ]

    if (this.props.required) {
      children.push(h(
        'span',
        {
          ...this.getKeyClass('required'),
          ...AriaStaticInclude.hidden()
        }
      ))
    }

    return h(
      'span',
      {
        ...this.getKeyClass('bodyTitle'),
        ...(FieldElement.isClassic(this.props) ? AriaStaticInclude.hidden() : {})
      },
      h(
        'span',
        this.getKeyClass('bodyTitleLabel'),
        h(
          labelTag,
          {
            ...this.getKeyClass('bodyTitleLabelText'),
            ...(isInnerLabel ? { for: fieldElement.forId } : {})
          },
          children
        )
      )
    )
  }

  /**
   * Generates data and virtual node for additional controls (scoreboard).
   *
   * Генерирует данные и виртуальный узел для дополнительных элементов управления (scoreboard).
   * @returns scoreboard virtual node / виртуальный узел scoreboard
   */
  readonly renderBodyScoreboard = (): VNode => {
    const children: VNode[] = [
      ...this.renderBodyScoreboardSlot(),
      ...this.renderBodyScoreboardIcon(),
      ...this.item.callInstance('prefix', item => item.render(), []),
      ...this.item.callInstance('suffix', item => item.render(), []),
      ...this.item.callInstance('progress', item => item.render(), []),
      ...this.renderBodyScoreboardSpace()
    ]

    return h('span', {
      'class': this.classes?.value.bodyScoreboard,
      'data-element': 'scoreboard'
    }, children)
  }

  /**
   * Generates data for leading and trailing scoreboard slots.
   *
   * Генерирует данные для ведущего и ведомого слотов scoreboard.
   * @returns slots virtual nodes / виртуальные узлы слотов
   */
  readonly renderBodyScoreboardSlot = (): VNode[] => {
    const slots: VNode[] = []
    const hasLeading = isFunction(this.slots?.leading)
    const hasTrailing = isFunction(this.slots?.trailing)

    if (hasLeading || hasTrailing) {
      const control = this.item.control

      if (hasLeading) {
        slots.push(h(
          'span',
          this.getKeyClass('bodyScoreboardLeft'),
          this.initSlot('leading', undefined, control)
        ))
      }

      if (hasTrailing) {
        slots.push(h(
          'span',
          this.getKeyClass('bodyScoreboardRight'),
          this.initSlot('trailing', undefined, control)
        ))
      }
    }

    return slots
  }

  /**
   * Generates all available icons (cancel, arrow actions) inside scoreboard.
   *
   * Генерирует все доступные иконки (отмена, действия стрелок) внутри scoreboard.
   * @returns icons virtual nodes / виртуальные узлы иконок
   */
  readonly renderBodyScoreboardIcon = (): VNode[] => {
    const icons: VNode[] = [
      ...this.item.callInstance('icon', item => item.render(), [])
    ]

    this.item.callInstance('icons', (iconsItem) => {
      if (FieldIcons.isCancel(this.props)) {
        this.components?.renderAdd(
          icons,
          'icon',
          iconsItem.cancelBind,
          undefined,
          'cancel'
        )
      }

      if (FieldIcons.isArrow(this.props)) {
        this.components?.renderAdd(
          icons,
          'icon',
          iconsItem.previousBind,
          undefined,
          'previous'
        )

        this.components?.renderAdd(
          icons,
          'icon',
          iconsItem.nextBind,
          undefined,
          'next'
        )
      }
    })

    return icons
  }

  /**
   * Generates separators, spacing, and additional captions inside scoreboard.
   *
   * Генерирует разделители, отступы и дополнительные подписи внутри scoreboard.
   * @returns spacing virtual nodes / виртуальные узлы отступов
   */
  readonly renderBodyScoreboardSpace = (): VNode[] => {
    const children: VNode[] = []

    if (this.item.callInstance('caption', item => item.is, false)) {
      const space = this.item.i('space')

      children.push(
        h(
          'span',
          {
            class: this.classes?.value.bodyScoreboardInput,
            style: {
              minWidth: space.minWidth
            },
            ...AriaStaticInclude.hidden()
          },
          space.value
        ),
        ...this.item.callInstance('caption', item => item.render(), [])
      )
    }

    return [
      h(
        'span',
        this.getKeyClass('bodyScoreboardSpace'),
        children
      )
    ]
  }

  /**
   * Generates the field border element.
   *
   * Генерирует элемент границы поля.
   * @returns border virtual node / виртуальный узел границы
   */
  readonly renderBodyBorder = (): VNode => {
    return h('span', this.getKeyClass('bodyBorder'))
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties object / объект экспонируемых свойств
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns partial classes map / частичная карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        body: this.naming.getSubClass('body'),
        bodyInput: this.naming.getSubClass('body__input'),
        bodyTitle: this.naming.getSubClass('body__title'),
        bodyTitleLabel: this.naming.getSubClass('body__title__label'),
        bodyTitleLabelText: this.naming.getSubClass('body__title__label__text'),
        bodyScoreboard: this.naming.getSubClass('body__scoreboard'),
        bodyScoreboardLeft: this.naming.getSubClass('body__scoreboard__left'),
        bodyScoreboardRight: this.naming.getSubClass('body__scoreboard__right'),
        bodyScoreboardSpace: this.naming.getSubClass('body__scoreboard__space'),
        bodyScoreboardInput: this.naming.getSubClass('body__scoreboard__input'),
        bodyBorder: this.naming.getSubClass('body__border'),
        required: this.naming.getSubClass('required')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering the core Field element.
   *
   * Метод для рендеринга основного элемента Field.
   * @returns virtual node for rendering / виртуальный узел для рендеринга
   */
  protected initRender(): VNode {
    const fieldElement = this.item.i('fieldElement')
    const children: VNode[] = []

    if (FieldElement.isClassic(this.props)) {
      children.push(...this.item.callInstance('fieldLabel', item => item.render(this.slots), []))
    }

    children.push(
      ...this.renderBody(),
      ...this.item.callInstance('fieldMessage', item => item.render(), [])
    )

    return h(
      fieldElement.tag,
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Delegates clicks on non-interactive body areas to focus the field input control.
   *
   * Перенаправляет клики по неинтерактивным областям тела поля для фокусировки элемента ввода.
   * @param event mouse event object / объект события мыши
   */
  protected readonly onBodyClick = (event: MouseEvent): void => {
    if (this.props.disabled || event.defaultPrevented) {
      return
    }

    const target = event.target as HTMLElement | null
    const currentTarget = event.currentTarget as HTMLElement | null

    if (
      !target
      || !currentTarget
      || target.closest?.('input, textarea, select, button, a[href], label[for], [role="button"], [contenteditable=""], [contenteditable="true"], [data-event-type]')
    ) {
      return
    }

    const inputElement = currentTarget.querySelector<HTMLElement>('[data-input]')

    if (
      inputElement
      && !inputElement.hasAttribute('disabled')
    ) {
      inputElement.focus()
    }
  }
}
