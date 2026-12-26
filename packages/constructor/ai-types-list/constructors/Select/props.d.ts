// md5:8496f6e6b949e73c54644681127487f2 true
type SelectPropsToken = {};
export type SelectPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldSelectProps & MenuPropsInclude<Menu> & {
    /** Whether the value is editable. @keywords edit value editable input */
    editValue?: boolean;
    /** Whether to hide the list. @keywords hide list dropdown menu */
    hideList?: boolean;
    /** Whether to show the search input. @keywords show search input field */
    showSearch?: boolean;
    /** Whether to enable filtering mode. @keywords filter mode filtering search */
    filterMode?: boolean;
    /** Icon for the down arrow. @keywords icon arrow down dropdown */
    iconArrowDown?: IconValue<Icon>;
};
/** Type describing incoming properties. @keywords select props properties */
export type SelectProps = SelectPropsBasic & SelectPropsToken;
/** Default value for property. @keywords select defaults default */
export declare const defaultsSelect: {};
export {};