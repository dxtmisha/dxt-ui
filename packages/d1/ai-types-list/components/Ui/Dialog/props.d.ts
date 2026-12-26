// md5:ee759faf8a352ec6f34d07ebec999e5f true
import { type DialogPropsBasic } from '@dxtmisha/constructor/Dialog';
/** Allowed option values for dialog properties @keywords propsValues dialog imagePosition width options values */
export declare const propsValues: {
    imagePosition: string[];
    width: string[];
};
type PropsToken = {
    success?: boolean;
    error?: boolean;
    imagePosition?: 'top' | 'left' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl';
    width?: 'sm' | 'md' | 'lg' | 'auto';
};
/** Incoming dialog properties combining base dialog config with token options @keywords DialogProps dialog properties window bars icon image button actions token */
export type DialogProps = DialogPropsBasic<WindowProps, BarsProps, IconProps, ImageProps, ButtonProps, ActionsProps> & PropsToken;
/** Default buttonClose styling preserved for string shorthand values @keywords defaultButtonClose button close styling outline shorthand */
export declare const defaultButtonClose: {
    readonly outline: true;
};
/** Default values for dialog properties @keywords defaults dialog properties values */
export declare const defaults: Record<never, never>;