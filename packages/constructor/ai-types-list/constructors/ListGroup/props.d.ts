// md5:1110d3ce8306ef3f9ba6aa0ce5868f8a true
type ListGroupPropsToken = {
    open?: boolean;
    divider?: boolean;
};
export type ListGroupPropsBasic = {
    /** Whether the group is disabled. @keywords disabled, list group state */
    disabled?: boolean;
    /** Whether to show a divider. @keywords divider, list group separator */
    divider?: boolean;
};
export type ListGroupProps = ListGroupPropsBasic & ListGroupPropsToken;
/** Default values for ListGroup properties. @keywords defaults, list group, default props */
export declare const defaultsListGroup: {};