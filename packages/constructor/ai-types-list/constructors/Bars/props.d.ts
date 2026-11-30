// md5:449248beff790f66af3e7b15cde32c24 true
import type { ConstrBind } from '@dxtmisha/functional';

export type BarsPropsToken = {};

/** Base properties for the Bars component. @keywords bars, toolbar, navigation, header */
export type BarsPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & SkeletonPropsInclude & TextClosePropsInclude & {
  /** Whether the action mode is active. */
  'action'?: boolean;
  /** Properties for the back button. */
  'backButton'?: ConstrBind<Button>;
  /** Whether to hide the back button. */
  'backHide'?: boolean;
  /** Whether to hide the back button specifically in action mode. */
  'backActionHide'?: boolean;
  /** List of additional buttons. */
  'bars'?: ConstrBind<Button>[];
  /** Label override for action mode. */
  'actionLabel'?: LabelProps['label'];
  /** Description override for action mode. */
  'actionDescription'?: DescriptionProps['description'];
  /** List of buttons for action mode. */
  'actionBars'?: ConstrBind<Button>[];
  /** Attributes for the button component. */
  'buttonAttrs'?: ConstrBind<Button>;
  /** Icon for the back button. */
  'iconBack'?: IconValue<Icon>;
  /** Icon for the close button. */
  'iconClose'?: IconValue<Icon>;
  /** Whether the action mode model is active. */
  'modelAction'?: boolean;
  /** Event for updating the action mode status. */
  'onUpdate:action'?: (value: boolean) => void;
  /** Event for updating the action mode model status. */
  'onUpdate:modelAction'?: (value: boolean) => void;
};

export type BarsProps = BarsPropsBasic & BarsPropsToken;

/** Default property values for the Bars component. @keywords bars, defaults */
export declare const defaultsBars: {};