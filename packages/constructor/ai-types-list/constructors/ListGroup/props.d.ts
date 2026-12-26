// md5:c24fdc467ebd5d2bdf5000b711bcb26e true
/** Token properties for ListGroup. @keywords list group token */
type ListGroupPropsToken = {
  open?: boolean;
  divider?: boolean;
};
/** Basic properties for ListGroup. @keywords list group props basic */
export type ListGroupPropsBasic = {
  /** Whether the group is disabled. */
  disabled?: boolean;
  /** Whether to show a divider. */
  divider?: boolean;
  /** ARIA role for the group head element. */
  roleHead?: RoleType;
  /** ARIA role for the group body element. */
  roleBody?: RoleType;
  /** HTML tag for the group body element. */
  tagBody?: string;
};
/** Incoming properties for ListGroup. @keywords list group props */
export type ListGroupProps = ListGroupPropsBasic & ListGroupPropsToken;
/** Default values for ListGroup properties. @keywords list group defaults */
export declare const defaultsListGroup: {};