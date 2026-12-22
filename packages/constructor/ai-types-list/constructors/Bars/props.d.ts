// md5:79828f416a179ea9d9242363dfd14fb9 true
import type { ConstrBind } from '@dxtmisha/functional';
type BarsPropsToken = {};
/** Base properties for Bars. @keywords Bars props basic action back button bars */
export type BarsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & SkeletonPropsInclude & TextClosePropsInclude & {
    /** Whether action mode is active. @keywords action mode */
    'action'?: boolean;
    /** Properties for the back button. @keywords back button */
    'backButton'?: ConstrBind<Button>;
    /** Whether to hide the back button. @keywords back hide */
    'backHide'?: boolean;
    /** Whether to hide the back button in action mode. @keywords back action hide */
    'backActionHide'?: boolean;
    /** Additional button list. @keywords bars buttons */
    'bars'?: ConstrBind<Button>[];
    /** Label override for action mode. @keywords action label */
    'actionLabel'?: LabelProps['label'];
    /** Description override for action mode. @keywords action description */
    'actionDescription'?: DescriptionProps['description'];
    /** Button list for action mode. @keywords action bars buttons */
    'actionBars'?: ConstrBind<Button>[];
    /** Button component attributes. @keywords button attrs */
    'buttonAttrs'?: ConstrBind<Button>;
    /** Back button icon. @keywords icon back */
    'iconBack'?: IconValue<Icon>;
    /** Close button icon. @keywords icon close */
    'iconClose'?: IconValue<Icon>;
    /** Whether action mode model is active. @keywords model action */
    'modelAction'?: boolean;
    /** Event for updating action mode status. @keywords update action event */
    'onUpdate:action'?: (value: boolean) => void;
    /** Event for updating action mode model status. @keywords update model action event */
    'onUpdate:modelAction'?: (value: boolean) => void;
};
/** Incoming properties for Bars. @keywords Bars props */
export type BarsProps = BarsPropsBasic & BarsPropsToken;
/** Default values for Bars properties. @keywords Bars defaults */
export declare const defaultsBars: {};