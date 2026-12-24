// md5:09713d230bd7a2fa4da3debd839c9795 true
import { type CellPropsBasic } from '@dxtmira/constructor/Cell';
export declare const propsValues: {
    dividerLabel: string[];
    padding: string[];
};
/** Token flags supported by Cell props. @keywords cell props token */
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
    paddingByIndent?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
};
/** Incoming Cell component props combining base props and token flags. @keywords cell props properties */
export type CellProps = CellPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Empty default values for Cell props. @keywords cell defaults */
export declare const defaults: Record<never, never>;