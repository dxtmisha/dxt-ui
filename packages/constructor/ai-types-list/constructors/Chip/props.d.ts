// md5:513d79eb527adbad6ab3b80bdc7aa6ef
import type { ButtonPropsBasic } from '../Button';
import type { IconPropsBasic } from '../Icon';
import type { ProgressPropsBasic } from '../Progress';
/**
 * Type describing token properties for Chip.
 *
 * Тип, описывающий свойства токенов для Chip.
 */
type ChipPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto';
    container?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    labelDir?: 'ltr' | 'rtl';
};
/**
 * Type describing basic properties for the Chip component.
 *
 * Тип, описывающий базовые свойства компонента Chip.
 */
export type ChipPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = ButtonPropsBasic<Icon, Progress>;
/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChipProps = ChipPropsBasic & ChipPropsToken;
/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export declare const defaultsChip: {
    tag: string;
};
export {};
