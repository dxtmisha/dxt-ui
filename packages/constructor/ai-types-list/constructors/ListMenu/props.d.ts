// md5:436c3f389fba6dd9daf550764def8f19 true
/** Token properties for ListMenu. @keywords ListMenu token props */
type ListMenuPropsToken = {
  open?: boolean;
  axis?: 'x' | 'y';
  divider?: boolean;
};
/** Basic properties for ListMenu. @keywords ListMenu basic props */
export type ListMenuPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic> = WindowPropsInclude<Window>;
/** Type describing incoming properties of ListMenu. @keywords ListMenu props */
export type ListMenuProps = ListMenuPropsBasic & ListMenuPropsToken;
/** Default values for ListMenu properties. @keywords ListMenu defaults autoClose */
export declare const defaultsListMenu: {
  autoClose: boolean;
};