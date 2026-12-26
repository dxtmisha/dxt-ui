// md5:e6df43a459585030bf8071f39cf1aba7 true
type MenuButtonPropsToken = {};
/** Basic input properties for the MenuButton component, combining label, button, field select, and menu props. @keywords menu button props label field select */
export type MenuButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = LabelProps & ButtonPropsInclude<Button> & FieldSelectLiteProps & MenuPropsInclude<Menu> & MenuButtonPropsTool<Icon>;
export type MenuButtonProps = MenuButtonPropsBasic & MenuButtonPropsToken;
/** Default values for MenuButton component properties. @keywords menu button defaults labelSeparator hideLabelValue hideValueIcon */
export declare const defaultsMenuButton: {
    labelSeparator: string;
    hideLabelValue: boolean;
    hideValueIcon: boolean;
};
export {};