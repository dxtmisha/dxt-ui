import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  getElementId,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import { ButtonInclude } from '../Button'
import { IconInclude } from '../Icon'
import { SkeletonInclude } from '../Skeleton'

import { ChatChoicesKeyboard } from './ChatChoicesKeyboard'
import { ChatChoicesSelection } from './ChatChoicesSelection'

import type { AriaList } from '../../types/ariaTypes'
import type { ChatChoicesSlotData, ChatChoicesValue } from './basicTypes'
import type { ChatChoicesProps } from './props'
import type {
  ChatChoicesComponents,
  ChatChoicesEmits,
  ChatChoicesSlots
} from './types'

/** ChatChoices dependency constructors type / Тип конструкторов зависимостей ChatChoices */
export type ChatChoicesConstructors = {
  /** Cancel action button constructor / Конструктор кнопки отмены */
  buttonCancel: typeof ButtonInclude
  /** Confirm action button constructor / Конструктор кнопки подтверждения */
  buttonConfirm: typeof ButtonInclude
  /** Custom reply button constructor / Конструктор кнопки своего ответа */
  buttonCustom: typeof ButtonInclude
  /** Selected state icon constructor / Конструктор иконки выбранного состояния */
  iconSelected: typeof IconInclude
  /** Keyboard navigation controller constructor / Конструктор контроллера клавиатурной навигации */
  keyboard: typeof ChatChoicesKeyboard
  /** Model value synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<ChatChoicesValue>
  /** Selection coordinator constructor / Конструктор координатора выбора */
  selection: typeof ChatChoicesSelection
  /** Skeleton include constructor / Конструктор включения скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization controller constructor / Конструктор контроллера локализации текста */
  text: typeof TextInclude
}

/**
 * ChatChoices orchestrator class managing interactive AI or operator questions
 * with ready-made single, multiple, confirm, custom-reply, and resolved states.
 *
 * Класс-оркестратор ChatChoices для управления интерактивными вопросами ИИ или оператора
 * с готовыми ответами в режимах single, multiple, confirm, собственного ответа и истории.
 */
export class ChatChoices extends DesignLogicAbstract<
  HTMLDivElement,
  ChatChoicesComponents,
  ChatChoicesEmits,
  ChatChoicesSlots,
  ChatChoicesProps,
  ChatChoicesConstructors
> {
  /** Deterministic SSR-safe ID for the question heading / Детерминированный SSR-безопасный ID для заголовка вопроса */
  readonly questionId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatChoicesConstructors> = {
    buttonCancel: {
      item: ButtonInclude,
      canCreate: () => this.hasCancelButton(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          label: this.getCancelLabel(),
          disabled: !this.i('selection').isInteractive(),
          ...(this.props.isSkeleton ? { isSkeleton: true } : {}),
          onClick: this.i('selection').cancel
        }),
        'buttonCancel'
      ]
    },
    buttonConfirm: {
      item: ButtonInclude,
      canCreate: () => this.hasConfirmButton(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          label: this.getConfirmLabel(),
          disabled: !this.i('selection').canSubmit(),
          ...(this.props.isSkeleton ? { isSkeleton: true } : {}),
          onClick: this.i('selection').submit
        }),
        'buttonConfirm'
      ]
    },
    buttonCustom: {
      item: ButtonInclude,
      canCreate: () => this.hasCustomButton(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          label: this.getCustomLabel(),
          disabled: !this.i('selection').isInteractive(),
          ...(this.props.isSkeleton ? { isSkeleton: true } : {}),
          onClick: this.i('selection').custom
        }),
        'buttonCustom'
      ]
    },
    iconSelected: {
      item: IconInclude,
      canCreate: () => isFilled(this.props.iconSelected),
      parameters: () => [
        () => ({
          icon: this.props.iconSelected,
          iconAttrs: this.props.iconAttrs
        }),
        this.naming,
        this.components,
        () => ({
          class: this.naming.getSubClass('optionIcon'),
          ...AriaStaticInclude.hidden()
        })
      ]
    },
    keyboard: {
      item: ChatChoicesKeyboard,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    model: {
      item: ModelInclude<ChatChoicesValue>,
      parameters: () => [
        'value',
        this.emits
      ]
    },
    selection: {
      item: ChatChoicesSelection,
      conditions: () => true,
      parameters: () => [
        this.props,
        () => this.i('model'),
        this.emits
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns ARIA attributes for the choice group container.
   *
   * Возвращает ARIA-атрибуты для контейнера группы вариантов.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      ...(this.hasQuestion()
        ? AriaStaticInclude.labelledby(this.questionId)
        : AriaStaticInclude.label(this.i('text').selectItem)),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled || this.props.resolved))
    }
  }

  /**
   * Returns root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Returns dynamic status classes for the root element.
   *
   * Возвращает динамические классы статусов для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Returns scoped data passed to slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data / данные слота
   */
  get slotData(): ChatChoicesSlotData {
    const selection = this.i('selection')

    return {
      selected: selection.getSelected(),
      selectedOptions: selection.getSelectedOptions(),
      mode: selection.mode,
      resolved: Boolean(this.props.resolved),
      disabled: Boolean(this.props.disabled),
      canSubmit: selection.canSubmit(),
      submit: selection.submit,
      cancel: selection.cancel
    }
  }

  /**
   * Checks whether the cancel button should be rendered (confirm mode).
   *
   * Проверяет, должна ли отображаться кнопка отмены (режим confirm).
   * @returns true in active confirm mode / true в активном режиме confirm
   */
  hasCancelButton(): boolean {
    return !this.props.resolved && this.i('selection').mode === 'confirm'
  }

  /**
   * Checks whether the confirm button should be rendered.
   *
   * Проверяет, должна ли отображаться кнопка подтверждения.
   * @returns true for multiple/confirm modes or manual single mode / true для режимов multiple/confirm или ручного single
   */
  hasConfirmButton(): boolean {
    if (this.props.resolved) {
      return false
    }

    const mode = this.i('selection').mode

    if (mode === 'multiple' || mode === 'confirm') {
      return true
    }

    return this.props.autoSubmit === false
  }

  /**
   * Checks whether the custom answer trigger should be rendered.
   *
   * Проверяет, должна ли отображаться кнопка своего ответа.
   * @returns true when allowCustom is enabled and prompt is unresolved / true при allowCustom и незавершённом вопросе
   */
  hasCustomButton(): boolean {
    return Boolean(this.props.allowCustom) && !this.props.resolved
  }

  /**
   * Checks whether a description is provided.
   *
   * Проверяет, задано ли описание.
   * @returns true if description exists / true, если описание задано
   */
  hasDescription(): boolean {
    return isFilled(this.props.description)
  }

  /**
   * Checks whether a question heading or slot is present.
   *
   * Проверяет, задан ли заголовок вопроса или соответствующий слот.
   * @returns true if question exists / true, если вопрос задан
   */
  hasQuestion(): boolean {
    return isFilled(this.props.question) || Boolean(this.slots?.question)
  }

  /**
   * Resolves the cancel button label.
   *
   * Разрешает подпись кнопки отмены.
   * @returns cancel label string / строка подписи отмены
   */
  getCancelLabel(): string | undefined {
    return isFilled(this.props.cancelLabel)
      ? this.props.cancelLabel
      : this.i('text').cancel
  }

  /**
   * Resolves the confirm button label.
   *
   * Разрешает подпись кнопки подтверждения.
   * @returns confirm label string / строка подписи подтверждения
   */
  getConfirmLabel(): string | undefined {
    return isFilled(this.props.confirmLabel)
      ? this.props.confirmLabel
      : this.i('text').confirm
  }

  /**
   * Resolves the custom reply button label.
   *
   * Разрешает подпись кнопки собственного ответа.
   * @returns custom label string / строка подписи собственного ответа
   */
  getCustomLabel(): string | undefined {
    return isFilled(this.props.customLabel)
      ? this.props.customLabel
      : this.i('text').selectItem
  }
}
