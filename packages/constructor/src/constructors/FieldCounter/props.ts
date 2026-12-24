import type {
  TextCharacterLimitPropsInclude,
  TextCharacterRemainingPropsInclude,
  TextCharacterWordsPropsInclude
} from '../../types/textTypes'

/** Generated counter token properties / Сгенерированные свойства токенов счётчика */
type FieldCounterPropsToken = {
  // :type [!] System label / Системная метка
  dir?: boolean
  // :type [!] System label / Системная метка
}

/** Base counter properties / Базовые свойства счётчика */
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude
  & TextCharacterRemainingPropsInclude
  & TextCharacterWordsPropsInclude
  & {
    /** Current counter value / Текущее значение счетчика */
    counter?: string | number
    /** Maximum allowed length / Максимально допустимая длина */
    maxlength?: string | number
    /**
     * The number of characters remaining at which the screen reader starts announcing /
     * Количество оставшихся символов, при котором скринридер начинает произносить
     */
    maxlengthOnce?: string | number

    /** Counter template with [c] and [m] placeholders and trusted HTML / Шаблон счётчика с плейсхолдерами [c] и [m] и доверенным HTML */
    template?: string

    /** Technical / Технические свойства */
    /** Unique identifier for the element / Уникальный идентификатор для элемента */
    id?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFieldCounter = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
