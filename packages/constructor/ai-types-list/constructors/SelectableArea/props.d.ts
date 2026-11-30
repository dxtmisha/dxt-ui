// md5:91cfcd6247e64f77fc465c4405206f90 true
type SelectableAreaPropsToken = {};

export type SelectableAreaPropsBasic = ModelPropsSelected<string | string[]> & {
  /** Disables selection functionality. */
  disabled?: boolean;
  /** Active status for continuous selection. */
  active?: boolean;
  /** Currently selected value or values. */
  selected?: string | string[];
  /** HTML tag of the wrapper element. */
  tag?: string;
};

export type SelectableAreaProps = SelectableAreaPropsBasic & SelectableAreaPropsToken;

/** Default property values for selectable area. @keywords defaults, selectable-area */
export declare const defaultsSelectableArea: {
  tag: string;
};