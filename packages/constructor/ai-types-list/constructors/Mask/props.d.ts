// md5:73b19318dea575c166dcb3cc75f707e6
import type { ConstrBind } from '@dxtmisha/functional';
import type { FieldPatternItemOrFunction } from '../../types/fieldTypes';
import type { MaskFractionItem, MaskList, MaskMatchItem, MaskSpecialProp, MaskTypeItem } from './basicTypes';
/** Token properties for Mask / Токен-свойства для Mask */
type MaskPropsToken = {
    visible?: boolean;
    visiblePartly?: boolean;
    align?: 'center' | 'left' | 'right';
    dir?: 'ltr' | 'rtl';
};
/** Basic properties for Mask / Базовые свойства для Mask */
export type MaskPropsBasic = {
    /** Value/ Значения */
    /** Field name/ Имя поля */
    name?: string;
    /** Current value/ Текущее значение */
    value?: string | number;
    /** Default value/ Значение по умолчанию */
    valueDefault?: string | number;
    /** Currency code/ Код валюты */
    currency?: string;
    /** Whether to hide the currency symbol/ Скрыт ли символ валюты */
    currencyHide?: boolean;
    /** Whether only full values are allowed/ Разрешены ли только полные значения */
    fullOnly?: boolean;
    /** Mask string or list of masks/ Строка маски или список масок */
    mask?: MaskList;
    /** Special mask properties/ Специальные свойства маски */
    special?: MaskSpecialProp;
    /** Matching rules/ Правила соответствия */
    match?: MaskMatchItem;
    /** Whether to save the group/ Сохранять ли группу */
    groupSave?: boolean;
    /** Pattern for validation/ Шаблон для валидации */
    pattern?: FieldPatternItemOrFunction;
    /** Function for additional checking/ Функция для дополнительной проверки */
    check?: FieldPatternItemOrFunction;
    /** Fraction part settings/ Настройки дробной части */
    fraction?: MaskFractionItem;
    /** Style/ Стили */
    /** Mask type/ Тип маски */
    type?: MaskTypeItem;
    /** Representation view/ Вид представления */
    view?: string;
    /** Whether to disable the focus outline on the input element/ Отключать ли контур фокуса у элемента ввода */
    outlineNone?: boolean;
    /** Additional attributes for the input element/ Дополнительные атрибуты для элемента ввода */
    inputAttrs?: ConstrBind<Partial<Omit<HTMLInputElement, 'form'> & {
        form?: string;
    }>>;
    /** Representation language/ Язык представления */
    language?: string;
};
/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MaskProps = MaskPropsBasic & MaskPropsToken;
/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export declare const defaultsMask: {
    visible: boolean;
    special: string;
    match: RegExp;
    type: string;
    groupSave: boolean;
    view: string;
    outlineNone: boolean;
};
export {};
