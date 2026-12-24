// md5:2e324129f6334a6ce20fecdd821702d2 true
import type { ConstrBind } from '@dxtmira/functional';
type BarsPropsToken = {};
/** Base properties for the Bars component: navigation, back button, action mode, action buttons and icons. @keywords bars, header, navigation, action, back button, buttons, icons */
export type BarsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & SkeletonPropsInclude & TextClosePropsInclude & {
    /** Whether the action mode is active */
    'action'?: boolean;
    /** Properties for the back button */
    'backButton'?: ConstrBind<Button>;
    /** Whether to hide the back button */
    'backHide'?: boolean;
    /** Whether to hide the back button in action mode only */
    'backActionHide'?: boolean;
    /** List of additional buttons */
    'bars'?: ConstrBind<Button>[];
    /** Label override for action mode */
    'actionLabel'?: LabelProps['label'];
    /** Description override for action mode */
    'actionDescription'?: DescriptionProps['description'];
    /** List of buttons for action mode */
    'actionBars'?: ConstrBind<Button>[];
    /** Attributes for the button component */
    'buttonAttrs'?: ConstrBind<Button>;
    /** Icon for the back button */
    'iconBack'?: IconValue<Icon>;
    /** Icon for the close button */
    'iconClose'?: IconValue<Icon>;
    /** Whether the action mode model is active */
    'modelAction'?: boolean;
    /** Handler for updating the action mode status */
    'onUpdate:action'?: ModelUpdateHandler<boolean>;
    /** Handler for updating the action mode model status */
    'onUpdate:modelAction'?: ModelUpdateHandler<boolean>;
};
export type BarsProps = BarsPropsBasic & BarsPropsToken;
/** Default property values for Bars. */
export declare const defaultsBars: {};