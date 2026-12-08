// md5:53d325a48c79c4ecc2c51c70af543944 true
import { type CellPropsBasic } from '@dxtmisha/constructor/Cell';

export declare const propsValues: {
    dividerLabel: string[];
    padding: string[];
};
type PropsToken = {
    focus?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    dynamic?: boolean;
    dynamicHover?: boolean;
    divider?: boolean;
    dividerLabel?: 'always' | 'none' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl' | 'containerSm' | 'containerMd' | 'containerLg' | 'containerXl' | 'container2xl';
    iconTop?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
    paddingByIndent?: boolean;
};
/** Component properties for Cell. @keywords cell, props */
export type CellProps = CellPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;