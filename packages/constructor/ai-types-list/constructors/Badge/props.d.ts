// md5:d0c36153c21b6fd65d35a9f7e73598f1
import type { IconPropsBasic, IconPropsInclude } from '../Icon';
import type { SkeletonPropsInclude } from '../Skeleton';
import type { LabelNumberProps } from '../../types/labelTypes';
import type { AriaLabelPropsInclude } from '../../types/ariaTypes';
/**
 * Type describing token properties for Badge.
 *
 * Тип, описывающий свойства токенов для Badge.
 */
type BadgePropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
};
/**
 * Type describing basic properties for the Badge component.
 *
 * Тип, описывающий базовые свойства компонента Badge.
 */
export type BadgePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & LabelNumberProps & AriaLabelPropsInclude & SkeletonPropsInclude & {
    /** Whether to show as a dot/ Отображать как точку */
    dot?: boolean;
};
/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type BadgeProps = BadgePropsBasic & BadgePropsToken;
/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export declare const defaultsBadge: {
    overlap: string;
    vertical: string;
    horizontal: string;
};
export {};
