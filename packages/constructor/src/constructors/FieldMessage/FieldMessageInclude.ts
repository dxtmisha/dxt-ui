// ai-none

import { mergeProps } from 'vue'
import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  executeFunctionRef,
  getElementId,
  getObjectNoUndefined,
  isFilled,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import { FieldCounterInclude } from '../FieldCounter'

import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'
import type { FieldMessageComponentInclude, FieldMessagePropsInclude } from './basicTypes'
import type { FieldMessagePropsBasic } from './props'
import type { FieldMessageExpose, FieldMessageSlots } from './types'

/**
 * The class returns data for working with the FieldMessage component.
 *
 * Класс возвращает данные для работы с компонентом FieldMessage.
 */
export class FieldMessageInclude<
  Props extends FieldMessagePropsInclude = FieldMessagePropsInclude,
  PropsExtra extends FieldMessagePropsBasic = FieldMessagePropsBasic
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    FieldMessageExpose,
    FieldMessageSlots
  > {
  /**
   * Checks whether the field message should be displayed based on properties and optional validation or counter flags.
   *
   * Проверяет, должно ли отображаться сообщение поля на основе свойств и опциональных параметров валидации или счётчика.
   * @param props input properties / входные свойства
   * @param validationMessage optional external validation message / опциональное внешнее сообщение валидации
   * @param isCounter whether counter display is enabled / включено ли отображение счётчика
   * @returns true if field message has content to display / true, если у сообщения поля есть содержимое для отображения
   */
  static is(
    props?: FieldMessagePropsInclude,
    validationMessage?: RefOrNormalOrFunction<string>,
    isCounter?: RefOrNormalOrFunction<boolean | undefined>
  ): boolean {
    const attrs = props?.fieldMessageAttrs

    if (
      isFilled(props?.helperMessage, true)
      || isFilled(props?.warningMessage, true)
      || isFilled(props?.validationMessage, true)
      || isFilled(executeFunctionRef(validationMessage), true)
      || isFilled(attrs?.helperMessage, true)
      || isFilled(attrs?.warningMessage, true)
      || isFilled(attrs?.validationMessage, true)
    ) {
      return true
    }

    if (
      executeFunctionRef(isCounter)
      && FieldCounterInclude.is(props)
    ) {
      return true
    }

    return FieldCounterInclude.is(attrs)
  }

  /** Default unique identifier for the helper message / Уникальный идентификатор по умолчанию для вспомогательного сообщения */
  readonly helperIdDefault: string = getElementId()

  /** Default unique identifier for the warning message / Уникальный идентификатор по умолчанию для предупреждающего сообщения */
  readonly warningIdDefault: string = getElementId()

  /** Default unique identifier for the validation message / Уникальный идентификатор по умолчанию для сообщения валидации */
  readonly validationIdDefault: string = getElementId()

  /** Default unique identifier for the counter / Уникальный идентификатор по умолчанию для счетчика */
  readonly counterIdDefault: string = getElementId()

  /** Component name / Название компонента */
  protected readonly name = 'fieldMessage'

  /** Name of the property for component attributes / Название свойства для атрибутов компонента */
  protected readonly propsAttrsName = 'fieldMessageAttrs'

  /** Counter bindings helper, initialized on demand / Помощник привязок счётчика, создаваемый по запросу */
  protected fieldCounterItem?: FieldCounterInclude

  /**
   * Constructor
   *
   * Конструктор
   * @param props input parameter / входной параметр
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra additional parameter or property name / дополнительный параметр или имя свойства
   * @param index index identifier / идентификатор индекса
   * @param validationMessage error line / строка ошибки
   * @param isCounter whether to display the counter / отображать ли счетчик
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<FieldMessageComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly validationMessage?: RefOrNormalOrFunction<string>,
    protected readonly isCounter?: RefOrNormalOrFunction<boolean | undefined>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Returns the identifier.
   *
   * Возвращает идентификатор.
   * @returns unique space-separated ID list / список уникальных идентификаторов через пробел
   */
  get id(): string {
    const binds = this.binds.value
    const ids: string[] = []

    if (binds.disabled && !binds.forceShow) {
      return ''
    }

    if (isFilled(binds.helperMessage, true)) {
      ids.push(binds.helperId ?? this.helperIdDefault)
    }

    if (isFilled(binds.warningMessage, true)) {
      ids.push(binds.warningId ?? this.warningIdDefault)
    }

    if (isFilled(binds.validationMessage, true)) {
      ids.push(binds.validationId ?? this.validationIdDefault)
    }

    if (FieldCounterInclude.is(binds)) {
      ids.push(binds.counterId ?? this.counterIdDefault)
    }

    return ids.join(' ')
  }

  /**
   * Checks whether the field message has content to display.
   *
   * Проверяет, есть ли у сообщения поля содержимое для отображения.
   * @returns true if the field message should be displayed / true, если сообщение поля должно отображаться
   */
  override get is(): boolean {
    const binds = this.binds.value

    return Boolean(
      isFilled(binds.helperMessage, true)
      || isFilled(binds.warningMessage, true)
      || isFilled(binds.validationMessage, true)
      || FieldCounterInclude.is(binds)
    )
  }

  /**
   * Get the helper message identifier.
   *
   * Получить идентификатор вспомогательного сообщения.
   * @returns unique helper message ID / уникальный идентификатор вспомогательного сообщения
   */
  get helperId(): string {
    return this.getProps().helperId ?? this.getPropsAttrs()?.helperId ?? this.helperIdDefault
  }

  /**
   * Get the warning message identifier.
   *
   * Получить идентификатор предупреждающего сообщения.
   * @returns unique warning message ID / уникальный идентификатор предупреждающего сообщения
   */
  get warningId(): string {
    return this.getProps().warningId ?? this.getPropsAttrs()?.warningId ?? this.warningIdDefault
  }

  /**
   * Get the validation message identifier.
   *
   * Получить идентификатор сообщения валидации.
   * @returns unique validation message ID / уникальный идентификатор сообщения валидации
   */
  get validationId(): string {
    return this.getProps().validationId ?? this.getPropsAttrs()?.validationId ?? this.validationIdDefault
  }

  /**
   * Get the character counter identifier.
   *
   * Получить идентификатор счетчика символов.
   * @returns unique counter ID / уникальный идентификатор счетчика
   */
  get counterId(): string {
    return this.getProps().counterId ?? this.getPropsAttrs()?.counterId ?? this.counterIdDefault
  }

  /**
   * Returns the validation message.
   *
   * Возвращает сообщение валидации.
   * @returns validation message or undefined / сообщение валидации или undefined
   */
  get validation(): string | undefined {
    const props = this.getProps()

    return isFilled(props.validationMessage, true)
      ? props.validationMessage
      : executeFunctionRef(this.validationMessage)
  }

  /**
   * Checks if the counter should be displayed.
   *
   * Проверяет, нужно ли отображать счетчик.
   * @returns boolean value indicating whether to show the counter / логическое значение, указывающее, нужно ли показывать счетчик
   */
  showCounter(): boolean {
    return Boolean(executeFunctionRef(this.isCounter))
  }

  /**
   * Returns the helper for forwarding counter properties, creating it on first use.
   *
   * Возвращает помощник для передачи свойств счётчика, создавая его при первом обращении.
   * @returns counter bindings helper / помощник привязок счётчика
   */
  protected get fieldCounter(): FieldCounterInclude {
    return (this.fieldCounterItem ??= new FieldCounterInclude(this.props, this.naming))
  }

  /**
   * Combines input attributes with internal component bindings.
   *
   * Объединяет входные атрибуты со внутренними привязками компонента.
   * @returns combined bindings object / объект объединенных привязок
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const props = this.getProps()
    const superBinds = super.toBinds()
    const binds = mergeProps(
      superBinds,
      getObjectNoUndefined({
        disabled: props.disabled,
        forceShow: props.forceShowMessage,
        hasHtmlCode: props.hasHtmlCode,
        helperMessage: props.helperMessage,
        warningMessage: props.warningMessage,
        validationMessage: this.validation,

        helperId: props.helperId ?? superBinds.helperId ?? this.helperIdDefault,
        warningId: props.warningId ?? superBinds.warningId ?? this.warningIdDefault,
        validationId: props.validationId ?? superBinds.validationId ?? this.validationIdDefault,
        counterId: props.counterId ?? superBinds.counterId ?? this.counterIdDefault
      })
    ) as Partial<ConstrBind<PropsExtra>>

    if (this.showCounter()) {
      return mergeProps(binds, getObjectNoUndefined(this.fieldCounter.bindsIntermediary)) as Partial<ConstrBind<PropsExtra>>
    }

    return binds
  }
}
