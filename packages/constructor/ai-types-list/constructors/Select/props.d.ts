// md5:40cde26cdfbda1d414fbf5e2dc74c84e true
type SelectPropsToken = {};
/** Basic select component props and exposed slots @keywords select props basic dropdown */
export type SelectPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic, SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & FieldSelectProps & MenuPropsInclude<Menu> & SelectValuePropsInclude<SelectValue> & {
    /** Whether the value is editable @keywords edit value input */
    editValue?: boolean;
    /** Whether to hide the list @keywords hide list dropdown */
    hideList?: boolean;
    /** Whether to show the search input @keywords show search input */
    showSearch?: boolean;
    /** Whether to enable filter mode @keywords filter mode search */
    filterMode?: boolean;
    /** Icon for the down arrow @keywords icon arrow down dropdown */
    iconArrowDown?: IconValue<Icon>;
};
/** Incoming select component properties @keywords select props */
export type SelectProps = SelectPropsBasic & SelectPropsToken;
/** Default select component property values @keywords select defaults */
export declare const defaultsSelect: {};