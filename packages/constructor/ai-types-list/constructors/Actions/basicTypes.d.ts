// md5:720c73f5eddb598984d01214e5d5f434 true
/** Component map for including the Actions component. @keywords actions component include map */
export type ActionsComponentInclude = {
    /** Actions component configuration. @keywords actions config props */
    actions?: object;
};
/** Available events for Actions. @keywords actions events emits click navigation */
export type ActionsEmitsInclude = {
    /** Click event for actions. @keywords actions click event */
    actions: EventClickEmits['click'];
    /** Simple click event for actions. @keywords actions lite click event */
    actionsLite: EventClickEmits['clickLite'];
    /** Route navigation of an action. @keywords actions route navigation event */
    actionsTo: EventClickEmits['clickTo'];
};
/** Props used to include and configure the Actions component. @keywords actions props include configuration */
export type ActionsPropsInclude<Actions extends ActionsPropsBasic = ActionsPropsBasic> = {
    /** Hide actions. @keywords actions hide toggle */
    actionsHide?: boolean;
    /** List of action buttons. @keywords actions list buttons */
    actionsList?: Actions['list'];
    /** List of secondary action buttons. @keywords actions secondary list buttons */
    actionsSecondary?: Actions['listSecondary'];
    /** Additional attributes for the Actions component. @keywords actions attrs bind */
    actionsAttrs?: ConstrBind<Actions>;
};