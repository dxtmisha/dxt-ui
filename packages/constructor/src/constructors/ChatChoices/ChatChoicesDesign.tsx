import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { ChatChoices } from './ChatChoices'

import type { ChatChoiceOption } from './basicTypes'
import type { ChatChoicesProps } from './props'
import type {
  ChatChoicesClasses,
  ChatChoicesComponents,
  ChatChoicesEmits,
  ChatChoicesExpose,
  ChatChoicesSlots
} from './types'

/**
 * ChatChoicesDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatChoicesDesign.
 */
export class ChatChoicesDesign<
  COMP extends ChatChoicesComponents,
  EXPOSE extends ChatChoicesExpose,
  CLASSES extends ChatChoicesClasses,
  P extends ChatChoicesProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatChoicesEmits,
    EXPOSE,
    ChatChoicesSlots,
    CLASSES,
    P
  > {
  /** ChatChoices logic constructor / Логический конструктор ChatChoices */
  protected readonly item: ChatChoices

  /**
   * Constructor for creating a ChatChoicesDesign instance.
   *
   * Конструктор для создания экземпляра ChatChoicesDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatChoicesEmits, P>,
    ItemConstructor: typeof ChatChoices = ChatChoices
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
   * Renders the question heading and optional description.
   *
   * Рендерит заголовок вопроса и необязательное описание.
   * @returns heading VNodes / VNode заголовка
   */
  readonly renderQuestion = (): VNode[] => {
    const nodes: VNode[] = []

    if (this.item.hasQuestion()) {
      const slot = this.slots?.question

      nodes.push(
        h(
          'div',
          {
            key: 'question',
            id: this.item.questionId,
            class: this.classes?.value.question
          },
          slot ? [slot(this.item.slotData)] : this.props.question
        )
      )
    }

    if (this.item.hasDescription()) {
      nodes.push(
        h(
          'div',
          {
            key: 'description',
            class: this.classes?.value.description
          },
          this.props.description
        )
      )
    }

    return nodes
  }

  /**
   * Renders a single option icon (option icon or selected checkmark).
   *
   * Рендерит иконку отдельного варианта (иконку варианта или галочку выбора).
   * @param option option item / вариант ответа
   * @param isSelected whether selected / выбран ли вариант
   * @returns icon VNodes / VNode иконки
   */
  readonly renderOptionIcon = (
    option: ChatChoiceOption,
    isSelected: boolean
  ): VNode[] => {
    if (isSelected && isFilled(this.props.iconSelected)) {
      const selectedNodes = this.item.callInstance('iconSelected', item => item.renderIcon(), [])

      if (selectedNodes.length > 0) {
        return selectedNodes
      }

      return [
        h(
          'span',
          {
            'key': 'icon',
            'class': this.classes?.value.optionIcon,
            'aria-hidden': 'true'
          },
          '✓'
        )
      ]
    }

    if (!isFilled(option.icon)) {
      return []
    }

    if (this.components?.is('icon')) {
      return this.components.render(
        'icon',
        mergeProps(
          this.props.iconAttrs ?? {},
          {
            icon: option.icon,
            class: this.classes?.value.optionIcon
          },
          AriaStaticInclude.hidden()
        )
      )
    }

    return []
  }

  /**
   * Renders the list of selectable answer options.
   *
   * Рендерит список вариантов ответа.
   * @returns list VNodes / VNode списка
   */
  readonly renderOptions = (): VNode[] => {
    const options = this.props.options ?? []

    if (options.length === 0) {
      return []
    }

    const selection = this.item.i('selection')
    const optionSlot = this.slots?.option

    return [
      h(
        'div',
        {
          key: 'list',
          class: this.classes?.value.list,
          onKeydown: this.item.i('keyboard').onKeydown
        },
        options.map((option, index) => {
          const isSelected = selection.isSelected(option.value)
          const isDisabled = !selection.isInteractive() || Boolean(option.disabled)
          const optionClass = [
            this.classes?.value.option,
            {
              [this.naming.getSubClass('option--selected')]: isSelected,
              [this.naming.getSubClass('option--recommended')]: Boolean(option.recommended),
              [this.naming.getSubClass('option--disabled')]: isDisabled
            }
          ]

          const content = optionSlot
            ? [
                optionSlot({
                  option,
                  index,
                  selected: isSelected,
                  disabled: isDisabled,
                  resolved: Boolean(this.props.resolved),
                  select: () => selection.selectOption(option)
                })
              ]
            : [
                ...this.renderOptionIcon(option, isSelected),
                h(
                  'span',
                  {
                    key: 'content',
                    class: this.classes?.value.optionContent
                  },
                  [
                    h('span', { key: 'label', class: this.classes?.value.optionLabel }, option.label),
                    ...(isFilled(option.description)
                      ? [h('span', { key: 'description', class: this.classes?.value.optionDescription }, option.description)]
                      : [])
                  ]
                )
              ]

          return h(
            'button',
            {
              'key': option.value,
              'type': 'button',
              'class': optionClass,
              'disabled': isDisabled || undefined,
              'data-chat-choice-option': option.value,
              'aria-pressed': isSelected ? 'true' : 'false',
              'onClick': () => selection.selectOption(option)
            },
            content
          )
        })
      )
    ]
  }

  /**
   * Renders a fallback native button when ButtonInclude has no bound component.
   *
   * Рендерит запасную нативную кнопку, если ButtonInclude не подключён.
   * @param key VNode key / ключ VNode
   * @param label button text / текст кнопки
   * @param disabled disabled flag / флаг отключения
   * @param onClick click handler / обработчик клика
   * @param className optional extra class / необязательный дополнительный класс
   * @returns button VNode / VNode кнопки
   */
  readonly renderFallbackButton = (
    key: string,
    label: string | undefined,
    disabled: boolean,
    onClick: () => void,
    className?: string
  ): VNode => h(
    'button',
    {
      key,
      type: 'button',
      class: className,
      disabled: disabled || undefined,
      onClick
    },
    label ?? ''
  )

  /**
   * Renders the action bar (confirm, cancel, custom reply).
   *
   * Рендерит панель действий (подтверждение, отмена, свой ответ).
   * @returns actions VNodes / VNode панели действий
   */
  readonly renderActions = (): VNode[] => {
    if (this.slots?.actions) {
      return [
        h('div', { key: 'actions', class: this.classes?.value.actions }, [this.slots.actions(this.item.slotData)])
      ]
    }

    const selection = this.item.i('selection')
    const nodes: VNode[] = []

    if (this.item.hasConfirmButton()) {
      const confirmNodes = this.item.callInstance('buttonConfirm', item => item.render(), [])

      nodes.push(
        ...(confirmNodes.length > 0
          ? confirmNodes
          : [this.renderFallbackButton('confirm', this.item.getConfirmLabel(), !selection.canSubmit(), selection.submit)])
      )
    }

    if (this.item.hasCancelButton()) {
      const cancelNodes = this.item.callInstance('buttonCancel', item => item.render(), [])

      nodes.push(
        ...(cancelNodes.length > 0
          ? cancelNodes
          : [this.renderFallbackButton('cancel', this.item.getCancelLabel(), !selection.isInteractive(), selection.cancel)])
      )
    }

    if (this.item.hasCustomButton()) {
      const customNodes = this.item.callInstance('buttonCustom', item => item.render(), [])

      nodes.push(
        ...(customNodes.length > 0
          ? customNodes
          : [this.renderFallbackButton('custom', this.item.getCustomLabel(), !selection.isInteractive(), selection.custom, this.classes?.value.custom)])
      )
    }

    if (nodes.length === 0) {
      return []
    }

    return [
      h('div', { key: 'actions', class: this.classes?.value.actions }, nodes)
    ]
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getSelected: () => this.item.i('selection').getSelected(),
      reset: () => this.item.i('selection').reset(),
      submit: () => this.item.i('selection').submit()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        question: this.naming.getSubClass('question'),
        description: this.naming.getSubClass('description'),
        list: this.naming.getSubClass('list'),
        option: this.naming.getSubClass('option'),
        optionIcon: this.naming.getSubClass('optionIcon'),
        optionContent: this.naming.getSubClass('optionContent'),
        optionLabel: this.naming.getSubClass('optionLabel'),
        optionDescription: this.naming.getSubClass('optionDescription'),
        actions: this.naming.getSubClass('actions'),
        custom: this.naming.getSubClass('custom')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderQuestion(),
        ...this.renderOptions(),
        ...this.renderActions()
      ]
    )
  }
}
