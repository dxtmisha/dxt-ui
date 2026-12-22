// md5:ff8d81b527119e3a81a4e4032b26ea68 true
/** Token properties for ActionSheet component. @keywords actionSheet token props */
type ActionSheetPropsToken = {};
/** Basic properties for ActionSheet component. @keywords actionSheet props basic window bars actions open touchClose */
export type ActionSheetPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = WindowPropsInclude<Window> & BarsPropsInclude<Bars> & ActionsPropsInclude<Actions> & ModelPropsOpen & {
    /** Whether the action sheet is visible. @keywords actionSheet open visible */
    open?: boolean;
    /** Whether to close the action sheet by swiping down. @keywords actionSheet touchClose swipe close */
    touchClose?: boolean;
};
/** Incoming properties for ActionSheet. @keywords actionSheet props incoming */
export type ActionSheetProps = ActionSheetPropsBasic & ActionSheetPropsToken;
/** Default values for ActionSheet properties. @keywords actionSheet defaults */
export declare const defaultsActionSheet: {
    barsBackHide: boolean;
    touchClose: boolean;
};
export {};