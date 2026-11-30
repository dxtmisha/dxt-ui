// md5:1602675ce2c49135e4b6090a0be30f5f true
export type ActionSheetPropsToken = {};
/** Basic properties for ActionSheet component. @keywords action-sheet, props */
export type ActionSheetPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = WindowPropsInclude<Window> & BarsPropsInclude<Bars> & ActionsPropsInclude<Actions> & ModelPropsOpen & {
    /** Whether the action sheet is visible. */
    open?: boolean;
    /** Whether to close the action sheet by swiping down. */
    touchClose?: boolean;
};
export type ActionSheetProps = ActionSheetPropsBasic & ActionSheetPropsToken;
/** Default properties for ActionSheet component. @keywords action-sheet, defaults */
export declare const defaultsActionSheet: {
    barsBackHide: boolean;
    touchClose: boolean;
};