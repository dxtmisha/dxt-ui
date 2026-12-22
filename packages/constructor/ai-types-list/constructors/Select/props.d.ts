// md5:5f63531646549f4eb1e44bc993e2d929 true
type SelectPropsToken = {};
/** Props for select component including field, menu, search and filter options. @keywords select props options field menu */
export type SelectPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldSelectProps & MenuPropsInclude<Menu> & {
    /** Whether the value can be edited. @keywords select edit editable value */
    editValue?: boolean;
    /** Whether to hide the dropdown list. @keywords select hide list dropdown */
    hideList?: boolean;
    /** Whether to show the search input. @keywords select search input field */
    showSearch?: boolean;
    /** Whether to enable filter mode. @keywords select filter mode search */
    filterMode?: boolean;
    /** Icon for the down arrow. @keywords select arrow down icon */
    iconArrowDown?: IconValue<Icon>;
};
/** Type describing incoming select properties. @keywords select props */
export type SelectProps = SelectPropsBasic & SelectPropsToken;
/** Default values for select properties. @keywords select defaults */
export declare const defaultsSelect: {};
export {};