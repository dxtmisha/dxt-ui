// md5:4bb832400da3570e56565f6325efb6d6
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedUnitPropsToken = {};
/** Basic properties for FormattedUnit / Базовые свойства для FormattedUnit */
export type FormattedUnitPropsBasic = {
    /** Value to format / Значение для форматирования */
    value?: NumberOrString;
    /** Unit of measurement / Единица измерения */
    unit?: string;
    /** Whether to format the value / Требуется ли форматировать значение */
    formatting?: boolean;
    /** Text shown instead of a value that is not a number / Текст вместо значения, не являющегося числом */
    valueInvalid?: string;
    /** Language for formatting / Язык для форматирования */
    language?: string;
};
/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedUnitProps = FormattedUnitPropsBasic & FormattedUnitPropsToken;
/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export declare const defaultsFormattedUnit: {
    formatting: boolean;
    valueInvalid: string;
};
export {};
